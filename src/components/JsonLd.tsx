const siteUrl = "https://qr.alexjungean.com";

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "QR Generator",
      url: siteUrl,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      description:
        "Create a static QR code in the browser for URL, text, email, phone, SMS, Wi-Fi, and vCard 4.0. Formatting is standards-aware. Scan success is not guaranteed.",
    },
  ],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
