import { Article, ExtLink, InLink } from "@/components/legal/LegalShell";
import {
  AUTHORITY,
  HOSTING,
  LEGAL_DOCUMENT_IDS,
  LEGAL_EFFECTIVE_DATE_EN,
  LEGAL_NAV_LABELS,
  LEGAL_TITLES,
  OPERATOR,
  SERVICE,
  legalPath,
  type LegalTocItem,
} from "@/lib/legal";

export const toc = [
  { id: "provider", label: "Service provider" },
  { id: "service", label: "The service" },
  { id: "contact", label: "Contact" },
  { id: "register", label: "Register and VAT" },
  { id: "hosting", label: "Hosting" },
  { id: "documents", label: "Legal documents" },
  { id: "ip", label: "Intellectual property" },
  { id: "liability", label: "Liability" },
  { id: "authorities", label: "Authorities" },
  { id: "law", label: "Applicable law" },
] as const satisfies readonly LegalTocItem[];

export function NoticeEn() {
  return (
    <>
      <p>
        This legal notice identifies the provider of {SERVICE.name} under
        Article 5 of Law no. 365/2002 on electronic commerce and Article 5
        of Directive 2000/31/EC. It also lists the public legal documents
        for the service.
      </p>

      <Article id="provider" title="1. Service provider">
        <p>
          Name: {OPERATOR.name}
          <br />
          Legal form: natural person
          <br />
          Place of establishment: {OPERATOR.city}, {OPERATOR.countryEn}
        </p>
        <p>
          A complete postal street address is available to competent
          authorities and to any person who makes a legitimate request to
          the contact email. It is not published here in order not to invent
          a street that is not on the public contact page.
        </p>
      </Article>

      <Article id="service" title="2. The service">
        <p>
          Trade name of the site: {SERVICE.name}
          <br />
          URL: <ExtLink href={SERVICE.url}>{SERVICE.url}</ExtLink>
          <br />
          Nature: free information-society service — a browser-local static
          QR generator with no account and no payment on this origin.
        </p>
        <p>
          The service is part of the Jungean Tools suite associated with{" "}
          <ExtLink href={OPERATOR.portfolio}>{OPERATOR.portfolio}</ExtLink>.
          The portfolio site is a separate website.
        </p>
      </Article>

      <Article id="contact" title="3. Contact">
        <ul>
          <li>
            Email:{" "}
            <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a>
          </li>
          <li>
            Phone:{" "}
            <a href={`tel:${OPERATOR.phoneTel}`}>{OPERATOR.phoneDisplay}</a>
          </li>
          <li>
            Contact page:{" "}
            <ExtLink href={OPERATOR.contactPage}>
              {OPERATOR.contactPage}
            </ExtLink>
          </li>
        </ul>
        <p>
          These details are the public identification used for the service.
          Use the email address for formal notices, including privacy and
          takedown requests about this origin.
        </p>
      </Article>

      <Article id="register" title="4. Register and VAT">
        <p>
          No trade-register number, European unique identifier, or VAT
          identification number is published for this service. The operator
          offers the tool as a natural person and does not collect a price on
          this origin.
        </p>
        <p>
          If a competent authority or a person with a legal interest requires
          a fiscal identification number, the operator will provide the
          number that applies, if any, in response to a request sent to the
          contact email.
        </p>
      </Article>

      <Article id="hosting" title="5. Hosting">
        <p>
          Host: {HOSTING.name}
          <br />
          Published project hostname: {SERVICE.url}
          <br />
          Host privacy information:{" "}
          <ExtLink href={HOSTING.privacy}>{HOSTING.privacy}</ExtLink>
        </p>
        <p>
          DNS and TLS for the qr subdomain are operated in the same
          Netlify-hosted zone as {OPERATOR.portfolio.replace("https://", "")}.
        </p>
      </Article>

      <Article id="documents" title="6. Legal documents">
        <p>The public legal set on this origin is:</p>
        <ul>
          {LEGAL_DOCUMENT_IDS.map((id) => (
            <li key={id}>
              <InLink href={legalPath(id, "en")}>
                {LEGAL_TITLES.en[id]}
              </InLink>{" "}
              ({LEGAL_NAV_LABELS.en[id]})
            </li>
          ))}
        </ul>
        <p>
          Romanian versions are published at the same paths under{" "}
          <InLink href="/ro/legal">/ro/…</InLink>. English prevails if the
          texts differ, without limiting mandatory Romanian or EU rights.
        </p>
      </Article>

      <Article id="ip" title="7. Intellectual property">
        <p>
          Site content is protected by copyright and related rights unless a
          third-party licence applies. Fonts and open-source components are
          listed in <InLink href="/licenses">licences and notices</InLink>.
          You may not copy the service in a way that suggests the operator
          published your copy.
        </p>
      </Article>

      <Article id="liability" title="8. Liability">
        <p>
          Use is governed by the <InLink href="/terms">terms of use</InLink>.
          Generated codes are not warranted to scan in every environment.
          Information on this site describes implemented, tested behaviour
          and does not create a professional mandate.
        </p>
      </Article>

      <Article id="authorities" title="9. Authorities">
        <ul>
          <li>
            Data protection: {AUTHORITY.anspdcpName},{" "}
            {AUTHORITY.anspdcpAddress}.{" "}
            <ExtLink href={AUTHORITY.anspdcpUrl}>
              {AUTHORITY.anspdcpUrl}
            </ExtLink>
          </li>
          <li>
            Consumer protection: {AUTHORITY.anpcName}.{" "}
            <ExtLink href={AUTHORITY.anpcUrl}>{AUTHORITY.anpcUrl}</ExtLink>
          </li>
          <li>
            EU online dispute resolution:{" "}
            <ExtLink href={AUTHORITY.odrUrl}>{AUTHORITY.odrUrl}</ExtLink>
          </li>
        </ul>
      </Article>

      <Article id="law" title="10. Applicable law">
        <p>
          The service is offered from {OPERATOR.city}, {OPERATOR.countryEn}.
          Romanian law applies to the provider-identification duty and, as
          set out in the terms, to the contract of use, subject to mandatory
          consumer and data-protection rules.
        </p>
        <p>Effective date of this version: {LEGAL_EFFECTIVE_DATE_EN}.</p>
      </Article>
    </>
  );
}
