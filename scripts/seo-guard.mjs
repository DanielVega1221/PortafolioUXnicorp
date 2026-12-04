const baseUrl = process.env.SITE_URL || "http://127.0.0.1:3000";

const routes200 = [
  "/",
  "/casos",
  "/servicios",
  "/nosotros",
  "/conceptos/arquitectura",
  "/conceptos/gastronomia",
  "/blog",
  "/blog/cuanto-cuesta-una-web-argentina-2026",
  "/blog/comercial-rio-hondo-entender-antes-de-hacer",
  "/blog/wix-tiendanube-o-desarrollo-a-medida",
  "/blog/sistemas-gestion-pymes-noa",
  "/blog/erp-a-medida-vs-sistema-enlatado-pymes",
  "/blog/cuanto-cuesta-sistema-ferreteria-argentina-2026",
  "/blog/landing-page-vs-sitio-institucional-2026",
  "/blog/sistema-gestion-clinicas-consultorios-2026",
  "/blog/ia-para-hacer-paginas-web-arrancar-o-escalar",
  "/blog/como-elegir-agencia-desarrollo-web",
  "/blog/landing-page-para-arquitectos-y-estudios",
  "/desarrollo-web",
  "/desarrollo-web/caba",
  "/desarrollo-web/buenos-aires",
  "/desarrollo-web/cordoba",
  "/desarrollo-web/mendoza",
  "/desarrollo-web/neuquen",
  "/desarrollo-web/santa-fe",
  "/desarrollo-web/salta",
  "/desarrollo-web/tucuman",
  "/desarrollo-web/catamarca",
  "/desarrollo-web/entre-rios",
  "/desarrollo-web/chaco",
  "/desarrollo-web/misiones",
  "/servicios/sistemas-gestion/restaurantes",
  "/servicios/sistemas-gestion/construccion",
  "/servicios/sistemas-gestion/clinicas",
  "/servicios/sistemas-gestion/inmobiliarias",
  "/servicios/sistemas-gestion/gimnasios",
  "/servicios/sistemas-gestion/veterinarias",
  "/servicios/sistemas-gestion/talleres",
  "/servicios/sistemas-gestion/dentistas",
  "/servicios/sistemas-gestion/hoteles",
  "/servicios/sistemas-gestion/nutricionistas",
  "/servicios/sistemas-gestion/estudios-juridicos",
  "/servicios/sistemas-gestion/ferreterias",
  "/servicios/sistemas-gestion/concesionarias",
  "/en",
  "/en/casos",
  "/en/servicios",
  "/en/about",
  "/en/blog",
  "/en/blog/cuanto-cuesta-una-web-argentina-2026",
  "/en/blog/comercial-rio-hondo-entender-antes-de-hacer",
  "/en/blog/wix-tiendanube-o-desarrollo-a-medida",
  "/en/blog/sistemas-gestion-pymes-noa",
  "/en/blog/erp-a-medida-vs-sistema-enlatado-pymes",
  "/en/blog/cuanto-cuesta-sistema-ferreteria-argentina-2026",
  "/en/blog/landing-page-vs-sitio-institucional-2026",
  "/en/blog/sistema-gestion-clinicas-consultorios-2026",
  "/en/blog/ia-para-hacer-paginas-web-arrancar-o-escalar",
  "/en/blog/como-elegir-agencia-desarrollo-web",
  "/en/blog/landing-page-para-arquitectos-y-estudios",
  "/en/conceptos/arquitectura",
  "/en/conceptos/gastronomia",
  "/en/servicios/management-systems/restaurants",
  "/en/servicios/management-systems/construction",
  "/en/servicios/management-systems/clinics",
  "/en/servicios/management-systems/real-estate",
  "/en/servicios/management-systems/gyms",
  "/en/servicios/management-systems/veterinary",
  "/en/servicios/management-systems/auto-repair",
  "/en/servicios/management-systems/dental",
  "/en/servicios/management-systems/hotels",
  "/en/servicios/management-systems/nutritionists",
  "/en/servicios/management-systems/law-firms",
  "/en/servicios/management-systems/hardware-stores",
  "/en/servicios/management-systems/car-dealerships",
  "/blog/categoria/precios",
  "/blog/categoria/casos-reales",
  "/blog/categoria/comparativas",
  "/blog/categoria/sistemas-de-gestion",
  "/en/blog/category/pricing",
  "/en/blog/category/case-studies",
  "/en/blog/category/comparisons",
  "/en/blog/category/management-systems",
  "/blog/tag/landing-page",
  "/blog/tag/ecommerce",
  "/blog/tag/web-corporativa",
  "/blog/tag/software-a-medida",
  "/blog/tag/pymes",
  "/blog/tag/erp",
  "/en/blog/tag/landing-page",
  "/en/blog/tag/ecommerce",
  "/en/blog/tag/corporate-website",
  "/en/blog/tag/custom-software",
  "/en/blog/tag/smes",
  "/en/blog/tag/erp",
  "/ux-score",
  "/en/ux-score",
  "/servicios/sistemas-gestion",
  "/en/servicios/management-systems",
  "/robots.txt",
  "/sitemap.xml",
];

