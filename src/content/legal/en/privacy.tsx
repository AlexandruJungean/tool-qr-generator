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
  { id: "who", label: "Who is the controller" },
  { id: "scope", label: "Scope of this policy" },
  { id: "layers", label: "Two layers of processing" },
  { id: "not-received", label: "Data the operator does not receive" },
  { id: "visit-data", label: "Data created when you load the site" },
  { id: "purposes", label: "Purposes and legal bases" },
  { id: "recipients", label: "Recipients and processors" },
  { id: "transfers", label: "International transfers" },
  { id: "retention", label: "Retention" },
  { id: "cookies", label: "Cookies and browser storage" },
  { id: "contact-data", label: "If you contact the operator" },
  { id: "security", label: "Security measures" },
  { id: "automated", label: "Automated decisions" },
  { id: "children", label: "Children" },
  { id: "rights", label: "Your rights" },
  { id: "exercise", label: "How to exercise your rights" },
  { id: "complaints", label: "Complaints" },
  { id: "third-parties", label: "Other websites" },
  { id: "other-laws", label: "Users outside the EU" },
  { id: "changes", label: "Changes" },
  { id: "contact", label: "Contact" },
] as const satisfies readonly LegalTocItem[];

export function PrivacyEn() {
  return (
    <>
      <p>
        This privacy policy explains how {OPERATOR.name} (“the operator”, “I”,
        “me”) processes personal data in connection with {SERVICE.name} at{" "}
        <ExtLink href={SERVICE.url}>{SERVICE.url}</ExtLink> (the “service”).
        It is issued under Articles 13 and 14 of Regulation (EU) 2016/679
        (GDPR), Law no. 190/2018, and Law no. 506/2004.
      </p>
      <p>
        The service is built so QR payloads, optional logos, previews, and
        exports stay in your browser memory and are not uploaded to an
        application server. Visiting any public page still creates ordinary
        technical connection data at the hosting layer. This policy describes
        both facts. It does not claim that loading a website processes no
        personal data.
      </p>

      <Article id="who" title="1. Who is the controller">
        <p>
          The controller is {OPERATOR.name}, a natural person established in{" "}
          {OPERATOR.city}, {OPERATOR.countryEn}.
        </p>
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
            Public contact page:{" "}
            <ExtLink href={OPERATOR.contactPage}>
              {OPERATOR.contactPage}
            </ExtLink>
          </li>
          <li>
            Portfolio:{" "}
            <ExtLink href={OPERATOR.portfolio}>{OPERATOR.portfolio}</ExtLink>
          </li>
        </ul>
        <p>
          A complete postal street address is not published on this site. It
          will be provided without delay to a supervisory authority, a court,
          or a data subject who sends a legitimate request to the contact
          email.
        </p>
        <p>
          No data protection officer is appointed. The operator’s core activity
          is not large-scale regular and systematic monitoring of individuals
          and is not large-scale processing of special-category data.
        </p>
      </Article>

      <Article id="scope" title="2. Scope of this policy">
        <p>This policy applies to:</p>
        <ul>
          <li>
            the public pages of the service, including the generator and the
            legal documents;
          </li>
          <li>
            technical data created when your browser requests those pages or
            their same-origin bundled assets;
          </li>
          <li>
            personal data you send if you contact the operator about the
            service.
          </li>
        </ul>
        <p>This policy does not apply to:</p>
        <ul>
          <li>
            websites you encode in a QR code, or any destination a third party
            reaches by scanning a code you created;
          </li>
          <li>
            the{" "}
            <ExtLink href={OPERATOR.portfolio}>alexjungean.com</ExtLink>{" "}
            portfolio, contact form, or any other site linked from the
            footer, which have their own processing;
          </li>
          <li>
            your device, browser extensions, operating system, printer, or
            camera apps, which the operator does not control.
          </li>
        </ul>
      </Article>

      <Article id="layers" title="3. Two layers of processing">
        <p>
          <strong className="text-text">Application layer.</strong> After the
          page and its same-origin scripts, styles, fonts, and images load,
          QR generation, logo checks, preview, and PNG/SVG export run in your
          browser. Tool routes do not include analytics, telemetry, an
          error-reporting SDK, third-party scripts, remote fonts, uploads,
          accounts, or a runtime application API. Payloads and logo bytes are
          not written to cookies, localStorage, sessionStorage, or IndexedDB
          by the service.
        </p>
        <p>
          <strong className="text-text">Hosting layer.</strong> The static
          site is served over HTTPS by {HOSTING.name} from the project
          published at {SERVICE.url}. A request for a document or a bundled
          asset is an ordinary HTTPS request. The host necessarily processes
          technical data needed to deliver the file, keep TLS working, and
          operate a public website.
        </p>
        <p>
          Those layers must not be confused. “Browser-local generation” means
          the operator does not receive the text, URLs, Wi-Fi credentials,
          vCards, phone numbers, or logo files you type or attach. It does
          not mean that the host logs no IP address when the page is fetched.
        </p>
      </Article>

      <Article id="not-received" title="4. Data the operator does not receive">
        <p>The operator does not receive, store, or have access to:</p>
        <ul>
          <li>
            URL, text, email, phone, SMS, Wi-Fi, or vCard fields you enter;
          </li>
          <li>optional JPEG, PNG, or WebP logo files;</li>
          <li>preview images or PNG/SVG exports;</li>
          <li>
            derived encoder metadata, warning results, or object URLs created
            in the page.
          </li>
        </ul>
        <p>
          Those materials exist in ephemeral browser memory on your device.
          Closing the tab, using Reset, or leaving the page discards them from
          the application’s working state. The operator cannot fulfil an
          access or erasure request for content that was never transmitted.
        </p>
        <p>
          If you later send a generated file, a screenshot, or a payload to
          another person, that disclosure is your act, not processing by this
          service.
        </p>
      </Article>

      <Article id="visit-data" title="5. Data created when you load the site">
        <p>
          When your browser requests {SERVICE.url} or a same-origin asset,
          the hosting infrastructure may process typical HTTP(S) technical
          data, such as:
        </p>
        <ul>
          <li>IP address and approximate network location derived from it;</li>
          <li>date and time of the request;</li>
          <li>requested path and query string of the page or asset;</li>
          <li>user-agent and other standard request headers;</li>
          <li>
            referrer, if your browser sends one (this service emits{" "}
            <code className="text-text">Referrer-Policy: no-referrer</code>{" "}
            and does not add tracking parameters);
          </li>
          <li>TLS and delivery metadata used to serve HTTPS.</li>
        </ul>
        <p>
          The generator does not put payload or logo data into the address
          bar, request headers, or request bodies of subsequent asset loads.
          A query marker used only in automated tests is not used as a
          product analytics identifier.
        </p>
        <p>
          The operator does not run a first-party analytics product, advertising
          pixel, session replay, or A/B testing tool on the service.
        </p>
      </Article>

      <Article id="purposes" title="6. Purposes and legal bases">
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Processing</th>
                <th>Purpose</th>
                <th>Legal basis (GDPR Art. 6)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Hosting and delivery of public pages and bundled assets</td>
                <td>
                  Make the service available over HTTPS and return the
                  requested file
                </td>
                <td>
                  Art. 6(1)(f) legitimate interests in offering a public
                  information-society service; where you use the generator,
                  also Art. 6(1)(b) as steps needed to provide that service
                </td>
              </tr>
              <tr>
                <td>Security, abuse, and availability logs at the host</td>
                <td>
                  Detect attacks, overload, and misuse of the public origin
                </td>
                <td>
                  Art. 6(1)(f) legitimate interests in securing a public
                  website; Art. 6(1)(c) where a legal obligation requires
                  retention
                </td>
              </tr>
              <tr>
                <td>Correspondence you send to the contact email or phone</td>
                <td>
                  Answer questions, handle rights requests, and keep a record
                  of the exchange
                </td>
                <td>
                  Art. 6(1)(f) legitimate interests in communication; Art.
                  6(1)(c) for data-subject requests and legal claims; Art.
                  6(1)(b) if the message concerns a contract
                </td>
              </tr>
              <tr>
                <td>Publication of this policy and related legal pages</td>
                <td>Meet transparency duties</td>
                <td>Art. 6(1)(c) legal obligation</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Legitimate interests are limited to delivering, securing, and
          documenting a free public tool. They do not include advertising,
          profiling, or sale of data. You may object under Article 21 GDPR.
          If the processing is necessary to deliver the site itself, an
          objection may mean the service cannot be provided to you.
        </p>
        <p>
          The operator does not process special-category data as part of the
          service. If you choose to encode health, biometric, or other
          sensitive information in a QR code, that content remains on your
          device and is your responsibility.
        </p>
      </Article>

      <Article id="recipients" title="7. Recipients and processors">
        <p>
          The hosting processor is {HOSTING.name}, which serves the published
          site. See{" "}
          <ExtLink href={HOSTING.privacy}>{HOSTING.privacy}</ExtLink> and{" "}
          <ExtLink href={HOSTING.gdpr}>{HOSTING.gdpr}</ExtLink>.
        </p>
        <p>
          Email sent to {OPERATOR.email} is carried by Google LLC as the
          inbox provider. Phone calls use the public telephone network.
        </p>
        <p>
          Data may also be disclosed to professional advisers, a court, or a
          competent authority when the operator is legally required or
          entitled to do so, or to defend a legal claim.
        </p>
        <p>
          The operator does not sell personal data and does not share it with
          advertisers or data brokers.
        </p>
      </Article>

      <Article id="transfers" title="8. International transfers">
        <p>
          {HOSTING.name} is established in the United States and may process
          hosting data outside the European Economic Area. Google LLC may
          process email outside the EEA.
        </p>
        <p>
          Where a transfer occurs, it relies on an adequacy decision where
          one applies (including the EU–US Data Privacy Framework for a
          certified organisation) or on standard contractual clauses and
          supplementary measures described by the recipient. You may ask the
          operator for further information about the relevant safeguards.
        </p>
      </Article>

      <Article id="retention" title="9. Retention">
        <ul>
          <li>
            Application-layer payloads, logos, previews, and exports are not
            retained by the operator.
          </li>
          <li>
            Hosting logs are retained only for the period kept by{" "}
            {HOSTING.name} in the ordinary operation of the site. The
            operator does not run a separate log warehouse for this service.
          </li>
          <li>
            Correspondence is kept for as long as needed to finish the
            request and for the limitation period of related legal claims,
            then deleted or archived with reduced access.
          </li>
        </ul>
      </Article>

      <Article id="cookies" title="10. Cookies and browser storage">
        <p>
          The application does not set first-party cookies and does not use
          localStorage, sessionStorage, or IndexedDB to persist your
          payloads or settings. Automated tests on the public tool routes
          expect an empty cookie jar and empty web storage after load.
        </p>
        <p>
          No consent banner is shown because the service does not use
          non-essential cookies or similar tracking technologies. Details are
          in the <InLink href="/cookies">cookie policy</InLink>.
        </p>
        <p>
          Your browser may keep an HTTP cache of same-origin assets. That
          cache is controlled by the browser, not by an application store
          written by this service.
        </p>
      </Article>

      <Article id="contact-data" title="11. If you contact the operator">
        <p>
          If you email, call, or write through the public contact page, the
          operator processes the identity and contact details you provide,
          the content of the message, and technical metadata of the
          communication. Do not send passwords, full payment card numbers, or
          unnecessary special-category data.
        </p>
        <p>
          The portfolio contact form on alexjungean.com is a different
          website. It may use its own processors, including bot-protection
          tools. Use the email address in this policy if you want the request
          to be handled as a QR Generator privacy request.
        </p>
      </Article>

      <Article id="security" title="12. Security measures">
        <p>
          The following measures are implemented in the published service.
          They reduce specific risks. They are not a certification and they
          do not make the service safe on a compromised device.
        </p>
        <ul>
          <li>HTTPS with HSTS on the published origin.</li>
          <li>
            Content-Security-Policy that limits scripts, fonts, and
            connections to the same origin, with{" "}
            <code className="text-text">connect-src &apos;none&apos;</code>{" "}
            after document navigation.
          </li>
          <li>
            Referrer-Policy <code className="text-text">no-referrer</code>,
            frame denial, and a permissions policy that disables camera,
            microphone, geolocation, and payment APIs.
          </li>
          <li>
            Local logo checks: magic-byte validation, size bounds, decode and
            re-encode in the browser, rejection of AVIF, SVG, and mismatched
            types.
          </li>
          <li>
            SVG export limited to generated QR geometry and embedded
            re-encoded raster data, without scripts or external references.
          </li>
        </ul>
        <p>
          The operator cannot protect you from a malicious extension, a
          shared computer, or a code you choose to print or forward.
        </p>
      </Article>

      <Article id="automated" title="13. Automated decisions">
        <p>
          The service does not make automated decisions that produce legal or
          similarly significant effects about you. Contrast and logo-coverage
          messages are on-device heuristics about the current preview. They
          are not a credit, identity, or eligibility decision.
        </p>
      </Article>

      <Article id="children" title="14. Children">
        <p>
          The service is a general-purpose tool. It is not directed at
          children under 16, which is the age of digital consent in Romania
          under Article 8 GDPR. The operator does not knowingly collect
          contact data from a child. If you believe a child has sent personal
          data by email, contact the operator so it can be deleted.
        </p>
      </Article>

      <Article id="rights" title="15. Your rights">
        <p>Where GDPR applies, you may request:</p>
        <ul>
          <li>access to personal data the operator holds about you;</li>
          <li>rectification of inaccurate data;</li>
          <li>erasure, where a ground in Article 17 applies;</li>
          <li>restriction of processing;</li>
          <li>objection to processing based on legitimate interests;</li>
          <li>
            portability of data you have provided, where the basis is
            contract or consent and processing is automated;
          </li>
          <li>withdrawal of consent, if consent was the basis used.</li>
        </ul>
        <p>
          These rights apply to data the operator actually holds, such as an
          email you sent. They cannot be used to retrieve a QR payload that
          never left your browser.
        </p>
      </Article>

      <Article id="exercise" title="16. How to exercise your rights">
        <p>
          Email <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a>{" "}
          with the subject line “QR Generator privacy request”. Describe the
          request and enough information to identify the relevant
          correspondence. The operator may ask for additional information to
          confirm it is you.
        </p>
        <p>
          A response will be sent without undue delay and in any event within
          one month, extendable by two further months for complex or numerous
          requests, with notice of the extension.
        </p>
      </Article>

      <Article id="complaints" title="17. Complaints">
        <p>
          You may lodge a complaint with {AUTHORITY.anspdcpName},{" "}
          {AUTHORITY.anspdcpAddress}. Website:{" "}
          <ExtLink href={AUTHORITY.anspdcpUrl}>
            {AUTHORITY.anspdcpUrl}
          </ExtLink>
          . If you live in another EEA country, you may also complain to your
          local supervisory authority. ANSPDCP is the lead authority for this
          operator.
        </p>
      </Article>

      <Article id="third-parties" title="18. Other websites">
        <p>
          Links to {OPERATOR.portfolio}, {HOSTING.name}, authorities, and
          licence texts leave this origin. Those sites set their own cookies
          and policies. The required footer attribution opens{" "}
          {OPERATOR.portfolio} in a new tab. That site is not the QR
          Generator application and is not covered by the local-processing
          boundary described here.
        </p>
      </Article>

      <Article id="other-laws" title="19. Users outside the EU">
        <p>
          The operator is established in Romania and designs this notice for
          GDPR. If you use the service from the United Kingdom, the UK GDPR
          and the Information Commissioner’s Office may also be relevant. If
          you are in a US state with a consumer privacy law, the operator
          does not sell or “share” personal information for cross-context
          behavioural advertising, and does not use the service to profile
          you. Hosting logs are technical data held by the host for delivery
          and security.
        </p>
      </Article>

      <Article id="changes" title="20. Changes">
        <p>
          This policy may change when the service, the host, or the law
          changes. The date at the top of this page is the effective date.
          The current text on {SERVICE.url} is the only operative version.
          Material changes will remain readable on this page.
        </p>
        <p>Effective date of this version: {LEGAL_EFFECTIVE_DATE_EN}.</p>
      </Article>

      <Article id="contact" title="21. Contact">
        <p>
          Controller: {OPERATOR.name}, {OPERATOR.city}, {OPERATOR.countryEn}.
          Email: <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a>.
          Phone:{" "}
          <a href={`tel:${OPERATOR.phoneTel}`}>{OPERATOR.phoneDisplay}</a>.
        </p>
        <p>
          Related documents:{" "}
          <InLink href="/terms">terms of use</InLink>,{" "}
          <InLink href="/cookies">cookie policy</InLink>,{" "}
          <InLink href="/legal">legal notice</InLink>,{" "}
          <InLink href="/acceptable-use">acceptable use</InLink>.
        </p>
      </Article>
    </>
  );
}
