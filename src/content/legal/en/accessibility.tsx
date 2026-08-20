import { Article, ExtLink, InLink } from "@/components/legal/LegalShell";
import {
  LEGAL_EFFECTIVE_DATE_EN,
  OPERATOR,
  SERVICE,
  type LegalTocItem,
} from "@/lib/legal";

export const toc = [
  { id: "commitment", label: "Commitment" },
  { id: "scope", label: "Scope" },
  { id: "measures", label: "Measures in place" },
  { id: "conformance", label: "Conformance and testing" },
  { id: "limitations", label: "Known limitations" },
  { id: "eaa", label: "European Accessibility Act" },
  { id: "feedback", label: "Feedback" },
  { id: "contact", label: "Contact" },
] as const satisfies readonly LegalTocItem[];

export function AccessibilityEn() {
  return (
    <>
      <p>
        This accessibility statement describes {SERVICE.name} at{" "}
        <ExtLink href={SERVICE.url}>{SERVICE.url}</ExtLink>. It reports
        measures that exist in the product and tests that have been run. It
        does not claim that every state of every browser is fully conformant.
      </p>

      <Article id="commitment" title="1. Commitment">
        <p>
          The operator aims to make the generator usable with keyboard,
          screen readers, and reduced motion, and to keep legal documents
          readable. Accessibility work is treated as a quality requirement,
          not as decorative copy.
        </p>
      </Article>

      <Article id="scope" title="2. Scope">
        <p>This statement covers the public origin, including:</p>
        <ul>
          <li>the generator on the home page;</li>
          <li>privacy, terms, cookies, legal notice, acceptable use, licences, and this statement, in English and Romanian;</li>
          <li>the shared header and footer.</li>
        </ul>
        <p>
          It does not cover {OPERATOR.portfolio}, exported PNG/SVG files as
          used in a third-party reader, or print output.
        </p>
      </Article>

      <Article id="measures" title="3. Measures in place">
        <ul>
          <li>
            Skip-to-content control that moves focus to the main landmark.
          </li>
          <li>
            Keyboard operation for payload type, fields, Customize, expert
            controls, and Reset, with visible focus.
          </li>
          <li>
            Labels, descriptions, and live export status for disabled and
            ready download actions.
          </li>
          <li>
            Preview region that exposes busy state while a newer encode is
            running.
          </li>
          <li>
            <code className="text-text">prefers-reduced-motion</code>{" "}
            honoured in CSS.
          </li>
          <li>
            Dark theme with documented contrast tokens for the chrome. QR
            module colours are user-controlled; contrast warnings are
            heuristics about the code, not about the surrounding UI.
          </li>
          <li>
            Document language: English on default pages; Romanian legal pages
            set <code className="text-text">lang=&quot;ro&quot;</code> on
            the main landmark.
          </li>
        </ul>
      </Article>

      <Article id="conformance" title="4. Conformance and testing">
        <p>
          Automated axe scans are run against WCAG 2.2 AA tags on the home
          page and legal routes in Chromium and Firefox. Those scans fail the
          release suite on critical or serious violations. They are not a
          substitute for a complete manual audit.
        </p>
        <p>
          The product targets WCAG 2.2 Level AA for the implemented
          generator workflow. That target is a design goal supported by
          automated checks and a documented keyboard happy path. It is not a
          third-party certification.
        </p>
      </Article>

      <Article id="limitations" title="5. Known limitations">
        <ul>
          <li>
            The remaining manual accessibility review beyond axe and the
            keyboard happy path is not marked complete in the project status.
          </li>
          <li>
            WebKit end-to-end coverage is skipped on hosts that lack the
            required GTK 4 / GStreamer libraries, so Safari-class engines are
            not in the automated gate on those hosts.
          </li>
          <li>
            Colour pickers and file upload for logos depend on the browser’s
            native controls. Those controls vary by engine and operating
            system.
          </li>
          <li>
            Legal documents are long. They use headings and a contents list,
            but they are still dense text.
          </li>
          <li>
            A generated QR code is a graphic. Screen-reader users receive
            the preview label, not a verbal decoding of the payload. The
            form fields remain the accessible source of the content.
          </li>
        </ul>
      </Article>

      <Article id="eaa" title="6. European Accessibility Act">
        <p>
          Directive (EU) 2019/882 and Romanian Law no. 232/2022 set
          accessibility requirements for certain products and services from
          28 June 2025. Microenterprises that provide services have a
          statutory exemption from some of those service obligations.
        </p>
        <p>
          The operator is a natural person offering a free tool at
          micro-enterprise scale. This statement is published as an accurate
          description of current measures, not as a claim that the EAA
          conformity-assessment procedure for a large service provider has
          been run.
        </p>
      </Article>

      <Article id="feedback" title="7. Feedback">
        <p>
          If you cannot use a part of the service, email{" "}
          <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a> with the
          subject “QR Generator accessibility”, the page URL, the browser
          and assistive technology you use, and what you expected to happen.
          The operator will reply within a reasonable time and will say what
          can be changed in the current architecture.
        </p>
      </Article>

      <Article id="contact" title="8. Contact">
        <p>
          {OPERATOR.name}, {OPERATOR.city}.{" "}
          <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a>. Related:{" "}
          <InLink href="/legal">legal notice</InLink>,{" "}
          <InLink href="/privacy">privacy policy</InLink>. Effective date:{" "}
          {LEGAL_EFFECTIVE_DATE_EN}.
        </p>
      </Article>
    </>
  );
}
