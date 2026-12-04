// Shared copy for the transactional emails.
//
// The contact confirmation and the UX Score report both list the same service
// catalogue, so it lives here instead of being duplicated in the two routes.
//
// Canonical site used in every transactional email link and footer.

export const EMAIL_SITE = "https://uxnicorp.com";

export type EmailService = {
  name: string;
  purpose: string;
  detail: string;
  price: string;
  time: string;
};

export const SERVICES_ES: EmailService[] = [
  {
    name: "Landing page o web institucional",
    purpose: "Para que quien entra entienda tu oferta y te contacte.",
    detail: "UX, copy y diseño a medida. Carga rápida y SEO técnico.",
    price: "desde USD 250 (o $300.000 ARS)",
    time: "2 a 3 semanas",
  },
  {
    name: "Tienda online",
    purpose: "Para vender sin comisiones de plataforma.",
    detail: "Catálogo, carrito, pagos y panel de administración propio.",
    price: "desde USD 900",
    time: "6 a 10 semanas",
  },
  {
    name: "Software a medida",
    purpose: "Para ordenar la operación y dejar de depender de planillas.",
    detail: "CRM, stock, turnos, facturación, roles y permisos.",
    price: "desde USD 1.000",
    time: "8 a 16 semanas",
  },
  {
    name: "Rediseño web",
    purpose: "Para que una web que ya existe vuelva a generar consultas.",
    detail: "Auditoría, estructura y diseño nuevo. Mantenemos lo que funciona y el precio escala según la complejidad.",
    price: "desde USD 100 (o $150.000 ARS)",
    time: "según alcance",
  },
];

export const SERVICES_EN: EmailService[] = [
  {
    name: "Landing page or business website",
    purpose: "So visitors understand your offer and get in touch.",
    detail: "Custom UX, copy and design. Fast loading and technical SEO.",
    price: "from USD 250",
    time: "2 to 3 weeks",
  },
  {
    name: "Online store",
    purpose: "To sell without platform commissions.",
    detail: "Catalog, cart, payments and your own admin panel.",
    price: "from USD 900",
    time: "6 to 10 weeks",
  },
  {
    name: "Custom software",
    purpose: "To organise operations and stop relying on spreadsheets.",
    detail: "CRM, stock, bookings, invoicing, roles and permissions.",
    price: "from USD 1,000",
    time: "8 to 16 weeks",
  },
  {
    name: "Website redesign",
    purpose: "To turn a website you already have back into enquiries.",
    detail: "Audit, structure and new design. We keep what works, and the price scales with complexity.",
    price: "from USD 100",
    time: "depending on scope",
  },
];

export const ABOUT_ES = [
  "Somos un equipo de diseño y desarrollo en Argentina.",
  "Trabajás directo con quien diseña y programa, sin intermediarios.",
  "Hacemos sitios, rediseños, tiendas online y software a medida.",
];

export const ABOUT_EN = [
  "We're a design and development team based in Argentina.",
  "You work directly with the person who designs and builds, no middlemen.",
  "We build websites, redesigns, online stores and custom software.",
];
