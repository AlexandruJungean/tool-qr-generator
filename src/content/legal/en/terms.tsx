import { Article, ExtLink, InLink } from "@/components/legal/LegalShell";
import {
  AUTHORITY,
  HOSTING,
  LEGAL_EFFECTIVE_DATE_EN,
  OPERATOR,
  SERVICE,
  type LegalTocItem,
} from "@/lib/legal";

export const toc = [
  { id: "agreement", label: "Agreement" },
  { id: "operator", label: "Operator and service" },
  { id: "eligibility", label: "Eligibility" },
  { id: "no-account", label: "No account and no price" },
  { id: "licence", label: "Licence to use the service" },
  { id: "operation", label: "How the service works" },
  { id: "your-content", label: "Your content" },
  { id: "logos", label: "Logos and third-party rights" },
  { id: "aup", label: "Acceptable use" },
  { id: "exports", label: "Exports and files" },
  { id: "scan", label: "Scan compatibility" },
  { id: "ip", label: "Intellectual property" },
  { id: "feedback", label: "Feedback" },
  { id: "third-parties", label: "Hosting and other sites" },
  { id: "no-advice", label: "No professional advice" },
  { id: "disclaimer", label: "Disclaimers" },
  { id: "liability", label: "Liability" },
  { id: "indemnity", label: "Indemnity" },
  { id: "consumers", label: "Consumer rights" },
  { id: "changes", label: "Changes and availability" },
  { id: "law", label: "Law and disputes" },
  { id: "general", label: "General" },
  { id: "contact", label: "Contact" },
] as const satisfies readonly LegalTocItem[];

