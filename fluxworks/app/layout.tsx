import React from "react";
import type { Metadata } from "next";

import { Anton, Schibsted_Grotesk } from "next/font/google";

import "./globals.css";
import { PageShell } from "../components/page-shell";
import { ThemeProvider } from "../components/theme-provider";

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
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased ${anton.variable} ${display.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <PageShell>{children}</PageShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
