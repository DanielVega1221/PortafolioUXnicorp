import type { FaqItem } from "@/components/FaqBlock";

export type ServicioEN = {
  slug: string;
  nombre: string;
  /** Keyword-first H1/heading shown on the page (intent + outcome). */
  h1: string;
  tagline: string;
  precioUSD: string;
  precioARS: string;
  tiempo: string;
  cuotas: string;
  descripcion: string;
  acento: string;
  bg: string;
  seo: {
    title: string;
    description: string;
  };
  faq: FaqItem[];
  etapas: { num: string; titulo: string; texto: string }[];
  incluye: string[];
  noIncluye: string[];
};

export const SERVICIOS_EN: ServicioEN[] = [
  {
    slug: "landing-page",
    nombre: "Landing Page",
    h1: "Custom landing pages and websites built to convert",
    tagline: "A page built to generate enquiries.",
    precioUSD: "USD 250 – 450",
    precioARS: "$300,000 – $500,000 ARS",
    tiempo: "2 – 3 weeks",
    cuotas: "2 or 3 installments",
    descripcion:
      "We focus on one goal: turning visits into enquiries. We understand your business first, structure the page around your offer, and build a fast, clear landing page designed to convert.",
    acento: "#aa5574",
    bg: "rgba(253,232,242,0.65)",
    seo: {
      title: "Custom Landing Page Design for Service Businesses",
      description:
        "Custom landing pages for service businesses. Clear copy, fast loading, technical SEO. Talk directly to the people who build it. From USD 250.",
    },
    faq: [
      {
        q: "How much does a custom landing page cost?",
        a: "From USD 250 (around $300,000 ARS), delivered in 2–3 weeks. The final price depends on the number of sections, integrations and whether the visual design is fully custom. We always quote before starting, and you can pay in 2 or 3 installments.",
      },
      {
        q: "Does it include design and copywriting?",
        a: "Yes. We handle the page structure, copy, and visual design around your offer and the goal of the landing page.",
      },
      {
        q: "Can I update the site myself afterwards?",
        a: "Yes. We show you how to edit the content, so you are not dependent on us. If you prefer not to manage it, we offer a monthly care plan for updates, backups and support.",
      },
      {
        q: "Is hosting and a domain included?",
        a: "Domain and hosting are not included. We advise you on the best option for the project and leave both configured and live at launch.",
      },
      {
        q: "Can you redesign a website that is already live?",
        a: "Yes. We start with an audit: we identify what is failing and what is worth keeping, then rebuild around that instead of starting from zero.",
      },
    ],
    etapas: [
      {
        num: "01",
        titulo: "Audit",
        texto: "We review your current site (if you have one). We identify what's broken and what to keep.",
      },
      {
        num: "02",
        titulo: "Structure & copy",
        texto: "We define the page architecture and main copy before opening any design tool.",
      },
      {
        num: "03",
        titulo: "Design",
        texto: "Wireframes and visual design. We iterate until it's right.",
      },
      {
        num: "04",
        titulo: "Development",
        texto: "Clean code, PageSpeed 90+, no unnecessary dependencies.",
      },
      {
        num: "05",
        titulo: "Launch",
        texto: "Google Analytics 4 configured from day one. Deploy and 30 days of support.",
      },
    ],
    incluye: [
      "Audit of your current situation",
      "UX and page architecture",
      "Full page copy",
      "Visual design",
      "Basic technical SEO",
      "30 days post-launch support",
    ],
    noIncluye: [
      "Blog writing or additional content",
      "Advertising campaigns",
      "Domain and hosting (we advise on the choice)",
    ],
  },
  {
    slug: "ecommerce",
    nombre: "E-commerce",
    h1: "Custom online stores with no platform commissions",
    tagline: "Your own store. No platform commissions.",
    precioUSD: "USD 900 – 1,500",
    precioARS: "$800,000 – $1,400,000 ARS",
    tiempo: "6 – 10 weeks",
    cuotas: "2 or 3 installments",
    descripcion:
      "A custom online store built around your products and sales process. Own your store, avoid unnecessary platform fees, and get a simple admin panel to manage it yourself.",
    acento: "#3a7cc4",
    bg: "rgba(202,222,249,0.55)",
    seo: {
      title: "Custom E-commerce for Service & Product Businesses",
      description:
        "Custom online stores with your own admin panel. No Shopify lock-in. Built for clarity and sales. From USD 900.",
    },
    faq: [
      {
        q: "How much does a custom online store cost?",
        a: "Between USD 900 and 1,500 (around $800,000 – $1,400,000 ARS), delivered in 6–10 weeks. It includes catalog, cart, checkout, payments and your own admin panel, with no platform commissions.",
      },
      {
        q: "Why build without Shopify or platform fees?",
        a: "Because the store is yours: you do not pay a commission to a platform or monthly licenses. We integrate MercadoPago, Stripe or other payment providers; their processing fees still apply.",
      },
      {
        q: "Can I upload my own products?",
        a: "Yes. The admin panel is designed so you can manage products, prices, stock and promotions without coding. We train you to use it at your own pace.",
      },
      {
        q: "Does it integrate payments and shipping?",
        a: "Yes. Payments through MercadoPago, Stripe or others, and shipping with the carrier you use. If your operation has specific requirements, we adapt the build to fit.",
      },
      {
        q: "What about SEO for the store?",
        a: "Technical SEO is included from day one: indexable product pages, fast loading and a structure designed for search engines.",
      },
    ],
    etapas: [
      {
        num: "01",
        titulo: "Analysis",
        texto: "We understand your catalog, your customers and how you want to run the business.",
      },
      {
        num: "02",
        titulo: "UX & design",
        texto: "Purchase flow, product pages, cart. We design for conversion.",
      },
      {
        num: "03",
        titulo: "Development",
        texto: "Custom catalog, cart, checkout and admin panel built to your needs.",
      },
      {
        num: "04",
        titulo: "Payments",
        texto: "MercadoPago, Stripe or others. Platform commissions don't apply; your payment provider's fees may still apply.",
      },
      {
        num: "05",
        titulo: "Training & launch",
        texto: "We teach you how to manage the store. Deploy and support included.",
      },
    ],
    incluye: [
      "Catalog and product pages",
      "Cart and checkout",
      "Payment integration",
      "Admin panel",
      "Technical SEO",
      "Training to manage the store",
      "30 days post-launch support",
    ],
    noIncluye: [
      "Product photography",
      "Bulk product upload (over 50 items)",
      "Advertising campaigns",
    ],
  },
  {
    slug: "sistemas-apps",
    nombre: "Custom Software",
    h1: "Custom software and web platforms for growing businesses",
    tagline: "Platforms built to automate your workflows.",
    precioUSD: "from USD 1,000",
    precioARS: "from $1,500,000 ARS",
    tiempo: "8 – 16 weeks",
    cuotas: "up to 6 installments",
    descripcion:
      "Custom web platforms, dashboards and internal apps to replace spreadsheets. CRM, stock, bookings, invoicing and more. Built for your process, with no per-user licenses.",
    acento: "#9040b0",
    bg: "rgba(224,166,216,0.45)",
    seo: {
      title: "Custom Software & Web Platforms for Businesses",
      description:
        "Custom web platforms and internal tools to automate workflows. Replace spreadsheets with software built for your business. From USD 1,000.",
    },
    faq: [
      {
        q: "How much does custom management software cost?",
        a: "From USD 1,000 (around $1,500,000 ARS). The final price depends on the modules, roles and integrations your operation needs. We map the real workflow before quoting, and you can pay in up to 6 installments.",
      },
      {
        q: "Do I own the software or pay a monthly fee?",
        a: "You own it. There are no monthly licenses or per-user fees, unlike a generic SaaS product. The logic is built for you and runs on your infrastructure.",
      },
      {
        q: "What if I need new features later?",
        a: "We add modules on top of what already exists, without restarting the project. The system scales with your business.",
      },
      {
        q: "How long does development take?",
        a: "Between 8 and 16 weeks depending on complexity. We work in stages with partial deliveries and stay involved through technical documentation and handoff.",
      },
      {
        q: "Does it include training and support?",
        a: "It includes team training, full technical documentation and 30 days of post-delivery support. After that you can add a maintenance plan for ongoing support.",
      },
    ],
    etapas: [
      {
        num: "01",
        titulo: "Analysis & documentation",
        texto: "We map the full flow, actors and real requirements.",
      },
      {
        num: "02",
        titulo: "Architecture",
        texto: "We define the technical structure before writing a single line of code.",
      },
      {
        num: "03",
        titulo: "Iterative development",
        texto: "Partial deliveries with review. We don't disappear until the end.",
      },
      {
        num: "04",
        titulo: "Testing & QA",
        texto: "Functional and integration testing before launch.",
      },
      {
        num: "05",
        titulo: "Documentation & handoff",
        texto: "Full technical documentation. The system is yours.",
      },
    ],
    incluye: [
      "Requirements analysis and documentation",
      "Software architecture",
      "Full-stack development",
      "Testing & QA",
      "Technical documentation",
      "Team training",
      "30 days post-delivery support",
    ],
    noIncluye: [
      "Infrastructure and servers (we advise)",
      "Monthly maintenance (quoted separately)",
    ],
  },
];

export function getServicioEN(slug: string): ServicioEN | undefined {
  return SERVICIOS_EN.find((s) => s.slug === slug);
}
