/**
 * Runs the SEO guard against a production build instead of the dev server.
 *
 *   next build -> next start -> scripts/seo-guard.mjs -> stop server
 *
 * The dev server recompiles on demand, which makes the full crawl slow and
 * memory-hungry. A production build serves every route from `.next`, so the
 * guard finishes in a fraction of the time and is safe to run in CI.
 */
import { spawn } from "node:child_process";
import path from "node:path";
import process from "node:process";

const port = process.env.PORT || "3100";
const baseUrl = process.env.SITE_URL || `http://127.0.0.1:${port}`;
const nextBin = path.join("node_modules", "next", "dist", "bin", "next");
const isWindows = process.platform === "win32";

function runNode(args, env = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, args, {
      stdio: "inherit",
      env: { ...process.env, ...env },
    });
    child.on("error", reject);
    child.on("exit", (code, signal) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`${args.join(" ")} exited with ${signal ?? code}`));
      }
    });
  });
}

async function waitForServer(url, timeoutMs = 90_000) {
  const startedAt = Date.now();
  while (Date.now() - startedAt < timeoutMs) {
    try {
      const response = await fetch(url, { redirect: "manual" });
      if (response.ok) return;
    } catch {
      // Server not accepting connections yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 1_000));
  }
  throw new Error(`Server did not respond at ${url} within ${timeoutMs / 1000}s`);
}

async function stopServer(child) {
  if (!child || child.exitCode !== null) return;

  if (isWindows) {
    await new Promise((resolve) => {
      const killer = spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], {
        stdio: "ignore",
      });
      killer.on("exit", resolve);
      killer.on("error", resolve);
    });
    return;
  }

  try {
    // The server is spawned as a process-group leader so it can be stopped
    // together with anything it starts.
    process.kill(-child.pid, "SIGTERM");
  } catch {
    child.kill("SIGTERM");
  }
  await Promise.race([
    new Promise((resolve) => child.once("exit", resolve)),
    new Promise((resolve) => setTimeout(resolve, 5_000)),
  ]);
}

let server;
let stopping = false;

async function shutdown() {
  stopping = true;
  await stopServer(server);
  server = undefined;
}

process.on("SIGINT", () => {
  shutdown().finally(() => process.exit(130));
});
process.on("SIGTERM", () => {
  shutdown().finally(() => process.exit(143));
});

async function main() {
  console.log("[seo-ci] Building production bundle...");
  await runNode([nextBin, "build"], { NEXT_TELEMETRY_DISABLED: "1" });

  console.log(`[seo-ci] Starting production server on ${baseUrl}...`);
  server = spawn(process.execPath, [nextBin, "start", "-p", port], {
    stdio: "inherit",
    detached: !isWindows,
    env: {
      ...process.env,
      NODE_ENV: "production",
      NEXT_TELEMETRY_DISABLED: "1",
    },
  });

  server.on("exit", (code) => {
    if (!stopping && code && code !== 0) {
      console.error(`[seo-ci] Production server exited unexpectedly with code ${code}`);
    }
  });

  await waitForServer(baseUrl);

  console.log(`[seo-ci] Running SEO guard against ${baseUrl}...`);
  await runNode(["scripts/seo-guard.mjs"], { SITE_URL: baseUrl });

  console.log("[seo-ci] All checks passed.");
}

main()
  .catch((error) => {
    console.error(`[seo-ci] FAILED: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(shutdown);
