import { Article, InLink } from "@/components/legal/LegalShell";
import {
  LEGAL_EFFECTIVE_DATE_EN,
  OPERATOR,
  SERVICE,
  type LegalTocItem,
} from "@/lib/legal";

export const toc = [
  { id: "purpose", label: "Purpose" },
  { id: "permitted", label: "Permitted use" },
  { id: "purposes-banned", label: "Prohibited purposes" },
  { id: "content-banned", label: "Prohibited content" },
  { id: "technical", label: "Technical abuse" },
  { id: "others-data", label: "Other people’s data" },
  { id: "no-monitoring", label: "No payload monitoring" },
  { id: "enforcement", label: "Enforcement" },
  { id: "reporting", label: "Reporting" },
  { id: "relation", label: "Relation to the terms" },
] as const satisfies readonly LegalTocItem[];

export function AcceptableUseEn() {
  return (
    <>
      <p>
        This acceptable use policy (the “policy”) is part of the{" "}
        <InLink href="/terms">terms of use</InLink> for {SERVICE.name}. It
        states what you may and may not encode or do with the service.
      </p>

      <Article id="purpose" title="1. Purpose">
        <p>
          The service exists so you can format and export static QR codes for
          lawful URL, text, email, phone, SMS, Wi-Fi, and vCard 4.0 payloads,
          with optional local styling and a local logo.
        </p>
      </Article>

      <Article id="permitted" title="2. Permitted use">
        <p>You may use the service to:</p>
        <ul>
          <li>
            create codes for content you are allowed to publish or share;
          </li>
          <li>
            encode your own contact details, or another person’s details with
            a lawful basis;
          </li>
          <li>
            encode a Wi-Fi network you are authorised to disclose, with the
            understanding that anyone who scans the code may obtain the
            password;
          </li>
          <li>
            export PNG or restricted SVG for print or screen use you control.
          </li>
        </ul>
      </Article>

      <Article id="purposes-banned" title="3. Prohibited purposes">
        <p>You must not use the service to create or distribute codes that:</p>
        <ul>
          <li>
            facilitate fraud, phishing, identity theft, or payment scams;
          </li>
          <li>
            install or deliver malware, spyware, or other harmful software;
          </li>
          <li>
            attempt unauthorized access to a system, account, network, or
            credential;
          </li>
          <li>
            circumvent access controls, age gates, or licensing systems;
          </li>
          <li>
            stalk, threaten, or coerce a person, or reveal another person’s
            location or contact details to cause harm;
          </li>
          <li>
            traffic in child sexual abuse material or any sexual content
            involving a minor;
          </li>
          <li>
            organise or instruct a criminal offence, or evade lawful
            sanctions;
          </li>
          <li>
            send unsolicited communications in breach of applicable marketing
            or spam law, using encoded mailto, sms, or URL destinations.
          </li>
        </ul>
      </Article>

      <Article id="content-banned" title="4. Prohibited content">
        <p>You must not encode or overlay:</p>
        <ul>
          <li>
            content you do not have the right to use, including trade marks
            and copyright works used as logos without permission;
          </li>
          <li>
            unlawful extremist or terrorist content as defined by applicable
            law;
          </li>
          <li>
            personal data of another person where you have no lawful basis
            and no right to disclose it through a scannable code;
          </li>
          <li>
            payloads designed solely to crash or exploit a reader
            application, including intentionally malformed URI schemes beyond
            ordinary validation failures.
          </li>
        </ul>
      </Article>

      <Article id="technical" title="5. Technical abuse">
        <p>You must not:</p>
        <ul>
          <li>
            attack, overload, or probe the origin beyond ordinary use of the
            public pages;
          </li>
          <li>
            attempt to bypass the content-security policy, upload path, or
            local-only boundary;
          </li>
          <li>
            present a copy of the site as an official service of the
            operator;
          </li>
          <li>
            use automated extraction that impairs availability for other
            people.
          </li>
        </ul>
      </Article>

      <Article id="others-data" title="6. Other people’s data">
        <p>
          A vCard, phone, SMS, email, or Wi-Fi code can expose another
          person’s data or a shared secret to anyone who can see or scan the
          code. You must not encode such data unless you may lawfully
          disclose it. The operator will not see the payload, and cannot
          recall a printed code on your behalf.
        </p>
      </Article>

      <Article id="no-monitoring" title="7. No payload monitoring">
        <p>
          Generation is browser-local. The operator does not receive payloads
          and does not operate a human or automated review of what you type.
          Absence of monitoring is not permission to break the law. You
          remain responsible for encoded content.
        </p>
      </Article>

      <Article id="enforcement" title="8. Enforcement">
        <p>
          If the operator becomes aware of unlawful use — for example through
          a report, a court order, or a public complaint — the operator may
          restrict access to the origin, publish a notice, and cooperate with
          competent authorities. Because payloads are not stored, the
          operator may be unable to delete a code that already exists on
          paper, a phone, or a third-party site.
        </p>
      </Article>

      <Article id="reporting" title="9. Reporting">
        <p>
          To report a code that appears to violate this policy, email{" "}
          <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a> with the
          subject “QR Generator abuse report”, a description of the harm, and
          any URL or file you are allowed to share. Do not send illegal
          images.
        </p>
      </Article>

      <Article id="relation" title="10. Relation to the terms">
        <p>
          A breach of this policy is a breach of the terms. The operator may
          update this policy when the law or the service changes. Effective
          date of this version: {LEGAL_EFFECTIVE_DATE_EN}.
        </p>
        <p>
          Related: <InLink href="/terms">terms</InLink>,{" "}
          <InLink href="/privacy">privacy</InLink>,{" "}
          <InLink href="/legal">legal notice</InLink>.
        </p>
      </Article>
    </>
  );
}
