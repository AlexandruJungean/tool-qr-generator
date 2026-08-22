import type { Metadata } from "next";

export const LEGAL_EFFECTIVE_DATE_ISO = "2026-08-20";
export const LEGAL_EFFECTIVE_DATE_EN = "20 August 2026";
export const LEGAL_EFFECTIVE_DATE_RO = "20 august 2026";

export const OPERATOR = {
  name: "Alexandru Jungean",
  email: "alex.jungean@gmail.com",
  phoneDisplay: "+40 757 673 677",
  phoneTel: "+40757673677",
  city: "Cluj-Napoca",
  countryEn: "Romania",
  countryRo: "România",
  portfolio: "https://alexjungean.com",
  toolsIndex: "https://alexjungean.com/tools",
  contactPage: "https://alexjungean.com/contact",
} as const;

export const SERVICE = {
  name: "QR Generator",
  url: "https://qr.alexjungean.com",
} as const;

export const HOSTING = {
  name: "Netlify, Inc.",
  siteName: "qrmint-134",
  privacy: "https://www.netlify.com/privacy/",
  gdpr: "https://www.netlify.com/gdpr-dpa/",
} as const;

export const AUTHORITY = {
  anspdcpName:
    "Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP)",
  anspdcpUrl: "https://www.dataprotection.ro/",
  anspdcpAddress:
    "B-dul G-ral. Gheorghe Magheru nr. 28-30, Sector 1, București, România",
  anpcName: "Autoritatea Națională pentru Protecția Consumatorilor (ANPC)",
  anpcUrl: "https://anpc.ro/",
  odrUrl: "https://ec.europa.eu/consumers/odr",
} as const;

export const LEGAL_DOCUMENT_IDS = [
  "privacy",
  "terms",
  "cookies",
  "legal",
  "acceptable-use",
  "licenses",
  "accessibility",
] as const;

export type LegalDocumentId = (typeof LEGAL_DOCUMENT_IDS)[number];
export type LegalLocale = "en" | "ro";

export const LEGAL_NAV_LABELS: Record<
  LegalLocale,
  Record<LegalDocumentId, string>
> = {
  en: {
    privacy: "Privacy",
    terms: "Terms",
    cookies: "Cookies",
    legal: "Legal notice",
    "acceptable-use": "Acceptable use",
    licenses: "Licenses",
    accessibility: "Accessibility",
  },
  ro: {
    privacy: "Confidențialitate",
    terms: "Termeni",
    cookies: "Cookie-uri",
    legal: "Date legale",
    "acceptable-use": "Utilizare acceptabilă",
    licenses: "Licențe",
    accessibility: "Accesibilitate",
  },
};

export const LEGAL_TITLES: Record<
  LegalLocale,
  Record<LegalDocumentId, string>
> = {
  en: {
    privacy: "Privacy policy",
    terms: "Terms of use",
    cookies: "Cookie policy",
    legal: "Legal notice",
    "acceptable-use": "Acceptable use policy",
    licenses: "Licenses and notices",
    accessibility: "Accessibility statement",
  },
  ro: {
    privacy: "Politica de confidențialitate",
    terms: "Termeni de utilizare",
    cookies: "Politica de cookie-uri",
    legal: "Informații legale",
    "acceptable-use": "Politica de utilizare acceptabilă",
    licenses: "Licențe și mențiuni",
    accessibility: "Declarație de accesibilitate",
  },
};

export const LEGAL_DESCRIPTIONS: Record<
  LegalLocale,
  Record<LegalDocumentId, string>
> = {
  en: {
    privacy:
      "How QR Generator handles browser-local payloads and the limited technical data created when the site is loaded from Netlify.",
    terms:
      "Acceptable use, scan-compatibility limitations, intellectual property, and liability terms for QR Generator.",
    cookies:
      "QR Generator does not set cookies or browser storage. This page explains hosting logs and your controls.",
    legal:
      "Identity of the service provider, contact details, hosting, and the public legal document set for QR Generator.",
    "acceptable-use":
      "What you may and may not encode with QR Generator, including fraud, malware, and third-party rights.",
    licenses:
      "Copyright, font licences, and third-party open-source notices for QR Generator.",
    accessibility:
      "Accessibility measures, tested scope, and known limitations for QR Generator.",
  },
  ro: {
    privacy:
      "Cum tratează QR Generator payload-urile locale din browser și datele tehnice limitate create la încărcarea site-ului de pe Netlify.",
    terms:
      "Utilizare acceptabilă, limite de scanare, proprietate intelectuală și răspundere pentru QR Generator.",
    cookies:
      "QR Generator nu setează cookie-uri sau stocare în browser. Pagina explică jurnalele de găzduire și controalele tale.",
    legal:
      "Identitatea prestatorului, date de contact, găzduire și setul public de documente legale pentru QR Generator.",
    "acceptable-use":
      "Ce poți și ce nu poți codifica cu QR Generator, inclusiv fraudă, malware și drepturile terților.",
    licenses:
      "Drepturi de autor, licențe de fonturi și mențiuni open-source pentru QR Generator.",
    accessibility:
      "Măsuri de accesibilitate, domeniul testat și limitările cunoscute pentru QR Generator.",
  },
};

export function legalPath(id: LegalDocumentId, locale: LegalLocale): string {
  return locale === "ro" ? `/ro/${id}` : `/${id}`;
}

export const ALL_LEGAL_PATHS: string[] = LEGAL_DOCUMENT_IDS.flatMap((id) => [
  legalPath(id, "en"),
  legalPath(id, "ro"),
]);

export const PUBLIC_DOCUMENT_ROUTES: string[] = ["/", ...ALL_LEGAL_PATHS];

/** Representative pages for chrome/axe matrices. Privacy-boundary still uses every route. */
export const E2E_SHELL_ROUTES = [
  "/",
  "/privacy",
  "/ro/privacy",
  "/terms",
  "/cookies",
  "/legal",
  "/licenses",
] as const;

export const FOOTER_LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookies", label: "Cookies" },
  { href: "/legal", label: "Legal notice" },
] as const;

export function legalMetadata(
  id: LegalDocumentId,
  locale: LegalLocale,
): Metadata {
  return {
    title: LEGAL_TITLES[locale][id],
    description: LEGAL_DESCRIPTIONS[locale][id],
    alternates: {
      canonical: legalPath(id, locale),
      languages: {
        en: legalPath(id, "en"),
        ro: legalPath(id, "ro"),
        "x-default": legalPath(id, "en"),
      },
    },
  };
}

export type LegalTocItem = {
  id: string;
  label: string;
};
