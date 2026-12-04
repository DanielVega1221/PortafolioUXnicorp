import { NextResponse } from "next/server";
import { asString, readJsonRequest } from "@/lib/apiGuard";
import { EMAIL_SITE, SERVICES_EN, SERVICES_ES } from "@/lib/emailContent";
import { clientIp, createRateLimiter } from "@/lib/rateLimit";
import {
  DEFAULT_TO,
  EMAIL_RE,
  emailDocument,
  escapeHtml,
  sendEmail,
  type SendEmailInput,
  type SendEmailResult,
} from "@/lib/resend";
import { verifyTurnstile } from "@/lib/turnstile";

/**
 * UX Score lead endpoint.
 *
 * The visitor can ask to receive the UX Score summary by email. This route:
 *  1. notifies the team (CONTACT_TO) so the lead is never lost, and
 *  2. sends the visitor a formatted report plus a short overview of what we do
 *     and how we work (the report doubles as a soft marketing follow-up).
 *
 * Nothing is stored: the lead is sent and forgotten.
 *
 * Env (see docs/contacto-email.md): RESEND_API_KEY, CONTACT_TO, CONTACT_FROM.
 */

export const runtime = "nodejs";
// Internal notice (with one retry) + visitor report run sequentially.
export const maxDuration = 30;

type Area = { label?: string; value?: string };
type Priority = { title?: string; recommendation?: string; target?: string };

type UxScorePayload = {
  email?: string;
  score?: number;
  status?: string;
  /** One-line diagnosis derived from the answers. */
  diagnosis?: string;
  /** Short explanation that supports the diagnosis. */
  reading?: string;
  /** What the visitor wants their site to achieve (context, not a score). */
  goal?: string;
  /** What the visitor should start measuring. */
  measure?: string;
  areas?: Area[];
  priorities?: Priority[];
  locale?: string;
  /** Honeypot field — must stay empty. */
  website?: string;
  /** Cloudflare Turnstile token. Required only when the secret is configured. */
  turnstileToken?: string;
};

const SITE = EMAIL_SITE;

// Best-effort in-memory rate limit (see src/lib/rateLimit.ts).
const isRateLimited = createRateLimiter(10 * 60 * 1000, 5);

// Second cap keyed by destination address: this route emails an address the
// visitor chooses, so without it the form could be used to bomb a third party
// with our sender domain.
const isRecipientRateLimited = createRateLimiter(10 * 60 * 1000, 2);

// The internal notification is the only copy of the lead, so it gets one retry
// (transient failures) and a fallback inbox (in case CONTACT_TO is misconfigured).
// Both stay inside a small budget: the visitor already has their report and the
// request should not outlive the platform timeout.
const LEAD_BUDGET_MS = 8_000;
const LEAD_RETRY_TIMEOUT_MS = 4_000;

function extractAddress(value: string): string {
  const match = value.match(/<([^>]+)>/);
  return (match ? match[1] : value).trim().toLowerCase();
}

/** No key, or a sender domain Resend will refuse again: don't waste attempts. */
function isPermanentTransportFailure(result: SendEmailResult): boolean {
  if (result.ok) return false;
  return (
    result.reason === "missing_api_key" ||
    result.status === 401 ||
    result.status === 403
  );
}

/** Retry only what can plausibly succeed on a second try. */
function isRetryable(result: SendEmailResult): boolean {
  if (result.ok) return false;
  // Timeouts/network errors have no status; 429 and 5xx are transient too.
  return result.status === undefined || result.status === 429 || result.status >= 500;
}

/**
 * Send the team notification with a retry and a fallback inbox.
 *
 * The visitor report may already have been delivered, so a failure here cannot
 * be shown in the UI. Instead we try harder before giving up: a transient error
 * gets one retry, and a rejected recipient gets a second attempt against
 * DEFAULT_TO (the usual cause of "the lead disappeared" is a wrong CONTACT_TO).
 */