const noindexRoutes = [
  "/politica-de-privacidad",
  "/en/privacy-policy",
];

const notFoundRoute = "/this-route-should-not-exist";

async function fetchText(path) {
  const response = await fetch(`${baseUrl}${path}`, {
    redirect: "manual",
    headers: {
      "user-agent": "seo-guard/1.0",
    },
  });
  const text = await response.text();
  return { response, text };
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function collectInternalLinks(html) {
  const hrefRe = /href=["']([^"']+)["']/gi;
  const links = new Set();
  let match;

  while ((match = hrefRe.exec(html)) !== null) {
    const href = match[1];
    if (!href.startsWith("/")) continue;
    if (href.startsWith("//")) continue;
    if (href.startsWith("/_next") || href.startsWith("/icon")) continue;
    if (href.includes("{")) continue;
    links.add(href);
  }

  return [...links];
}

async function checkStatusAndMeta() {
  for (const route of routes200) {
    const { response, text } = await fetchText(route);
    assert(response.status === 200, `Expected 200 on ${route}, got ${response.status}`);

    if (route.endsWith(".xml") || route.endsWith(".txt")) continue;

    assert(/<title>[^<]+<\/title>/i.test(text), `Missing <title> on ${route}`);
    assert(
      /<meta\s+name=["']description["'][^>]*content=["'][^"']+["']/i.test(text),
      `Missing meta description on ${route}`
    );
    assert(
      !/<meta\s+name=["']robots["'][^>]*noindex/i.test(text),
      `Unexpected noindex on indexable route ${route}`
    );
  }

  for (const route of noindexRoutes) {
    const { response, text } = await fetchText(route);
    assert(response.status === 200, `Expected 200 on ${route}, got ${response.status}`);
    assert(/<title>[^<]+<\/title>/i.test(text), `Missing <title> on ${route}`);
    assert(
      /<meta\s+name=["']robots["'][^>]*noindex/i.test(text),
      `Expected noindex robots meta on ${route}`
    );
  }

  const notFound = await fetchText(notFoundRoute);
  assert(notFound.response.status === 404, `Expected 404 on ${notFoundRoute}, got ${notFound.response.status}`);
  assert(
    /<meta\s+name=["']robots["'][^>]*noindex/i.test(notFound.text),
    "Expected noindex robots meta on 404 page"
  );
}

async function checkSitemapAndRobots() {
  const { text: robots } = await fetchText("/robots.txt");
  assert(/Sitemap:\s*https:\/\/uxnicorp\.com\/sitemap\.xml/i.test(robots), "robots.txt missing sitemap reference");

  const { text: sitemap } = await fetchText("/sitemap.xml");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => stripTrailingSlash(m[1].trim()));
  const requiredUrls = [
    "https://uxnicorp.com",
    "https://uxnicorp.com/servicios",
    "https://uxnicorp.com/casos",
    "https://uxnicorp.com/en",
  ];

  for (const url of requiredUrls) {
    assert(locs.includes(url), `sitemap.xml missing required URL: ${url}`);
  }
}

async function checkInternalLinks() {
  const pages = [
    "/", "/en", "/servicios", "/en/servicios",
    "/blog", "/en/blog", "/casos", "/en/casos",
    "/blog/cuanto-cuesta-una-web-argentina-2026",
    "/blog/comercial-rio-hondo-entender-antes-de-hacer",
    "/blog/wix-tiendanube-o-desarrollo-a-medida",
    "/blog/sistemas-gestion-pymes-noa",
    "/blog/erp-a-medida-vs-sistema-enlatado-pymes",
    "/blog/cuanto-cuesta-sistema-ferreteria-argentina-2026",
    "/blog/landing-page-vs-sitio-institucional-2026",
    "/blog/sistema-gestion-clinicas-consultorios-2026",
    "/blog/ia-para-hacer-paginas-web-arrancar-o-escalar",
    "/blog/como-elegir-agencia-desarrollo-web",
    "/blog/landing-page-para-arquitectos-y-estudios",
    "/blog/tag/landing-page",
    "/blog/tag/ecommerce",
    "/blog/tag/web-corporativa",
    "/blog/tag/software-a-medida",
    "/blog/tag/pymes",
    "/blog/tag/erp",
    "/en/blog/cuanto-cuesta-una-web-argentina-2026",
    "/en/blog/comercial-rio-hondo-entender-antes-de-hacer",
    "/en/blog/wix-tiendanube-o-desarrollo-a-medida",
    "/en/blog/sistemas-gestion-pymes-noa",
    "/en/blog/erp-a-medida-vs-sistema-enlatado-pymes",
    "/en/blog/cuanto-cuesta-sistema-ferreteria-argentina-2026",
    "/en/blog/landing-page-vs-sitio-institucional-2026",
    "/en/blog/sistema-gestion-clinicas-consultorios-2026",
    "/en/blog/ia-para-hacer-paginas-web-arrancar-o-escalar",
    "/en/blog/como-elegir-agencia-desarrollo-web",
    "/en/blog/landing-page-para-arquitectos-y-estudios",
    "/en/blog/tag/landing-page",
    "/en/blog/tag/ecommerce",
    "/en/blog/tag/corporate-website",
    "/en/blog/tag/custom-software",
    "/en/blog/tag/smes",
    "/en/blog/tag/erp",
  ];

  for (const page of pages) {
    const { text } = await fetchText(page);
    const links = collectInternalLinks(text);

    for (const href of links) {
      if (href.includes("#")) continue;
      const { response } = await fetchText(href);
      assert(response.status < 400, `Broken internal link from ${page}: ${href} -> ${response.status}`);
    }
  }
}

// Bilingual routes that must have canonical + hreflang alternate pairs.
const bilingualRoutes = [
  { es: "/", en: "/en" },
  { es: "/casos", en: "/en/casos" },
  { es: "/servicios", en: "/en/servicios" },
  { es: "/servicios/landing-page", en: "/en/servicios/landing-page" },
  { es: "/servicios/ecommerce", en: "/en/servicios/ecommerce" },
  { es: "/servicios/sistemas-apps", en: "/en/servicios/sistemas-apps" },
  { es: "/redisenio-web", en: "/en/redesign-web" },
  { es: "/nosotros", en: "/en/about" },
  { es: "/politica-de-privacidad", en: "/en/privacy-policy" },
  { es: "/conceptos/arquitectura", en: "/en/conceptos/arquitectura" },
  { es: "/conceptos/gastronomia", en: "/en/conceptos/gastronomia" },
  { es: "/servicios/sistemas-gestion/restaurantes", en: "/en/servicios/management-systems/restaurants" },
  { es: "/servicios/sistemas-gestion/construccion", en: "/en/servicios/management-systems/construction" },
  { es: "/servicios/sistemas-gestion/clinicas", en: "/en/servicios/management-systems/clinics" },
  { es: "/servicios/sistemas-gestion/inmobiliarias", en: "/en/servicios/management-systems/real-estate" },
  { es: "/servicios/sistemas-gestion/gimnasios", en: "/en/servicios/management-systems/gyms" },
  { es: "/servicios/sistemas-gestion/veterinarias", en: "/en/servicios/management-systems/veterinary" },
  { es: "/servicios/sistemas-gestion/talleres", en: "/en/servicios/management-systems/auto-repair" },
  { es: "/servicios/sistemas-gestion/dentistas", en: "/en/servicios/management-systems/dental" },
  { es: "/servicios/sistemas-gestion/hoteles", en: "/en/servicios/management-systems/hotels" },
  { es: "/servicios/sistemas-gestion/nutricionistas", en: "/en/servicios/management-systems/nutritionists" },
  { es: "/servicios/sistemas-gestion/estudios-juridicos", en: "/en/servicios/management-systems/law-firms" },
  { es: "/servicios/sistemas-gestion/ferreterias", en: "/en/servicios/management-systems/hardware-stores" },
  { es: "/servicios/sistemas-gestion/concesionarias", en: "/en/servicios/management-systems/car-dealerships" },
  { es: "/blog/erp-a-medida-vs-sistema-enlatado-pymes", en: "/en/blog/erp-a-medida-vs-sistema-enlatado-pymes" },
  { es: "/blog/cuanto-cuesta-sistema-ferreteria-argentina-2026", en: "/en/blog/cuanto-cuesta-sistema-ferreteria-argentina-2026" },
  { es: "/blog/landing-page-vs-sitio-institucional-2026", en: "/en/blog/landing-page-vs-sitio-institucional-2026" },
  { es: "/blog/sistema-gestion-clinicas-consultorios-2026", en: "/en/blog/sistema-gestion-clinicas-consultorios-2026" },
  { es: "/blog/ia-para-hacer-paginas-web-arrancar-o-escalar", en: "/en/blog/ia-para-hacer-paginas-web-arrancar-o-escalar" },
  { es: "/blog/como-elegir-agencia-desarrollo-web", en: "/en/blog/como-elegir-agencia-desarrollo-web" },
  { es: "/blog/landing-page-para-arquitectos-y-estudios", en: "/en/blog/landing-page-para-arquitectos-y-estudios" },
  { es: "/blog/tag/landing-page", en: "/en/blog/tag/landing-page" },
  { es: "/blog/tag/ecommerce", en: "/en/blog/tag/ecommerce" },
  { es: "/blog/tag/web-corporativa", en: "/en/blog/tag/corporate-website" },
  { es: "/blog/tag/software-a-medida", en: "/en/blog/tag/custom-software" },
  { es: "/blog/tag/pymes", en: "/en/blog/tag/smes" },
  { es: "/blog/tag/erp", en: "/en/blog/tag/erp" },
  { es: "/servicios/sistemas-gestion", en: "/en/servicios/management-systems" },
  { es: "/blog/categoria/precios", en: "/en/blog/category/pricing" },
  { es: "/blog/categoria/casos-reales", en: "/en/blog/category/case-studies" },
  { es: "/blog/categoria/comparativas", en: "/en/blog/category/comparisons" },
  { es: "/blog/categoria/sistemas-de-gestion", en: "/en/blog/category/management-systems" },
  { es: "/ux-score", en: "/en/ux-score" },
];

const siteOrigin = "https://uxnicorp.com";

// Treat trailing slash as equivalent: Next.js with trailingSlash off serves the
// root URL without a trailing slash (canonical, hreflang and sitemap loc).
function stripTrailingSlash(url) {
  return url.replace(/\/+$/, "");
}

function extractCanonical(html) {
  const m = html.match(/<link\s+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)
    || html.match(/<link\s+href=["']([^"']+)["'][^>]*rel=["']canonical["']/i);
  return m ? m[1] : null;
}

function hasAlternate(html, lang, href) {
  // Root is served without a trailing slash by Next.js, so accept both forms.
  const anySlash = href.endsWith("/") ? `${href}|${stripTrailingSlash(href)}` : href;
  const pattern = anySlash.replace(/\//g, "\\/");
  const re1 = new RegExp(
    `<link\\s+rel=["']alternate["'][^>]*hreflang=["']${lang}["'][^>]*href=["'](?:${pattern})["']`,
    "i"
  );
  const re2 = new RegExp(
    `<link\\s+rel=["']alternate["'][^>]*href=["'](?:${pattern})["'][^>]*hreflang=["']${lang}["']`,
    "i"
  );
  const re3 = new RegExp(
    `<link\\s+href=["'](?:${pattern})["'][^>]*hreflang=["']${lang}["']`,
    "i"
  );
  return re1.test(html) || re2.test(html) || re3.test(html);
}

async function checkCanonicalAndHreflang() {
  for (const { es, en } of bilingualRoutes) {
    const esUrl = `${siteOrigin}${es}`;
    const enUrl = `${siteOrigin}${en}`;

    const { text: esHtml } = await fetchText(es);
    const { text: enHtml } = await fetchText(en);

    // Check canonicals point to themselves (trailing slash insensitive)
    const esCanonical = extractCanonical(esHtml);
    assert(esCanonical && stripTrailingSlash(esCanonical) === stripTrailingSlash(esUrl),
      `Missing or wrong canonical on ${es}: got "${esCanonical}", expected "${esUrl}"`);

    const enCanonical = extractCanonical(enHtml);
    assert(enCanonical && stripTrailingSlash(enCanonical) === stripTrailingSlash(enUrl),
      `Missing or wrong canonical on ${en}: got "${enCanonical}", expected "${enUrl}"`);

    // Check hreflang alternates on ES page
    assert(
      hasAlternate(esHtml, "es", esUrl) || hasAlternate(esHtml, "es-AR", esUrl),
      `Missing hreflang="es" alternate on ${es} pointing to ${esUrl}`
    );
    assert(
      hasAlternate(esHtml, "en", enUrl),
      `Missing hreflang="en" alternate on ${es} pointing to ${enUrl}`
    );

    // Check hreflang alternates on EN page
    assert(
      hasAlternate(enHtml, "es", esUrl) || hasAlternate(enHtml, "es-AR", esUrl),
      `Missing hreflang="es" alternate on ${en} pointing to ${esUrl}`
    );
    assert(
      hasAlternate(enHtml, "en", enUrl),
      `Missing hreflang="en" alternate on ${en} pointing to ${enUrl}`
    );
  }
}

// Full-site crawl: seed from the sitemap, then follow every internal link, so a
// broken link or an avoidable redirect chain fails the guard instead of quietly
// reaching production (this is how the language-switcher mispairing was caught).
function normalizePath(href) {
  if (typeof href !== "string" || !href.startsWith("/") || href.startsWith("//")) return null;
  let path = href.split("#")[0].split("?")[0];
  if (path.startsWith("/_next") || path.startsWith("/icon") || path.startsWith("/api")) return null;
  if (path.includes("{")) return null;
  if (path.length > 1) path = path.replace(/\/+$/, "");
  return path || "/";
}

// A redirect that only drops the trailing slash is Next.js's own normalization,
// not a chain we care about.
function isTrivialRedirect(from, to) {
  return to === from.replace(/\/+$/, "") || from === to + "/";
}

async function followChain(path) {
  const chain = [];
  let current = path;
  for (let i = 0; i < 6; i++) {
    const response = await fetch(`${baseUrl}${current}`, {
      redirect: "manual",
      headers: { "user-agent": "seo-guard/1.0" },
    });
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location") || "";
      let next = location;
      try {
        const parsed = new URL(location, baseUrl);
        next = parsed.pathname + parsed.search;
      } catch {
        next = location;
      }
      chain.push({ from: current, to: next, status: response.status, final: false });
      current = next;
      continue;
    }
    chain.push({ from: current, to: "", status: response.status, final: true });
    return chain;
  }
  return chain;
}

async function checkSiteCrawl() {
  const { text: sitemap } = await fetchText("/sitemap.xml");
  const seeds = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gi)]
    .map((m) => {
      try {
        return normalizePath(new URL(m[1].trim()).pathname);
      } catch {
        return null;
      }
    })
    .filter(Boolean);

  const visited = new Set();
  const queue = [...seeds];
  const errors = [];
  let fetched = 0;
  const maxPages = 600;

  while (queue.length && fetched < maxPages) {
    const path = queue.shift();
    if (!path || visited.has(path)) continue;
    visited.add(path);
    fetched++;

    const chain = await followChain(path);
    const final = chain[chain.length - 1];

    if (final.status >= 400) {
      errors.push(`broken link: ${path} -> ${final.status}`);
      continue;
    }

    const hops = chain.filter((step) => step.to && !isTrivialRedirect(step.from, step.to)).length;
    if (hops > 1) {
      errors.push(
        `redirect chain (${hops} hops): ${chain.map((s) => `${s.status} ${s.from} -> ${s.to}`).join(" | ")}`
      );
    }

    if (!final.final) continue;

    const { text } = await fetchText(final.from);
    for (const href of collectInternalLinks(text)) {
      const next = normalizePath(href);
      if (next && !visited.has(next)) queue.push(next);
    }
  }

  assert(
    errors.length === 0,
    `Internal crawl found ${errors.length} issue(s):\n  - ${errors.join("\n  - ")}`
  );
  console.log(`[seo-guard] crawl OK (${fetched} pages, no broken links or redirect chains)`);
}

async function run() {
  console.log(`[seo-guard] Running checks against ${baseUrl}`);
  await checkStatusAndMeta();
  await checkSitemapAndRobots();
  await checkInternalLinks();
  await checkCanonicalAndHreflang();
  await checkSiteCrawl();
  console.log("[seo-guard] All checks passed.");
}

run().catch((error) => {
  console.error(`[seo-guard] FAILED: ${error.message}`);
  process.exit(1);
});
