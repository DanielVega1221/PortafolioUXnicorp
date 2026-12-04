#!/usr/bin/env node
/**
 * `next start` only compresses with gzip. This site is deployed on Vercel,
 * where responses are served with brotli — about 45% smaller for the HTML
 * document (65 KB gzip → 35 KB brotli), which is what actually decides LCP for
 * a real visitor.
 *
 * Running Lighthouse against plain `next start` therefore measures a
 * compression mode no visitor ever gets, and reports an LCP that production
 * never has. This script starts `next start` on an internal port and proxies to
 * it, brotli-compressing compressible responses when the client advertises
 * `Accept-Encoding: br`, so local and CI measurements match Vercel.
 *
 * Usage:
 *   npm run start:br                     # http://127.0.0.1:3000 (+ next start on :3001)
 *   npm run serve:perf                   # port 3200, used by `npm run perf` only
 *   PORT=4000 npm run start:br
 *   node scripts/serve-brotli.mjs --port 4000 --upstream-port 4001
 *
 * It is a measurement/dev convenience only: Vercel ignores it and handles
 * compression at the edge.
 */
import { spawn } from "node:child_process";
import { createServer, request as httpRequest } from "node:http";
import { brotliCompressSync, constants as zlibConstants } from "node:zlib";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const nextBin = path.join(root, "node_modules", "next", "dist", "bin", "next");

const readArg = (names) => {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i += 1) {
    for (const name of names) {
      if (args[i] === name) return args[i + 1];
      if (args[i].startsWith(`${name}=`)) return args[i].slice(name.length + 1);
    }
  }
  return undefined;
};

const PORT = Number(readArg(["--port", "-p"]) || process.env.PORT || 3000);
const UPSTREAM_PORT = Number(readArg(["--upstream-port"]) || process.env.UPSTREAM_PORT || PORT + 1);

// Types worth compressing. Images, fonts and video are already compressed.
const COMPRESSIBLE = /^(text\/|application\/(json|javascript|xml|manifest)|image\/svg)/i;
// Below this, the brotli header overhead is not worth it.
const MIN_BYTES = 1024;

const child = spawn(process.execPath, [nextBin, "start", "-p", String(UPSTREAM_PORT)], {
  cwd: root,
  stdio: ["ignore", "pipe", "pipe"],
  env: process.env,
});

let ready = false;
let childBuffer = "";
// `next start` prints `- Local: http://localhost:3001` for its own port, which
// invites people to browse the internal upstream. Opening it bypasses the
// proxy and, worse, it 500s on every chunk request as soon as `.next` is
// rebuilt while the process is running (stale manifests in memory).
const printChildLine = (line) => {
  if (/^\s*(?:-\s*)?(?:Local|Network):/i.test(line)) return;
  process.stdout.write(`${line}\n`);
};

const onChildOutput = (chunk) => {
  const text = chunk.toString();
  childBuffer += text;
  const lines = childBuffer.split("\n");
  childBuffer = lines.pop() ?? "";
  lines.forEach(printChildLine);
  if (!ready && text.includes("Ready in")) ready = true;
};
child.stdout.on("data", onChildOutput);
child.stderr.on("data", (chunk) => process.stderr.write(chunk));

child.on("exit", (code, signal) => {
  if (!ready && code !== 0) {
    console.error(
      `\n[serve-brotli] \`next start\` could not start on port ${UPSTREAM_PORT}.\n` +
        `That port (or ${PORT}) is probably taken by another server or measurement.\n`
    );
  }
  if (signal) process.kill(process.pid, signal);
  else process.exit(code ?? 0);
});

const shutdown = () => {
  if (!child.killed) child.kill("SIGTERM");
  process.exit(0);
};
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

const server = createServer((req, res) => {
  const headers = { ...req.headers };
  const acceptsBrotli = /\bbr\b/i.test(req.headers["accept-encoding"] || "");
  // When we will brotli-compress ourselves, ask upstream for the raw body so
  // the response is only encoded once. Otherwise let `next start` gzip it as
  // usual, so non-brotli clients are not served uncompressed.
  headers["accept-encoding"] = acceptsBrotli ? "identity" : req.headers["accept-encoding"] || "identity";
  headers.host = `127.0.0.1:${UPSTREAM_PORT}`;

  const upstream = httpRequest(
    {
      host: "127.0.0.1",
      port: UPSTREAM_PORT,
      path: req.url,
      method: req.method,
      headers,
    },
    (up) => {
      const outHeaders = { ...up.headers };
      const type = outHeaders["content-type"] || "";
      const status = up.statusCode || 200;
      const alreadyEncoded = Boolean(outHeaders["content-encoding"]);
      const noBody = req.method === "HEAD" || status === 204 || status === 304;

      if (!acceptsBrotli || !COMPRESSIBLE.test(type) || alreadyEncoded || noBody) {
        // Pass through untouched: streaming matters for images and video.
        delete outHeaders["content-length"];
        if (!noBody) outHeaders["transfer-encoding"] = "chunked";
        res.writeHead(status, outHeaders);
        up.pipe(res);
        return;
      }

      const chunks = [];
      up.on("data", (chunk) => chunks.push(chunk));
      up.on("end", () => {
        const body = Buffer.concat(chunks);
        if (body.length < MIN_BYTES) {
          outHeaders["content-length"] = String(body.length);
          res.writeHead(status, outHeaders);
          res.end(body);
          return;
        }

        const compressed = brotliCompressSync(body, {
          params: {
            [zlibConstants.BROTLI_PARAM_QUALITY]: 11,
            [zlibConstants.BROTLI_PARAM_SIZE_HINT]: body.length,
          },
        });

        delete outHeaders["transfer-encoding"];
        outHeaders["content-encoding"] = "br";
        outHeaders["content-length"] = String(compressed.length);
        outHeaders.vary = outHeaders.vary ? `${outHeaders.vary}, Accept-Encoding` : "Accept-Encoding";
        res.writeHead(status, outHeaders);
        res.end(compressed);
      });
    }
  );

  upstream.on("error", (error) => {
    if (!res.headersSent) res.writeHead(502, { "content-type": "text/plain" });
    res.end(`Upstream error: ${error.message}`);
  });

  req.pipe(upstream);
});

const start = () => {
  server.listen(PORT, "127.0.0.1", () => {
    // Lighthouse's `startServerReadyPattern` waits for this line.
    console.log(`brotli proxy on http://127.0.0.1:${PORT} (next start on :${UPSTREAM_PORT})`);
    console.log(`Open http://127.0.0.1:${PORT}. Port ${UPSTREAM_PORT} is internal.`);
  });
};

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(
      `\n[serve-brotli] Port ${PORT} is already in use.\n` +
        `Is \`next dev\` running, or another measurement in progress?\n` +
        `Stop it, or pick another port: node scripts/serve-brotli.mjs --port 4000\n`
    );
  } else {
    console.error(error);
  }
  if (!child.killed) child.kill("SIGTERM");
  process.exit(1);
});

const waitForReady = setInterval(() => {
  if (!ready) return;
  clearInterval(waitForReady);
  start();
}, 50);

// If Next exits before becoming ready, stop waiting.
child.on("exit", () => clearInterval(waitForReady));
