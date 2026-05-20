import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const display = Inter({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Neuro-Lab",
  description:
    "Neural sync protocols, firewall bypass research, and Neural Patch v1.0.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jetbrains.variable} ${display.variable} bg-lab-bg`}
    >
      <body className="font-mono bg-lab-bg">
        {children}
        {/*
          Gumroad overlay — loads checkout overlay for .gumroad-button links.
          Update GUMROAD_PRODUCT_URL in components/neuro-lab/cta-section.tsx with your product slug.
          Official script: https://gumroad.com/js/gumroad.js
        */}
        <Script
          src="https://gumroad.com/js/gumroad.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
