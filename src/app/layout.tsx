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
    "Create a static QR code in the browser for URL, text, email, phone, SMS, Wi-Fi, and vCard 4.0. Formatting is standards-aware. Scan success is not guaranteed.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "QRMint — QR Generator",
    description:
      "Create a static QR code in the browser with standards-aware formatting. Scan success is not guaranteed.",
    url: siteUrl,
    siteName: "QRMint",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "QRMint — QR Generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "QRMint — QR Generator",
    description:
      "Create a static QR code in the browser with standards-aware formatting. Scan success is not guaranteed.",
    images: ["/og.png"],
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