async function sendInternalLead(input: SendEmailInput): Promise<SendEmailResult> {
  const startedAt = Date.now();
  const remaining = () => LEAD_BUDGET_MS - (Date.now() - startedAt);
  const canFallBack = () =>
    extractAddress(input.to) !== extractAddress(DEFAULT_TO) && remaining() > 1_000;

  let result = await sendEmail(input);
  if (result.ok || isPermanentTransportFailure(result)) return result;

  if (isRetryable(result) && remaining() > LEAD_RETRY_TIMEOUT_MS) {
    result = await sendEmail({ ...input, timeoutMs: LEAD_RETRY_TIMEOUT_MS });
    if (result.ok || isPermanentTransportFailure(result)) return result;
  }

  if (!canFallBack()) return result;

  const fallbackResult = await sendEmail({
    ...input,
    to: DEFAULT_TO,
    timeoutMs: Math.min(LEAD_RETRY_TIMEOUT_MS, remaining()),
  });
  if (fallbackResult.ok) {
    // The lead is safe, but the configured inbox is not receiving mail: say so.
    console.warn(
      `[ux-score] CONTACT_TO delivery failed (${result.reason}/${result.status ?? ""}); lead sent to DEFAULT_TO instead`,
    );
  }
  return fallbackResult;
}

type EmailStep = { title: string; text: string };

const PROCESS_ES: EmailStep[] = [
  {
    title: "Primera charla, sin costo",
    text: "Vemos qué necesitás, qué tenés hoy y si tiene sentido trabajar juntos.",
  },
  {
    title: "Propuesta y plan",
    text: "Alcance, tiempos y presupuesto por escrito. Sin costos que aparecen después.",
  },
  {
    title: "Diseño y validación",
    text: "Estructura y visual. Iteramos hasta que esté bien antes de programar.",
  },
  {
    title: "Desarrollo y QA",
    text: "Avances reales y pruebas antes de publicar.",
  },
  {
    title: "Lanzamiento y seguimiento",
    text: "Deploy, analítica y acompañamiento después de salir online.",
  },
];

const PROCESS_EN: EmailStep[] = [
  {
    title: "First call, free",
    text: "We look at what you need, what you have and whether it makes sense to work together.",
  },
  {
    title: "Proposal and plan",
    text: "Scope, timeline and budget in writing. No surprise costs.",
  },
  {
    title: "Design and validation",
    text: "Structure and visuals. We iterate until it's right before writing code.",
  },
  {
    title: "Development and QA",
    text: "Real progress and testing before launch.",
  },
  {
    title: "Launch and follow-up",
    text: "Deploy, analytics and support after going live.",
  },
];

const WHY_ES = [
  "Hablás directo con quien diseña y programa, sin intermediarios.",
  "Precio y alcance por escrito antes de empezar.",
  "Performance y SEO desde el día uno, no como extra.",
  "El código y el contenido quedan en tus manos.",
];

const WHY_EN = [
  "You talk directly to the person who designs and builds, no middlemen.",
  "Scope and price in writing before we start.",
  "Performance and SEO from day one, not as an add-on.",
  "The code and content stay in your hands.",
];

