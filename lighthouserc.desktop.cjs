/**
 * Desktop pass. `npm run perf` runs this AFTER lighthouserc.cjs, so the reports
 * left in `.lighthouseci` are the mobile ones (the strict target).
 *
 * Kept as a separate file because `lhci autorun` cannot resolve
 * `collect.url` when `collect` is an array — see the note in lighthouserc.cjs.
 */
const mobile = require("./lighthouserc.cjs");

module.exports = {
  ci: {
    collect: {
      ...mobile.ci.collect,
      numberOfRuns: 2,
      settings: {
        preset: "desktop",
        skipAudits: mobile.ci.collect.settings.skipAudits,
      },
    },
    assert: mobile.ci.assert,
    // No upload here: the mobile pass already publishes the report.
  },
};
