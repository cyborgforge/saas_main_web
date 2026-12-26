import React from "react";
import type { Metadata } from "next";

import { Inter, Schibsted_Grotesk } from "next/font/google";

import "./globals.css";
import { PageShell } from "../components/page-shell";
import { ThemeProvider } from "../components/theme-provider";
import { CONTACT_DETAILS } from "@/lib/content";
import { getSiteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const display = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_NAME} · Retail, pharmacy, and warehouse SaaS`,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Fluxworks",
    "POS billing",
    "GST invoicing",
    "pharmacy software",
    "warehouse management",
    "retail ERP",
    "India",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: { canonical: siteUrl },
  openGraph: {
    title: `${SITE_NAME} · Retail, pharmacy, and warehouse SaaS`,
    description: SITE_DESCRIPTION,
    url: siteUrl,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_IN",
    images: [{ url: "/onlylogo.png", width: 181, height: 216, alt: "Fluxworks" }],
  },
  twitter: {
    card: "summary",
    title: `${SITE_NAME} · Retail, pharmacy, and warehouse SaaS`,
    description: SITE_DESCRIPTION,
    images: ["/onlylogo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/onlylogo.png",
    shortcut: "/onlylogo.png",
    apple: "/onlylogo.png",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: siteUrl,
  logo: `${siteUrl}/onlylogo.png`,
  email: CONTACT_DETAILS.supportEmail,
  telephone: CONTACT_DETAILS.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "First Floor, No.176A, Palai Road",
    addressLocality: "Thoothukudi",
    addressRegion: "Tamil Nadu",
    postalCode: "628008",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
    >
      <body
        className={`${inter.className} antialiased bg-white text-[#0a0a0a] dark:bg-[#0a0a0a] dark:text-[#fafafa] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${inter.variable} ${display.variable}`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <PageShell>{children}</PageShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
