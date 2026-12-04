import type { Metadata } from "next";
import TransitionLink from "@/components/TransitionLink";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/nav/SiteNavbar";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description:
    "Política de privacidad de UXnicorp. Conocé cómo tratamos tus datos personales, el uso de cookies y tus derechos como usuario en nuestro sitio web.",
  robots: { index: false, follow: true },
  alternates: {
    canonical: "https://uxnicorp.com/politica-de-privacidad",
    languages: {
      es: "https://uxnicorp.com/politica-de-privacidad",
      en: "https://uxnicorp.com/en/privacy-policy",
      "x-default": "https://uxnicorp.com/politica-de-privacidad",
    },
  },
  openGraph: {
    title: "Política de Privacidad | UXnicorp",
    description:
      "Política de privacidad de UXnicorp. Conocé cómo tratamos tus datos personales, el uso de cookies y tus derechos como usuario en nuestro sitio web.",
    url: "https://uxnicorp.com/politica-de-privacidad",
    type: "website",
    locale: "es_AR",
    siteName: "UXnicorp",
    images: [
      {
        url: "/og-image.jpg",
        width: 1343,
        height: 633,
        alt: "UXnicorp — Política de Privacidad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Política de Privacidad | UXnicorp",
    description:
      "Política de privacidad de UXnicorp. Conocé cómo tratamos tus datos personales, el uso de cookies y tus derechos como usuario en nuestro sitio web.",
    images: ["/og-image.jpg"],
  },
};

const sections = [
  {
    title: "1. Responsable del tratamiento",
    body: `El responsable del tratamiento de los datos personales recabados a través de este sitio web es UXnicorp, con dirección de contacto electrónico: uxnicorp@gmail.com.`,
  },
  {
    title: "2. Datos que recopilamos",
    body: `Podemos recopilar los siguientes datos:

• Datos que vos nos proporcionás voluntariamente a través del formulario de contacto (nombre, email, tipo de proyecto, descripción del proyecto y la página desde la que nos escribís).
• Si completás el UX Score, el diagnóstico se genera y se muestra en pantalla. Solo si elegís pedir una revisión completa y enviás el formulario de contacto, se incluirán en tu consulta el resultado y las respuestas del diagnóstico (puntaje, áreas evaluadas y prioridades), junto con los datos que completes en el formulario.
• Datos de navegación recopilados automáticamente a través de Google Analytics (páginas visitadas, tiempo de sesión, país de origen, dispositivo). Estos datos son anónimos y agregados.
• Datos técnicos (dirección IP y señales del navegador) procesados por Cloudflare Turnstile al enviar un formulario, con el único fin de verificar que no sea un envío automatizado.`
  },
  {
    title: "3. Finalidad del tratamiento",
    body: `Los datos personales que nos proporcionás se utilizan exclusivamente para:

• Responder a tu consulta o solicitud de presupuesto.
• Contactarte en relación con el proyecto que nos describiste.
• Enviarte un mail de confirmación con información sobre nosotros y nuestros servicios, cuando elegís que te respondamos por email.

Si elegís WhatsApp, el mensaje se arma en tu dispositivo y se abre WhatsApp con el texto precargado; en ese caso no se envía al servidor de UXnicorp, salvo que luego nos contactes por otro medio.

Los datos de navegación se utilizan para analizar el uso del sitio web y mejorar su contenido y experiencia de usuario.`
  },
  {
    title: "4. Cookies y Google Analytics",
    body: `Este sitio utiliza Google Analytics, un servicio de analítica web proporcionado por Google LLC. Google Analytics emplea cookies propias para recopilar información de forma anónima sobre el comportamiento de los usuarios en el sitio.

Podés aceptar o rechazar las cookies analíticas desde el banner que aparece al ingresar al sitio por primera vez. Si querés cambiar tu elección más adelante, podés borrar los datos del sitio en tu navegador y el banner volverá a mostrarse.

Más información sobre cómo Google trata los datos: https://policies.google.com/privacy`
  },
  {
    title: "5. Base legal",
    body: `El tratamiento de tus datos se basa en:\n\n• Tu consentimiento explícito, cuando aceptás las cookies analíticas.\n• La ejecución de medidas precontractuales, cuando nos contactás para solicitar información sobre nuestros servicios.`,
  },
  {
    title: "6. Conservación de datos",
    body: `No almacenamos tus datos en una base de datos propia. La información que nos enviás por el formulario de contacto se recibe por correo electrónico y se conserva en nuestros buzones y en los proveedores que intervienen en la entrega el tiempo necesario para gestionar tu consulta. Los datos de analítica son conservados por Google según sus propias políticas de retención.`
  },
  {
    title: "7. Compartición de datos con terceros",
    body: `No vendemos ni cedemos tus datos a terceros. Para entregar los emails del formulario de contacto usamos un proveedor de envío de correo (Resend), que actúa como encargado del tratamiento. Para proteger los formularios contra envíos automatizados usamos Cloudflare Turnstile, que procesa tu dirección IP y señales técnicas del navegador con el único fin de distinguir personas de bots; no se usa para publicidad ni se cruza con otros datos. Los terceros que pueden acceder a datos son Google LLC (mediante Google Analytics), Resend y Cloudflare, cada uno bajo su propia política de privacidad y cumplimiento normativo.`
  },
  {
    title: "8. Tus derechos",
    body: `Tenés derecho a acceder, rectificar, suprimir y oponerte al tratamiento de tus datos personales. Para ejercerlos, podés escribirnos a uxnicorp@gmail.com.`,
  },
  {
    title: "9. Cambios en esta política",
    body: `Podemos actualizar esta política de privacidad en cualquier momento. La versión vigente siempre estará disponible en esta página con la fecha de última actualización.`,
  },
];

export default function PoliticaPrivacidadPage() {
  return (
    <>
    <main id="main" tabIndex={-1}>
      <div className="px-4 pt-4 md:px-6">
        <SiteNavbar locale="es" />
      </div>
      <div className="mx-auto max-w-[780px] px-6 pb-20 pt-10 md:px-8 md:pb-28 md:pt-12">
      <div className="mb-12">
        <TransitionLink
          href="/"
          className="mb-8 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-gray-500 transition-colors hover:text-gray-700"
        >
          ← UXnicorp
        </TransitionLink>
        <h1
          className="mt-6 text-[2.4rem] font-black leading-tight tracking-[-0.04em] text-gray-900 md:text-[3rem]"
        >
          Política de Privacidad
        </h1>
        <p className="mt-3 text-sm text-gray-500">
          Última actualización: diciembre de 2026
        </p>
        <p className="mt-5 text-base leading-relaxed text-gray-600">
          En UXnicorp nos tomamos en serio la privacidad de quienes visitan nuestro
          sitio. Esta política explica qué datos recopilamos, para qué los usamos
          y cuáles son tus derechos.
        </p>
      </div>

      <div className="flex flex-col gap-10">
        {sections.map((s) => (
          <div
            key={s.title}
            className="rounded-2xl px-7 py-6"
            style={{
              background: "rgba(255,255,255,0.55)",
              border: "1px solid rgba(0,0,0,0.06)",
              boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
            }}
          >
            <h2 className="mb-3 text-base font-bold text-gray-900">{s.title}</h2>
            <p className="whitespace-pre-line text-sm leading-relaxed text-gray-600">
              {s.body}
            </p>
          </div>
        ))}
      </div>

      <div
        className="mt-12 rounded-2xl px-7 py-6"
        style={{
          background:
            "linear-gradient(135deg, rgba(243,122,166,0.12) 0%, rgba(202,222,249,0.18) 100%)",
          border: "1px solid rgba(243,122,166,0.18)",
        }}
      >
        <p className="text-sm text-gray-700">
          ¿Tenés alguna consulta sobre esta política?{" "}
          <a
            href="mailto:uxnicorp@gmail.com"
            className="font-semibold text-[#974c67] underline-offset-2 hover:underline"
          >
            uxnicorp@gmail.com
          </a>
        </p>
      </div>

      <div className="mt-8 text-center">
        <TransitionLink
          href="/en/privacy-policy"
          className="text-xs text-gray-500 underline-offset-2 hover:underline"
        >
          Read in English ›
        </TransitionLink>
      </div>
      </div>
    </main>
    <Footer locale="es" />
    </>
  );
}
