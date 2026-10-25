import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";

const fontSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const fontDisplay = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "WONK"],
});

import "./globals.css";
import { EcgLoader } from "@/components/ecg-loader";
import { RevealObserver } from "@/components/reveal-observer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader, type NavItem } from "@/components/site-header";
import { getServices, getSiteContent } from "@/lib/content";
import { mailHref, siteUrl, telHref, whatsappHref } from "@/lib/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1c5598",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Arrows Care Medical Centre | We care about lives",
    template: "%s | Arrows Care Medical Centre",
  },
  description:
    "Arrows Care Medical Centre (ACMC) — accessible patient-centred healthcare with excellence in quality and service.",
  icons: {
    icon: [
      { url: "/brand/acmc-logo-transparent.png?v=2", type: "image/png" },
    ],
    shortcut: "/brand/acmc-logo-transparent.png?v=2",
    apple: "/brand/acmc-logo.png?v=2",
  },
  openGraph: {
    title: "Arrows Care Medical Centre | We care about lives",
    description:
      "Accessible patient-centred healthcare with excellence in quality and service.",
    url: siteUrl,
    siteName: "Arrows Care Medical Centre",
    locale: "en_KE",
    type: "website",
    images: [{ url: "/brand/acmc-logo.png", width: 196, height: 157, alt: "Arrows Care Medical Centre Logo" }],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const content = await getSiteContent();
  const services = await getServices();

  const nav: NavItem[] = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    {
      href: "/services",
      label: "Services",
      children: services.map((s) => ({
        href: `/services/${s.slug}`,
        label: s.name,
      })),
    },
    { href: "/departments", label: "Departments" },
    { href: "/contact", label: "Contact Us" },
  ];

  const wa = content.contact.whatsappEnabled ? whatsappHref(content.contact) : null;

  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontDisplay.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream font-sans text-ink">
        <EcgLoader mode="initial" />
        <RevealObserver />
        <SiteHeader
          name={content.name}
          nav={nav}
          phoneDisplay={content.contact.phoneDisplay}
          telHref={telHref(content.contact)}
          whatsappHref={wa}
          email={content.contact.email}
          postalAddress={content.contact.postalAddress}
        />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter
          name={content.name}
          tagline={content.tagline}
          services={services}
          contact={content.contact}
          telHref={telHref(content.contact)}
          mailHref={mailHref(content.contact)}
          whatsappHref={wa}
        />
      </body>
    </html>
  );
}
