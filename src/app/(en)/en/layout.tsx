import type { Metadata } from "next";
import { AppShell } from "@/app/AppShell";

export const metadata: Metadata = {
  metadataBase: new URL("https://uxnicorp.com"),
  title: {
    template: "%s | UXnicorp",
    default: "UXnicorp — Web Dev & UX Agency in Argentina",
  },
  description:
    "Custom web design and development for service businesses. Talk directly to the people who build it. Clear scope, no middlemen.",
  alternates: {
    canonical: "https://uxnicorp.com/en",
    languages: {
      es: "https://uxnicorp.com/",
      en: "https://uxnicorp.com/en",
      "x-default": "https://uxnicorp.com/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_AR"],
    url: "https://uxnicorp.com/en",
    siteName: "UXnicorp",
    title: "UXnicorp — Web Dev & UX Agency in Argentina",
    description:
      "Web design and development with purpose. We understand your business before designing. Clear pricing, direct communication, no middlemen.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1343,
        height: 633,
        alt: "UXnicorp — Web Development Agency Argentina",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UXnicorp — Web Dev & UX Agency in Argentina",
    description:
      "Web design and development with purpose. We understand your business before designing. Clear pricing, direct communication, no middlemen.",
    images: ["/og-image.jpg"],
  },
};

export default function EnRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell lang="en">{children}</AppShell>;
}

