import React from "react";
import type { Metadata } from "next";

import { Anton, Inter, Schibsted_Grotesk } from "next/font/google";

import "./globals.css";
import { PageShell } from "../components/page-shell";
import { ThemeProvider } from "../components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const display = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Fluxworks",
  description:
    "We build scalable SaaS products for modern businesses. Pharmacy Management, Retail Suite, and Clinic Management solutions.",
  icons: {
    icon: "/onlylogo.png",
    shortcut: "/onlylogo.png",
    apple: "/onlylogo.png",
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
        className={`${inter.className} antialiased bg-white text-[#0a0a0a] dark:bg-[#080808] dark:text-[#fafafa] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${inter.variable} ${anton.variable} ${display.variable}`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <PageShell>{children}</PageShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
