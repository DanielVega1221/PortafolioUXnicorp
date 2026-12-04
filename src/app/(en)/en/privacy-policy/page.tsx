import type { Metadata } from "next";
import TransitionLink from "@/components/TransitionLink";
import Footer from "@/components/Footer";
import SiteNavbar from "@/components/nav/SiteNavbar";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "UXnicorp privacy policy. Learn how we handle your personal data, the use of cookies and your rights as a user on our website.",
  robots: { index: false, follow: true },
  alternates: {
    canonical: "https://uxnicorp.com/en/privacy-policy",
    languages: {
      en: "https://uxnicorp.com/en/privacy-policy",
      es: "https://uxnicorp.com/politica-de-privacidad",
      "x-default": "https://uxnicorp.com/politica-de-privacidad",
    },
  },
  openGraph: {
    title: "Privacy Policy | UXnicorp",
    description:
      "UXnicorp privacy policy. Learn how we handle your personal data, the use of cookies and your rights as a user on our website.",
    url: "https://uxnicorp.com/en/privacy-policy",
    type: "website",
    locale: "en_US",
    siteName: "UXnicorp",
    images: [
      {
        url: "/og-image.jpg",
        width: 1343,
        height: 633,
        alt: "UXnicorp — Privacy Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | UXnicorp",
    description:
      "UXnicorp privacy policy. Learn how we handle your personal data, the use of cookies and your rights as a user on our website.",
    images: ["/og-image.jpg"],
  },
};

const sections = [
  {
    title: "1. Data Controller",
    body: `The data controller responsible for personal data collected through this website is UXnicorp. Contact email: uxnicorp@gmail.com.`,
  },
  {
    title: "2. Data We Collect",
    body: `We may collect the following data:\n\n• Data you voluntarily provide through the contact form (name, email, project description).\n• If you take the UX Score and ask to receive the summary, you share your email and your test answers (score, evaluated areas and priorities) with us.\n• Navigation data collected automatically via Google Analytics (pages visited, session duration, country of origin, device). This data is anonymous and aggregated.\n• Technical data (IP address and browser signals) processed by Cloudflare Turnstile when you submit a form, for the sole purpose of verifying the submission is not automated.`,
  },
  {
    title: "3. Purpose of Processing",
    body: `Personal data you provide is used exclusively to:\n\n• Respond to your enquiry or project request.\n• Contact you regarding the project you described.\n• Send you a confirmation email with information about us and our services, when you choose to be contacted by email.\n\nNavigation data is used to analyse website usage and improve content and user experience.`,
  },
  {
    title: "4. Cookies and Google Analytics",
    body: `This site uses Google Analytics, a web analytics service provided by Google LLC. Google Analytics uses first-party cookies to anonymously collect information about user behaviour on the site.\n\nYou can opt out of tracking via the cookie banner that appears on your first visit, or at any time using the "Cookie preferences" link in the footer.\n\nMore information on how Google handles data: https://policies.google.com/privacy`,
  },
  {
    title: "5. Legal Basis",
    body: `The processing of your data is based on:\n\n• Your explicit consent, when you accept analytical cookies.\n• Pre-contractual measures, when you contact us to request information about our services.`,
  },
  {
    title: "6. Data Retention",
    body: `Personal data is retained for the time necessary to handle your enquiry. Analytics data is retained by Google according to their own retention policies.`,
  },
  {
    title: "7. Sharing Data with Third Parties",
    body: `We do not sell or share your data with third parties. To deliver the emails from the contact form and the UX Score we use an email delivery provider (Resend) acting as a data processor. To protect the forms against automated submissions we use Cloudflare Turnstile, which processes your IP address and technical browser signals for the sole purpose of distinguishing people from bots; it is not used for advertising or combined with other data. The third parties that may access data are Google LLC (via Google Analytics), Resend and Cloudflare, each under their own privacy policies and regulatory compliance.`,
  },
  {
    title: "8. Your Rights",
    body: `You have the right to access, rectify, erase, and object to the processing of your personal data. To exercise these rights, please write to us at uxnicorp@gmail.com.`,
  },
  {
    title: "9. Changes to This Policy",
    body: `We may update this privacy policy at any time. The current version will always be available on this page with the date of the last update.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
    <main id="main" tabIndex={-1}>
      <div className="px-4 pt-4 md:px-6">
        <SiteNavbar locale="en" />
      </div>
      <div className="mx-auto max-w-[780px] px-6 pb-20 pt-10 md:px-8 md:pb-28 md:pt-12">
      <div className="mb-12">
        <TransitionLink
          href="/en"
          className="mb-8 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-gray-500 transition-colors hover:text-gray-700"
        >
          ← UXnicorp
        </TransitionLink>
        <h1
          className="mt-6 text-[2.4rem] font-black leading-tight tracking-[-0.04em] text-gray-900 md:text-[3rem]"
        >
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-gray-500">Last updated: November 2026</p>
        <p className="mt-5 text-base leading-relaxed text-gray-600">
          At UXnicorp we take the privacy of our visitors seriously. This policy
          explains what data we collect, how we use it, and what your rights are.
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
          Any questions about this policy?{" "}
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
          href="/politica-de-privacidad"
          className="text-xs text-gray-500 underline-offset-2 hover:underline"
        >
          Leer en Español ›
        </TransitionLink>
      </div>
      </div>
    </main>
    <Footer locale="en" />
    </>
  );
}

