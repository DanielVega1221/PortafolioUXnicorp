const PWA_SKIP = [
  "installable-manifest",
  "service-worker",
  "splash-screen",
  "themed-omnibox",
  "maskable-icon",
];

const URLS = [
  "http://127.0.0.1:3200/",
  "http://127.0.0.1:3200/en",
  "http://127.0.0.1:3200/servicios",
  "http://127.0.0.1:3200/blog/software-erp-a-medida-cuanto-cuesta-argentina",
];

/**
 * IMPORTANT: `ci.collect` must stay a single object.
 *
 * `lhci autorun` decides how to find the site by reading `collect.url` /
 * `collect.staticDistDir` from the flattened config. When `collect` is an array
 * (e.g. one entry for desktop and one for mobile) those lookups return
 * `undefined`, so it falls back to auto-detecting a static build directory and
 * dies with "Failed to automatically determine staticDistDir".
 *
 * That is why desktop lives in `lighthouserc.desktop.cjs` and `npm run perf`
 * runs both configs one after the other.
 */
const MOBILE = {
  url: URLS,
  numberOfRuns: 3,
  // `next start` only gzips. The proxy serves brotli, which is what Vercel does
  // in production, so local numbers match real visitors. Port 3200 keeps
  // measurements away from the dev server / manual preview on 3000.
  startServerCommand: "npm run serve:perf",
  startServerReadyPattern: "brotli proxy on",
  settings: {
    // No `preset` on purpose: Lighthouse 13 only accepts "perf",
    // "experimental" and "desktop". Plain mobile emulation (slow 4G + 4x CPU
    // slowdown) is the default when no preset is given.
    skipAudits: PWA_SKIP,
  },
};

module.exports = {
  ci: {
    collect: MOBILE,
    assert: {
      assertions: {
        // Performance floor agreed for the site: mobile must reach 95, desktop
        // is expected to stay at 100. Below this, CI fails instead of warning.
        "categories:performance":    ["error", { minScore: 0.95 }],
        "categories:accessibility":  ["error", { minScore: 0.95 }],
        "categories:best-practices": ["error", { minScore: 0.95 }],
        "categories:seo":            ["error", { minScore: 0.95 }],

        // Core Web Vitals budgets (mobile emulation).
        "first-contentful-paint":   ["error", { maxNumericValue: 1800 }],
        "largest-contentful-paint": ["error", { maxNumericValue: 2500 }],
        // Measured 140-160 ms on this machine; local runs vary mostly because
        // `next start` TTFB swings between runs. 150 ms failed intermittently,
        // so the budget keeps a small margin below the 0.95 score gate.
        "total-blocking-time":      ["error", { maxNumericValue: 200 }],
        "cumulative-layout-shift":  ["error", { maxNumericValue: 0.02 }],
        "interactive":              ["error", { maxNumericValue: 3500 }],

        // Weight budgets: the home page must stay lean.
        "total-byte-weight":        ["warn",  { maxNumericValue: 1200000 }],
        // These two audits report milliseconds of potential savings.
        "unused-javascript":        ["warn",  { maxNumericValue: 500 }],
        "render-blocking-resources":["warn",  { maxNumericValue: 0 }],
      },
    },
    upload: {
      target: "temporary-public-storage",
    },
  },
};