function renderVisitorEmail(input: {
  score: number;
  status: string;
  diagnosis: string;
  reading: string;
  goal: string;
  measure: string;
  areas: { label: string; value: string }[];
  priorities: { title: string; recommendation: string; target: string }[];
  locale: "es" | "en";
}) {
  const { score, status, diagnosis, reading, goal, measure, areas, priorities, locale } = input;
  const isEN = locale === "en";

  // ASCII separators in the subject: some clients render an em dash as
  // mojibake even when the body is encoded correctly.
  const subject = isEN
    ? `Your UX Score (indicative): ${score}/100 - diagnosis, services and next steps`
    : `Tu UX Score (orientativo): ${score}/100 - diagnóstico, servicios y próximos pasos`;

  const services = isEN ? SERVICES_EN : SERVICES_ES;
  const processSteps = isEN ? PROCESS_EN : PROCESS_ES;
  const why = isEN ? WHY_EN : WHY_ES;

  const copies = isEN
    ? {
        preheader: `Your UX Score: ${score}/100. The full diagnosis, plus what we do and how we work.`,
        headline: "Your full diagnosis.",
        intro:
          "Thanks for taking the UX Score. Here's the report built from your answers and, at the end, what we can do to help you fix what came up.",
        diagnosisLabel: "Diagnosis",
        goalLabel: "What you want your site to do",
        areasTitle: "Where you stand",
        prioritiesTitle: "What I'd do first",
        measureTitle: "What to measure",
        servicesEyebrow: "What we do",
        servicesTitle: "From diagnosis to plan",
        servicesIntro:
          "We design and build websites, online stores and custom software. One team from strategy to code.",
        servicesCta: "See all services",
        processEyebrow: "How we work",
        processTitle: "Five steps, no surprises",
        whyTitle: "Why work with us",
        nextTitle: "Next step",
        nextBody:
          "If you want, we can review your UX Score together and tell you where to start. The first call is free and there's no commitment.",
        reply: "To set it up, just reply to this email.",
        referral:
          "P.S. If you know someone who could use this, refer us: you both get 10% off your next project.",
        careTitle: "Care Plan",
        careBody: "Updates, backups and support after launch, from USD 20/month.",
        disclaimer:
          "The UX Score is an indicative estimate based on your answers; it is not an audit or a technical report of your site.",
        footer: "UXnicorp - design that converts, code that lasts.",
        received: "You received this email because you asked for your UX Score on our site.",
        lang: "en",
      }
    : {
        preheader: `Tu UX Score: ${score}/100. El informe completo, más qué hacemos y cómo trabajamos.`,
        headline: "Tu diagnóstico, completo.",
        intro:
          "Gracias por hacer el UX Score. Acá está el informe con tus respuestas y, al final, qué podemos hacer para ayudarte a resolver lo que apareció.",
        diagnosisLabel: "Diagnóstico",
        goalLabel: "Qué querés que haga tu web",
        areasTitle: "Dónde estás parado",
        prioritiesTitle: "Qué haría primero",
        measureTitle: "Qué medir",
        servicesEyebrow: "Qué hacemos",
        servicesTitle: "De diagnóstico a plan",
        servicesIntro:
          "Diseñamos y construimos sitios, tiendas y sistemas a medida. Un solo equipo desde la estrategia hasta el código.",
        servicesCta: "Ver todos los servicios",
        processEyebrow: "Cómo trabajamos",
        processTitle: "Cinco pasos, sin sorpresas",
        whyTitle: "Por qué con nosotros",
        nextTitle: "Próximo paso",
        nextBody:
          "Si querés, revisamos juntos tu UX Score y te decimos por dónde empezar. La primera charla es sin costo y sin compromiso.",
        reply: "Para coordinarlo, respondé este mail.",
        referral:
          "P.D. Si conocés a alguien a quien le sirva, recomendanos: los dos reciben 10% de descuento en su próximo proyecto.",
        careTitle: "Plan Cuidado",
        careBody: "Actualizaciones, backups y soporte después del lanzamiento, desde USD 20/mes.",
        disclaimer:
          "El UX Score es una estimación orientativa a partir de tus respuestas; no es una auditoría ni un informe técnico de tu sitio.",
        footer: "UXnicorp - diseño que convierte, código que dura.",
        received: "Recibiste este mail porque pediste tu UX Score en nuestro sitio.",
        lang: "es",
      };

  // No CTA back to the site: the report is a conversation starter, so the next
  // step is simply replying to this email. That keeps the visitor's address out
  // of any URL and avoids a round trip through the contact form.
  const servicesLink = isEN ? `${SITE}/en/servicios` : `${SITE}/servicios`;
  const siteLabel = SITE.replace(/^https?:\/\//, "");

  const divider = `<div style="height:1px;background:#ece7ea;margin:28px 0"></div>`;

  const areaRows = areas
    .map(
      (area) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#6b7280;vertical-align:top">${escapeHtml(area.label)}</td>` +
        `<td style="padding:6px 0;font-weight:600;color:#111">${escapeHtml(area.value)}</td></tr>`,
    )
    .join("");

  const priorityCards = priorities
    .map(
      (item, index) =>
        `<div style="margin:0 0 10px;padding:14px 16px;border:1px solid #ece7ea;border-radius:14px;background:#fff">` +
        `<p style="margin:0;font-weight:700;color:#111">${index + 1}. ${escapeHtml(item.title)}</p>` +
        `<p style="margin:6px 0 0;color:#4b5563;font-size:14px;line-height:1.5">${escapeHtml(item.recommendation)}</p>` +
        `<p style="margin:6px 0 0;color:#974c67;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em">${escapeHtml(item.target)}</p>` +
        `</div>`,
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

  const processRows = processSteps
    .map(
      (step, index) =>
        `<div style="margin:0 0 10px;padding:0 0 10px;border-bottom:1px solid #f1ecef">` +
        `<p style="margin:0;font-weight:700;color:#111;font-size:14px">${index + 1}. ${escapeHtml(step.title)}</p>` +
        `<p style="margin:3px 0 0;color:#4b5563;font-size:13px;line-height:1.5">${escapeHtml(step.text)}</p>` +
        `</div>`,
    )
    .join("");

  const whyRows = why
    .map(
      (item) =>
        `<p style="margin:0 0 6px;color:#374151;font-size:14px;line-height:1.5">&bull;&nbsp;${escapeHtml(item)}</p>`,
    )
    .join("");

  const body =
    `<p style="margin:0 0 2px;color:#974c67;font-size:12px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase">UXnicorp &middot; UX Score</p>` +
    `<h1 style="margin:0 0 12px;font-size:23px;line-height:1.25;color:#111;letter-spacing:-0.02em">${escapeHtml(copies.headline)}</h1>` +
    `<p style="margin:0 0 20px;color:#374151;font-size:15px">${escapeHtml(copies.intro)}</p>` +
    `<div style="padding:18px 20px;border-radius:16px;background:#fdf2f8;border:1px solid #f3e3ee;text-align:center">` +
    `<div style="font-size:40px;font-weight:800;letter-spacing:-0.03em;color:#111">${score}<span style="font-size:16px;color:#6b7280;font-weight:600">/100</span></div>` +
    `<div style="margin-top:4px;color:#974c67;font-weight:700">${escapeHtml(status)}</div>` +
    `</div>` +
    (diagnosis
      ? `<h3 style="margin:24px 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:0.12em;color:#6b7280">${escapeHtml(copies.diagnosisLabel)}</h3>` +
        `<p style="margin:0;font-size:17px;font-weight:700;color:#111">${escapeHtml(diagnosis)}</p>` +
        (reading ? `<p style="margin:6px 0 0;color:#4b5563;font-size:14px">${escapeHtml(reading)}</p>` : "") +
        (goal
          ? `<p style="margin:8px 0 0;color:#974c67;font-size:13px">${escapeHtml(copies.goalLabel)}: ${escapeHtml(goal)}</p>`
          : "")
      : "") +
    (areas.length
      ? `<h3 style="margin:24px 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.12em;color:#6b7280">${escapeHtml(copies.areasTitle)}</h3>` +
        `<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%">${areaRows}</table>`
      : "") +
    (priorities.length
      ? `<h3 style="margin:24px 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.12em;color:#6b7280">${escapeHtml(copies.prioritiesTitle)}</h3>` +
        priorityCards
      : "") +
    (measure
      ? `<div style="margin:16px 0 0;padding:14px 16px;border-radius:14px;background:#fdf2f8;border:1px solid #f3e3ee">` +
        `<p style="margin:0 0 2px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:#974c67">${escapeHtml(copies.measureTitle)}</p>` +
        `<p style="margin:0;color:#374151;font-size:14px">${escapeHtml(measure)}</p>` +
        `</div>`
      : "") +
    divider +
    `<p style="margin:0 0 2px;color:#974c67;font-size:12px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase">${escapeHtml(copies.servicesEyebrow)}</p>` +
    `<h2 style="margin:0 0 6px;font-size:19px;line-height:1.3;color:#111;letter-spacing:-0.01em">${escapeHtml(copies.servicesTitle)}</h2>` +
    `<p style="margin:0 0 14px;color:#4b5563;font-size:14px">${escapeHtml(copies.servicesIntro)}</p>` +
    serviceCards +
    `<p style="margin:10px 0 0;font-size:13px"><a href="${servicesLink}" style="color:#974c67;font-weight:700;text-decoration:none">${escapeHtml(copies.servicesCta)} &rarr;</a></p>` +
    divider +
    `<p style="margin:0 0 2px;color:#974c67;font-size:12px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase">${escapeHtml(copies.processEyebrow)}</p>` +
    `<h2 style="margin:0 0 12px;font-size:19px;line-height:1.3;color:#111;letter-spacing:-0.01em">${escapeHtml(copies.processTitle)}</h2>` +
    processRows +
    `<div style="margin:16px 0 0;padding:14px 16px;border-radius:14px;background:#f7f5f6;border:1px solid #ece7ea">` +
    `<p style="margin:0 0 6px;font-weight:700;color:#111;font-size:14px">${escapeHtml(copies.whyTitle)}</p>` +
    whyRows +
    `</div>` +
    `<p style="margin:14px 0 0;font-size:13px;color:#4b5563"><strong style="color:#111">${escapeHtml(copies.careTitle)}:</strong> ${escapeHtml(copies.careBody)}</p>` +
    `<div style="margin:24px 0 0;padding:18px 20px;border-radius:16px;background:#fdf2f8;border:1px solid #f3e3ee">` +
    `<p style="margin:0 0 4px;font-weight:700;color:#111">${escapeHtml(copies.nextTitle)}</p>` +
    `<p style="margin:0 0 10px;color:#4b5563;font-size:14px">${escapeHtml(copies.nextBody)}</p>` +
    `<p style="margin:0;font-size:14px;font-weight:700;color:#974c67">${escapeHtml(copies.reply)}</p>` +
    `<p style="margin:10px 0 0;font-size:12px;color:#9ca3af">${escapeHtml(copies.referral)}</p>` +
    `</div>` +
    `<p style="margin:18px 0 0;color:#9ca3af;font-size:12px;line-height:1.5">${escapeHtml(copies.disclaimer)}</p>` +
    `<p style="margin:6px 0 0;color:#9ca3af;font-size:12px;line-height:1.5">${escapeHtml(copies.received)}</p>` +
    `<p style="margin:6px 0 0;color:#9ca3af;font-size:12px;line-height:1.5">${escapeHtml(copies.footer)} &middot; <a href="${SITE}" style="color:#9ca3af;text-decoration:underline">${escapeHtml(siteLabel)}</a></p>`;

  const textLines = isEN
    ? [
        `Your UX Score (indicative): ${score}/100 - ${status}`,
        "",
        ...(diagnosis ? ["Diagnosis:", diagnosis, ...(reading ? [reading] : [])] : []),
        ...(goal ? [`What you want your site to do: ${goal}`] : []),
        "",
        ...(areas.length
          ? ["Where you stand:", ...areas.map((area) => `- ${area.label}: ${area.value}`), ""]
          : []),
        ...(priorities.length
          ? [
              "What I'd do first:",
              ...priorities.map(
                (item, index) => `${index + 1}. ${item.title} - ${item.recommendation} (${item.target})`,
              ),
              "",
            ]
          : []),
        ...(measure ? [`What to measure: ${measure}`, ""] : []),
        "---",
        "WHAT WE DO",
        copies.servicesIntro,
        ...services.map(
          (service) =>
            `- ${service.name}: ${service.purpose} ${service.detail} (${service.price}, ${service.time})`,
        ),
        `More: ${servicesLink}`,
        "",
        "HOW WE WORK",
        ...processSteps.map((step, index) => `${index + 1}. ${step.title}: ${step.text}`),
        "",
        "WHY WORK WITH US",
        ...why.map((item) => `- ${item}`),
        "",
        `${copies.careTitle}: ${copies.careBody}`,
        "",
        `${copies.nextTitle}: ${copies.nextBody}`,
        copies.reply,
        copies.referral,
        "",
        copies.disclaimer,
        copies.received,
        `${copies.footer} - ${siteLabel}`,
      ]
    : [
        `Tu UX Score (orientativo): ${score}/100 - ${status}`,
        "",
        ...(diagnosis ? ["Diagnóstico:", diagnosis, ...(reading ? [reading] : [])] : []),
        ...(goal ? [`Qué querés que haga tu web: ${goal}`] : []),
        "",
        ...(areas.length
          ? ["Dónde estás parado:", ...areas.map((area) => `- ${area.label}: ${area.value}`), ""]
          : []),
        ...(priorities.length
          ? [
              "Qué haría primero:",
              ...priorities.map(
                (item, index) => `${index + 1}. ${item.title} - ${item.recommendation} (${item.target})`,
              ),
              "",
            ]
          : []),
        ...(measure ? [`Qué medir: ${measure}`, ""] : []),
        "---",
        "QUÉ HACEMOS",
        copies.servicesIntro,
        ...services.map(
          (service) =>
            `- ${service.name}: ${service.purpose} ${service.detail} (${service.price}, ${service.time})`,
        ),
        `Más: ${servicesLink}`,
        "",
        "CÓMO TRABAJAMOS",
        ...processSteps.map((step, index) => `${index + 1}. ${step.title}: ${step.text}`),
        "",
        "POR QUÉ CON NOSOTROS",
        ...why.map((item) => `- ${item}`),
        "",
        `${copies.careTitle}: ${copies.careBody}`,
        "",
        `${copies.nextTitle}: ${copies.nextBody}`,
        copies.reply,
        copies.referral,
        "",
        copies.disclaimer,
        copies.received,
        `${copies.footer} - ${siteLabel}`,
      ];

  const html = emailDocument({
    title: subject,
    preheader: copies.preheader,
    lang: copies.lang,
    body,
  });

  return { subject, html, text: `${textLines.join("\n")}\n` };
}

export async function POST(request: Request) {
  const parsed = await readJsonRequest<UxScorePayload>(request);
  if (!parsed.ok) {
    return NextResponse.json(
      { ok: false, error: parsed.error },
      { status: parsed.status },
    );
  }
  const data = parsed.data;

  // Honeypot: silently accept, never send.
  if (asString(data.website).trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  if (isRateLimited(clientIp(request))) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const email = asString(data.email).trim().slice(0, 254);
  const score =
    typeof data.score === "number" && Number.isFinite(data.score)
      ? Math.min(100, Math.max(0, Math.round(data.score)))
      : null;
  const status = asString(data.status).trim().slice(0, 120);
  const diagnosis = asString(data.diagnosis).trim().slice(0, 200);
  const reading = asString(data.reading).trim().slice(0, 400);
  const goal = asString(data.goal).trim().slice(0, 120);
  const measure = asString(data.measure).trim().slice(0, 300);
  const locale: "es" | "en" = data.locale === "en" ? "en" : "es";

  const areas = (Array.isArray(data.areas) ? data.areas : [])
    .slice(0, 6)
    .map((area) => ({
      label: String(area?.label ?? "").slice(0, 80),
      value: String(area?.value ?? "").slice(0, 120),
    }))
    .filter((area) => area.label || area.value);

  const priorities = (Array.isArray(data.priorities) ? data.priorities : [])
    .slice(0, 3)
    .map((item) => ({
      title: String(item?.title ?? "").slice(0, 120),
      recommendation: String(item?.recommendation ?? "").slice(0, 400),
      target: String(item?.target ?? "").slice(0, 160),
    }))
    .filter((item) => item.title);

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }
  if (score === null) {
    return NextResponse.json({ ok: false, error: "missing_score" }, { status: 400 });
  }

  const turnstile = await verifyTurnstile(request, data.turnstileToken);
  if (!turnstile.ok) {
    return NextResponse.json({ ok: false, error: turnstile.error }, { status: turnstile.status });
  }

  if (isRecipientRateLimited(email.toLowerCase())) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const receivedAt = new Date().toISOString();
  const to = process.env.CONTACT_TO || DEFAULT_TO;
  const audience = locale === "en" ? "EN" : "ES";

  const lead = {
    source: "uxnicorp.com/ux-score",
    email,
    score,
    status,
    diagnosis,
    goal,
    audience,
    areas,
    priorities,
    receivedAt,
  };

  // 1) Internal notification (reply goes straight to the visitor).
  const internalSubject = `Nuevo UX Score: ${score}/100 - ${email}`;
  const internalRow = (label: string, value: string) =>
    `<tr><td style="padding:4px 16px 4px 0;color:#6b7280;vertical-align:top">${label}</td>` +
    `<td style="padding:4px 0;font-weight:600;color:#111">${value}</td></tr>`;

  const internalBody =
    `<h2 style="margin:0 0 16px;font-size:18px">Nuevo lead desde el UX Score</h2>` +
    `<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:16px">` +
    internalRow("Email", `<a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>`) +
    internalRow("Score", `${score}/100`) +
    internalRow("Estado", escapeHtml(status || "-")) +
    (goal ? internalRow("Objetivo", escapeHtml(goal)) : "") +
    internalRow("Idioma", audience) +
    `</table>` +
    (diagnosis
      ? `<p style="margin:0 0 4px;color:#6b7280">Diagnóstico</p>` +
        `<p style="margin:0 0 14px;color:#111"><strong>${escapeHtml(diagnosis)}</strong>` +
        (reading ? `<br /><span style="color:#4b5563">${escapeHtml(reading)}</span>` : "") +
        `</p>`
      : "") +
    `<p style="margin:0 0 4px;color:#6b7280">Áreas</p>` +
    `<ul style="margin:0 0 14px;padding-left:18px;color:#111">${areas.map((area) => `<li>${escapeHtml(area.label)}: ${escapeHtml(area.value)}</li>`).join("")}</ul>` +
    `<p style="margin:0 0 4px;color:#6b7280">Prioridades</p>` +
    `<ol style="margin:0;padding-left:18px;color:#111">${priorities.map((item) => `<li>${escapeHtml(item.title)} - ${escapeHtml(item.recommendation)} <em>(${escapeHtml(item.target)})</em></li>`).join("")}</ol>` +
    `<p style="margin:16px 0 0;color:#9ca3af;font-size:12px">Recibido ${escapeHtml(receivedAt)} &middot; Respondé este mail para contestarle directo.</p>`;

  const internalHtml = emailDocument({
    title: internalSubject,
    lang: "es",
    body: internalBody,
  });

  const internalText =
    `Nuevo lead desde el UX Score\n\n` +
    `Email: ${email}\n` +
    `Score: ${score}/100\n` +
    `Estado: ${status || "-"}\n` +
    `Objetivo: ${goal || "-"}\n` +
    `Idioma: ${audience}\n\n` +
    `Diagnóstico:\n${diagnosis || "-"}${reading ? `\n${reading}` : ""}\n\n` +
    `Áreas:\n${areas.map((area) => `- ${area.label}: ${area.value}`).join("\n")}\n\n` +
    `Prioridades:\n${priorities.map((item, index) => `${index + 1}. ${item.title} - ${item.recommendation} (${item.target})`).join("\n")}\n\n` +
    `Recibido: ${receivedAt}`;

  // 2) Summary for the visitor.
  const visitor = renderVisitorEmail({
    score,
    status,
    diagnosis,
    reading,
    goal,
    measure,
    areas,
    priorities,
    locale,
  });

  const internalInput: SendEmailInput = {
    to,
    subject: internalSubject,
    html: internalHtml,
    text: internalText,
    replyTo: email,
  };

  // The visitor report and the team notification are independent, so they go
  // out at the same time. The internal one retries (with a fallback inbox) on
  // its own, inside a budget so a slow provider cannot hold the response.
  const [internalResult, visitorResult] = await Promise.all([
    sendInternalLead(internalInput),
    sendEmail({
      to: email,
      subject: visitor.subject,
      html: visitor.html,
      text: visitor.text,
      replyTo: to,
    }),
  ]);

  if (!internalResult.ok) {
    console.error(
      `[ux-score][ALERT] lead not delivered - ${internalResult.reason}/${internalResult.status ?? ""} ${internalResult.detail ?? ""} | lead: ${JSON.stringify(lead)}`,
    );
  }
  if (!visitorResult.ok) {
    console.error(
      `[ux-score] visitor report failed - ${visitorResult.reason}/${visitorResult.status ?? ""} ${visitorResult.detail ?? ""} | lead: ${JSON.stringify(lead)}`,
    );
  }

  // The visitor can only act on their own report: if that failed, invite a
  // retry. `leadCaptured` reports the internal delivery separately, so a lost
  // team notification stays visible to monitoring even when the visitor got mail.
  return NextResponse.json({ ok: visitorResult.ok, leadCaptured: internalResult.ok });
}
