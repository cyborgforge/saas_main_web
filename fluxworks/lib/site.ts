import type { Metadata } from "next";

export const SITE_NAME = "Fluxworks";
export const SITE_DESCRIPTION =
  "Fluxworks SaaS for Indian retail, pharmacy, warehouse, and clinic operations. POS billing, GST invoicing, warehouse, delivery, payroll, and consultation.";

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}${path === "/" ? "" : path}`;
  const fullTitle = path === "/" ? `${SITE_NAME} · ${title}` : `${title} · ${SITE_NAME}`;

  return {
    title: path === "/" ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_IN",
      images: [{ url: "/onlylogo.png", width: 181, height: 216, alt: "Fluxworks" }],
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
      images: ["/onlylogo.png"],
    },
  };
}
