import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const siteUrl = "https://qr.alexjungean.com";

const siteTitle = "QR Generator - Tool - by Alexandru Jungean";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s - QR Generator",
  },
  description:
    "Create a static QR code in the browser for URL, text, email, phone, SMS, Wi-Fi, and vCard 4.0. Formatting is standards-aware. Scan success is not guaranteed.",
  applicationName: "QR Generator",
  authors: [{ name: "Alexandru Jungean", url: "https://alexjungean.com" }],
  creator: "Alexandru Jungean",
  icons: {
    icon: [{ url: "/favicon.png", sizes: "32x32", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "256x256" }],
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description:
      "Create a static QR code in the browser with standards-aware formatting. Scan success is not guaranteed.",
    url: siteUrl,
    siteName: "QR Generator",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: siteTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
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
