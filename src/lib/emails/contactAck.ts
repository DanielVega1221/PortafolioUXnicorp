import {
  ABOUT_EN,
  ABOUT_ES,
  EMAIL_SITE,
  SERVICES_EN,
  SERVICES_ES,
} from "@/lib/emailContent";
import { emailDocument, escapeHtml } from "@/lib/resend";

/**
 * Confirmation sent to a visitor who chose "Email" in the contact form.
 *
 * It is deliberately short: thanks, a two-line intro to the team and the
 * service catalogue. The message the visitor wrote is not echoed back; they
 * already know what they sent and a receipt-style copy adds noise.
 */
export function renderContactAck(input: {
  nombre: string;
  locale: "es" | "en";
}): { subject: string; html: string; text: string } {
  const { nombre, locale } = input;
  const isEN = locale === "en";

  const services = isEN ? SERVICES_EN : SERVICES_ES;
  const about = isEN ? ABOUT_EN : ABOUT_ES;
  const servicesLink = isEN
    ? `${EMAIL_SITE}/en/servicios`
    : `${EMAIL_SITE}/servicios`;
  const siteLabel = EMAIL_SITE.replace(/^https?:\/\//, "");

  const copies = isEN
    ? {
        subject: "Thanks for reaching out - UXnicorp",
        preheader: "Thanks for contacting us. Here's who we are and what we do.",
        greeting: `Thanks for reaching out, ${nombre}.`,
        intro: "We received your message and will get back to you shortly.",
        aboutTitle: "Who we are",
        servicesEyebrow: "What we do",
        servicesTitle: "From idea to launch",
        servicesCta: "See all services",
        reply: "If you want to add anything, just reply to this email.",
        footer: "UXnicorp - design that converts, code that lasts.",
      }
    : {
        subject: "Gracias por contactarnos - UXnicorp",
        preheader: "Gracias por contactarnos. Te contamos quiénes somos y qué hacemos.",
        greeting: `Gracias por contactarnos, ${nombre}.`,
        intro: "Recibimos tu consulta y te respondemos a la brevedad.",
        aboutTitle: "Quiénes somos",
        servicesEyebrow: "Qué hacemos",
        servicesTitle: "De la idea al lanzamiento",
        servicesCta: "Ver todos los servicios",
        reply: "Si querés agregar algo, respondé este mail.",
        footer: "UXnicorp - diseño que convierte, código que dura.",
      };

  const aboutRows = about
    .map(
      (line) =>
        `<p style="margin:0 0 6px;color:#374151;font-size:14px;line-height:1.5">&bull;&nbsp;${escapeHtml(line)}</p>`,
    )
    .join("");

  const serviceCards = services
    .map(
      (service) =>
        `<div style="margin:0 0 10px;padding:16px 18px;border:1px solid #ece7ea;border-radius:14px;background:#fcfbfc">` +
        `<p style="margin:0;font-weight:700;color:#111;font-size:15px">${escapeHtml(service.name)}</p>` +
        `<p style="margin:4px 0 0;color:#4b5563;font-size:14px;line-height:1.5">${escapeHtml(service.purpose)}</p>` +
        `<p style="margin:4px 0 0;color:#6b7280;font-size:13px;line-height:1.5">${escapeHtml(service.detail)}</p>` +
        `<p style="margin:8px 0 0;font-size:13px"><strong style="color:#974c67">${escapeHtml(service.price)}</strong>` +
        `<span style="color:#9ca3af">&nbsp;&middot;&nbsp;${escapeHtml(service.time)}</span></p>` +
        `</div>`,
    )
    .join("");

  const body =
    `<p style="margin:0 0 2px;color:#974c67;font-size:12px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase">UXnicorp</p>` +
    `<h1 style="margin:0 0 12px;font-size:23px;line-height:1.25;color:#111;letter-spacing:-0.02em">${escapeHtml(copies.greeting)}</h1>` +
    `<p style="margin:0 0 20px;color:#374151;font-size:15px">${escapeHtml(copies.intro)}</p>` +
    `<div style="height:1px;background:#ece7ea;margin:24px 0"></div>` +
    `<h2 style="margin:0 0 10px;font-size:12px;text-transform:uppercase;letter-spacing:0.12em;color:#6b7280">${escapeHtml(copies.aboutTitle)}</h2>` +
    aboutRows +
    `<div style="height:1px;background:#ece7ea;margin:24px 0"></div>` +
    `<p style="margin:0 0 2px;color:#974c67;font-size:12px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase">${escapeHtml(copies.servicesEyebrow)}</p>` +
    `<h2 style="margin:0 0 14px;font-size:19px;line-height:1.3;color:#111;letter-spacing:-0.01em">${escapeHtml(copies.servicesTitle)}</h2>` +
    serviceCards +
    `<p style="margin:10px 0 0;font-size:13px"><a href="${servicesLink}" style="color:#974c67;font-weight:700;text-decoration:none">${escapeHtml(copies.servicesCta)} &rarr;</a></p>` +
    `<div style="margin:24px 0 0;padding:16px 18px;border-radius:14px;background:#fdf2f8;border:1px solid #f3e3ee">` +
    `<p style="margin:0;color:#374151;font-size:14px">${escapeHtml(copies.reply)}</p>` +
    `</div>` +
    `<p style="margin:18px 0 0;color:#9ca3af;font-size:12px;line-height:1.5">${escapeHtml(copies.footer)} &middot; <a href="${EMAIL_SITE}" style="color:#9ca3af;text-decoration:underline">${escapeHtml(siteLabel)}</a></p>`;

  const html = emailDocument({
    title: copies.subject,
    preheader: copies.preheader,
    lang: locale,
    body,
  });

  const text = [
    copies.greeting,
    "",
    copies.intro,
    "",
    copies.aboutTitle.toUpperCase(),
    ...about.map((line) => `- ${line}`),
    "",
    copies.servicesEyebrow.toUpperCase(),
    ...services.map(
      (service) =>
        `- ${service.name}: ${service.purpose} ${service.detail} (${service.price}, ${service.time})`,
    ),
    `${copies.servicesCta}: ${servicesLink}`,
    "",
    copies.reply,
    "",
    `${copies.footer} - ${siteLabel}`,
    "",
  ].join("\n");

  return { subject: copies.subject, html, text };
}