export function TermsEn() {
  return (
    <>
      <p>
        These terms of use (the “terms”) govern access to and use of{" "}
        {SERVICE.name} at{" "}
        <ExtLink href={SERVICE.url}>{SERVICE.url}</ExtLink>. By loading or
        using the service you agree to these terms and to the{" "}
        <InLink href="/acceptable-use">acceptable use policy</InLink>. If you
        do not agree, do not use the service.
      </p>
      <p>
        The <InLink href="/privacy">privacy policy</InLink>,{" "}
        <InLink href="/cookies">cookie policy</InLink>,{" "}
        <InLink href="/legal">legal notice</InLink>,{" "}
        <InLink href="/licenses">licences</InLink>, and{" "}
        <InLink href="/accessibility">accessibility statement</InLink> form
        part of the public legal set. They do not reduce mandatory rights
        that cannot be waived.
      </p>

      <Article id="agreement" title="1. Agreement">
        <p>
          These terms are a contract between you and {OPERATOR.name}. They
          apply each time you use the generator or any public page on the
          origin {SERVICE.url}, including mirrors of the same published
          deploy on a Netlify hostname that serves this project.
        </p>
        <p>
          If you use the service for an organisation, you confirm you have
          authority to bind that organisation.
        </p>
      </Article>

      <Article id="operator" title="2. Operator and service">
        <p>
          The service is a browser-local static QR generator. It can encode
          URL (http and https only), plain text, email (RFC 6068 mailto),
          phone (RFC 3966 tel), SMS (RFC 5724 sms), Wi-Fi (the documented
          ZXing WIFI dialect), and vCard 4.0.           You may set colours, a transparent background, error
          correction, module and corner style (rounded modules join
          neighbouring dots), finder rounding, a quiet zone (four modules is
          the proposed default), and an optional JPEG, PNG, or WebP centre
          logo. Overlapping data modules under a logo are omitted rather than
          clipped. You may export PNG and a restricted SVG
          without an account or watermark.
        </p>
        <p>
          The service is an information-society service offered free of
          charge by {OPERATOR.name}, established in {OPERATOR.city},{" "}
          {OPERATOR.countryEn}. Provider identification is in the{" "}
          <InLink href="/legal">legal notice</InLink>.
        </p>
      </Article>

      <Article id="eligibility" title="3. Eligibility">
        <p>
          You must have legal capacity to enter a contract. If you are under
          the age of digital consent in your country, use the service only
          with a parent or guardian as required by local law. You must not
          use the service where applicable law forbids it.
        </p>
      </Article>

      <Article id="no-account" title="4. No account and no price">
        <p>
          The service does not create accounts, saved templates, or server-side
          drafts. There is no fee, subscription, or in-app purchase on this
          origin. Absence of a price does not create a warranty or a duty to
          keep the service online.
        </p>
      </Article>

      <Article id="licence" title="5. Licence to use the service">
        <p>
          The operator grants you a personal, revocable, non-exclusive,
          non-transferable, royalty-free licence to use the published
          interface to generate and export QR codes for lawful purposes, in
          line with these terms and the acceptable use policy.
        </p>
        <p>
          You may not scrape the service in a way that degrades availability,
          copy the site to misrepresent authorship, reverse engineer except
          where mandatory law allows, or use the service as an undisclosed
          backend for another product.
        </p>
      </Article>

      <Article id="operation" title="6. How the service works">
        <p>
          Generation runs in your browser after same-origin assets load.
          Serializers receive structured fields and emit strings. They do not
          execute a URI you paste as markup. URL input requires an explicit
          http or https scheme and uses the browser’s WHATWG URL parser.
        </p>
        <p>
          The operator does not host the destinations of URL codes, does not
          operate a redirector, and does not see Wi-Fi passwords, telephone
          numbers, or vCard fields you type.
        </p>
      </Article>

      <Article id="your-content" title="7. Your content">
        <p>
          You retain whatever rights you already have in the text, numbers,
          URLs, and files you supply. You grant no licence to the operator
          in that content, because the operator does not receive it.
        </p>
        <p>You are solely responsible for:</p>
        <ul>
          <li>the accuracy and lawfulness of everything you encode;</li>
          <li>
            having a legal basis to encode personal data of other people,
            including vCard contacts and telephone numbers;
          </li>
          <li>
            the consequences of printing, displaying, or sending a code,
            including sharing a Wi-Fi password or a mailto/sms body;
          </li>
          <li>
            checking a code with the devices and print process you will
            actually use, before you rely on it.
          </li>
        </ul>
      </Article>

      <Article id="logos" title="8. Logos and third-party rights">
        <p>
          If you attach a logo, you confirm you have the right to use that
          image in a QR code, including trade-mark and copyright rights. The
          service accepts JPEG, PNG, and WebP only, checks the file
          signature, enforces size bounds, and re-encodes the image in the
          browser. AVIF and SVG logos are rejected. Those limits are security
          bounds, not a statement about your brand guidelines.
        </p>
      </Article>

      <Article id="aup" title="9. Acceptable use">
        <p>
          You must comply with the{" "}
          <InLink href="/acceptable-use">acceptable use policy</InLink>. You
          must not use the service to create codes that facilitate fraud,
          phishing, malware, unsolicited communications abuse, unauthorized
          access, or other unlawful activity.
        </p>
        <p>
          Because generation is local, the operator does not inspect payloads
          in transit. Responsibility for encoded content remains with you
          even if the operator never sees it.
        </p>
      </Article>

      <Article id="exports" title="10. Exports and files">
        <p>
          PNG and SVG files are created on your device. SVG output contains
          only generated QR geometry and optional embedded re-encoded raster
          data. It is not a general-purpose SVG editor and must not be treated
          as a sandbox for third-party SVG.
        </p>
        <p>
          You decide where exported files are stored, printed, or published.
          The operator does not keep a copy.
        </p>
      </Article>

      <Article id="scan" title="11. Scan compatibility">
        <p>
          No QR generator can guarantee that a code will scan in every
          camera, application, screen, print process, material, damage
          level, or lighting condition.
        </p>
        <p>
          Contrast, logo-coverage, and transparent-background messages are
          versioned heuristics. They do not prove success or failure.
          Independent decoder tests and representative physical device or
          print checks, when recorded, are release gates. They are not a
          warranty that your code will scan for a third party.
        </p>
        <p>
          Four quiet-zone modules is the proposed default. You may reduce it;
          a warning appears below four. That warning is a heuristic. It is
          not a scan guarantee.
        </p>
      </Article>

      <Article id="ip" title="12. Intellectual property">
        <p>
          The operator owns or is licensed to use the service’s software,
          design, text, logo files shipped with the site, and compilation.
          Fonts and open-source components remain under their own licences,
          listed in <InLink href="/licenses">licences and notices</InLink>.
        </p>
        <p>
          “QR Generator”, the site chrome, and “Developed by Alexandru
          Jungean” do not give you a trade-mark licence beyond nominative
          reference to the tool you used.
        </p>
        <p>
          A QR code is a graphical encoding of your payload. These terms do
          not transfer any standard or patent licence beyond what applicable
          law already grants by using QR encoding in software.
        </p>
      </Article>

      <Article id="feedback" title="13. Feedback">
        <p>
          If you send ideas or corrections, you grant the operator a
          worldwide, royalty-free, irrevocable licence to use that feedback
          to improve the service, without an obligation to implement it or
          to keep it confidential unless you and the operator agree otherwise
          in writing.
        </p>
      </Article>

      <Article id="third-parties" title="14. Hosting and other sites">
        <p>
          The site is hosted by {HOSTING.name}. Availability, DNS, and TLS
          depend on that host and on your network. Linked sites, including{" "}
          <ExtLink href={OPERATOR.portfolio}>{OPERATOR.portfolio}</ExtLink>,
          are outside these terms.
        </p>
      </Article>

      <Article id="no-advice" title="15. No professional advice">
        <p>
          The service is a formatting and export tool. It is not legal,
          security, accessibility, printing, marketing, or medical advice. It
          is not a penetration-testing product and is not a substitute for
          checking a production code on the devices that matter to you.
        </p>
      </Article>

      <Article id="disclaimer" title="16. Disclaimers">
        <p>
          The service is provided “as is” and “as available”. To the maximum
          extent permitted by mandatory law, the operator disclaims implied
          warranties of merchantability, fitness for a particular purpose,
          quiet enjoyment, and non-infringement, and any warranty that:
        </p>
        <ul>
          <li>a generated code will scan in a given environment;</li>
          <li>a serializer matches every reader’s dialect in the field;</li>
          <li>the site will be uninterrupted or error-free;</li>
          <li>
            local processing will protect you from a compromised browser or
            extension.
          </li>
        </ul>
      </Article>

      <Article id="liability" title="17. Liability">
        <p>
          Nothing in these terms excludes or limits liability that cannot be
          excluded under Romanian or other applicable mandatory law,
          including liability for death or personal injury caused by
          negligence, for fraud or fraudulent misrepresentation, or for
          defects that mandatory consumer law will not allow to be excluded.
        </p>
        <p>
          Subject to the previous paragraph, the operator is not liable for:
        </p>
        <ul>
          <li>lost profits, data, goodwill, or print runs;</li>
          <li>failed scans, mis-scans, or reader-specific behaviour;</li>
          <li>
            disclosure of a payload you chose to encode, display, or send;
          </li>
          <li>unauthorized use of a code after it leaves your device;</li>
          <li>outages or changes at the hosting provider;</li>
          <li>indirect or consequential loss, where such exclusion is allowed.</li>
        </ul>
        <p>
          Where liability can be limited, the operator’s total liability
          arising out of the service is limited to the amount you paid the
          operator for the service in the twelve months before the claim,
          which is zero while the service remains free on this origin.
        </p>
      </Article>

      <Article id="indemnity" title="18. Indemnity">
        <p>
          You will indemnify the operator against claims, losses, and
          reasonable legal costs arising from your content, your codes, or
          your breach of these terms or the acceptable use policy, except to
          the extent caused by the operator’s wilful misconduct or where
          mandatory consumer law prohibits such an indemnity.
        </p>
      </Article>

      <Article id="consumers" title="19. Consumer rights">
        <p>
          If you are a consumer in Romania or the European Union, nothing in
          these terms takes away rights you have under mandatory consumer
          law, including rules on unfair terms. Because the service is free
          digital content supplied without a price, withdrawal and refund
          rules that apply to paid distance contracts do not create a payment
          to recover.
        </p>
        <p>
          Consumer complaints in Romania may be addressed to{" "}
          {AUTHORITY.anpcName} (
          <ExtLink href={AUTHORITY.anpcUrl}>{AUTHORITY.anpcUrl}</ExtLink>
          ). The European Online Dispute Resolution platform is at{" "}
          <ExtLink href={AUTHORITY.odrUrl}>{AUTHORITY.odrUrl}</ExtLink>. The
          operator is not obliged to use a particular alternative-dispute
          body unless the law requires it.
        </p>
      </Article>

      <Article id="changes" title="20. Changes and availability">
        <p>
          The operator may change the service, these terms, or take the
          origin offline, without a duty to keep older versions running. The
          date at the top of this page is the effective date. Continued use
          after a change is acceptance of the new terms, except where
          mandatory law requires a different method.
        </p>
        <p>
          The operator may block access if required by law or if use would
          impose a serious security or legal risk.
        </p>
      </Article>

      <Article id="law" title="21. Law and disputes">
        <p>
          These terms are governed by Romanian law, excluding conflict-of-law
          rules that would point to another system, except that you keep any
          mandatory protections of the country of your habitual residence if
          you are a consumer.
        </p>
        <p>
          Courts at the operator’s establishment in {OPERATOR.city},{" "}
          {OPERATOR.countryEn}, have jurisdiction, without prejudice to a
          consumer’s right to sue or be sued in the courts required by
          Regulation (EU) No 1215/2012 or other mandatory venue rules.
        </p>
      </Article>

      <Article id="general" title="22. General">
        <p>
          If a clause is invalid, the rest remains in force. Failure to
          enforce a clause is not a waiver. You may not assign these terms
          without consent. The operator may assign them to a successor of
          the service. These terms are the entire agreement for use of the
          service and supersede prior statements about that use, except for
          fraud.
        </p>
        <p>Effective date of this version: {LEGAL_EFFECTIVE_DATE_EN}.</p>
      </Article>

      <Article id="contact" title="23. Contact">
        <p>
          {OPERATOR.name}. Email:{" "}
          <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a>. Phone:{" "}
          <a href={`tel:${OPERATOR.phoneTel}`}>{OPERATOR.phoneDisplay}</a>.
          Contact page:{" "}
          <ExtLink href={OPERATOR.contactPage}>
            {OPERATOR.contactPage}
          </ExtLink>
          .
        </p>
      </Article>
    </>
  );
}
