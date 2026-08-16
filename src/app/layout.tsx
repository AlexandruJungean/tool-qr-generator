import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const siteUrl = "https://qr.alexjungean.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "QRMint — QR Generator",
    template: "%s — QRMint",
  },
  description:
    "A browser-local QR generator with standards-aware formatting. This foundation build serves the application shell; the full generator editor is not available yet.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "QRMint — QR Generator",
    description:
      "A browser-local QR generator with standards-aware formatting. The full generator editor is not available in this foundation build.",
    url: siteUrl,
    siteName: "QRMint",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand focus:px-3 focus:py-2 focus:text-background-deep"
        >
          Skip to content
        </a>
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
