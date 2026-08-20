import type { ReactNode } from "react";
import {
  LEGAL_DOCUMENT_IDS,
  LEGAL_EFFECTIVE_DATE_EN,
  LEGAL_EFFECTIVE_DATE_RO,
  LEGAL_NAV_LABELS,
  LEGAL_TITLES,
  legalPath,
  type LegalDocumentId,
  type LegalLocale,
  type LegalTocItem,
} from "@/lib/legal";

export function ExtLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function InLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return <a href={href}>{children}</a>;
}

export function Article({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-8">
      <h2 className="mt-10 font-display text-xl font-semibold tracking-tight text-text">
        <a href={`#${id}`} className="text-inherit no-underline hover:underline">
          {title}
        </a>
      </h2>
      <div className="legal-article mt-4 space-y-4">{children}</div>
    </section>
  );
}

export function LegalShell({
  id,
  locale,
  toc,
  children,
}: {
  id: LegalDocumentId;
  locale: LegalLocale;
  toc: readonly LegalTocItem[];
  children: ReactNode;
}) {
  const title = LEGAL_TITLES[locale][id];
  const updated =
    locale === "ro" ? LEGAL_EFFECTIVE_DATE_RO : LEGAL_EFFECTIVE_DATE_EN;
  const otherLocale: LegalLocale = locale === "en" ? "ro" : "en";
  const contentsLabel = locale === "ro" ? "Cuprins" : "Contents";
  const updatedLabel = locale === "ro" ? "Actualizat" : "Last updated";
  const langLabel = locale === "ro" ? "Limbă" : "Language";
  const docsLabel = locale === "ro" ? "Documente legale" : "Legal documents";

  return (
    <main
      id="main"
      tabIndex={-1}
      lang={locale}
      className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-14"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-brand-light">
        {locale === "ro" ? "Document legal" : "Legal document"}
      </p>
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="font-display text-4xl font-semibold tracking-tight">
          {title}
        </h1>
        <p className="text-xs text-text-muted" aria-label={langLabel}>
          {locale === "en" ? (
            <span aria-current="page">English</span>
          ) : (
            <a href={legalPath(id, "en")}>English</a>
          )}
          <span aria-hidden="true"> · </span>
          {locale === "ro" ? (
            <span aria-current="page">Română</span>
          ) : (
            <a href={legalPath(id, "ro")}>Română</a>
          )}
        </p>
      </div>
      <p className="mt-3 text-sm text-text-muted">
        {updatedLabel}: <time dateTime="2026-08-20">{updated}</time>
        {" · "}
        {locale === "ro" ? "Versiune în vigoare" : "Effective version"}
      </p>

      <nav
        aria-label={docsLabel}
        className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-text-muted"
      >
        {LEGAL_DOCUMENT_IDS.map((docId) => {
          const href = legalPath(docId, locale);
          const label = LEGAL_NAV_LABELS[locale][docId];
          if (docId === id) {
            return (
              <span key={docId} aria-current="page" className="text-text">
                {label}
              </span>
            );
          }
          return (
            <a key={docId} href={href} className="hover:text-text">
              {label}
            </a>
          );
        })}
      </nav>

      <nav aria-label={contentsLabel} className="mt-8 rounded-lg bg-white/[0.03] px-4 py-4">
        <p className="text-sm font-semibold text-text">{contentsLabel}</p>
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-text-secondary">
          {toc.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="hover:text-text">
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="legal-doc mt-2 text-text-secondary">{children}</div>

      <p className="mt-12 text-sm text-text-muted">
        {locale === "ro" ? (
          <>
            Versiunea în limba română și versiunea în limba engleză descriu
            același serviciu. În caz de neconcordanță, prevalează versiunea în
            limba {otherLocale === "en" ? "engleză" : "română"} publicată la{" "}
            <InLink href={legalPath(id, "en")}>
              {legalPath(id, "en")}
            </InLink>
            , fără a aduce atingere drepturilor imperative ale consumatorilor
            din România sau din Uniunea Europeană.
          </>
        ) : (
          <>
            The English and Romanian texts describe the same service. If they
            differ, the English text at{" "}
            <InLink href={legalPath(id, "en")}>{legalPath(id, "en")}</InLink>{" "}
            prevails, without limiting any mandatory consumer or data-protection
            rights that apply in Romania or the European Union.
          </>
        )}
      </p>
    </main>
  );
}
