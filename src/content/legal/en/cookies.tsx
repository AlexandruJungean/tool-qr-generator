import { Article, ExtLink, InLink } from "@/components/legal/LegalShell";
import {
  HOSTING,
  LEGAL_EFFECTIVE_DATE_EN,
  OPERATOR,
  SERVICE,
  type LegalTocItem,
} from "@/lib/legal";

export const toc = [
  { id: "summary", label: "Summary" },
  { id: "what", label: "What cookies are" },
  { id: "not-set", label: "What this service does not set" },
  { id: "storage", label: "Browser storage" },
  { id: "hosting", label: "Hosting and strictly necessary technology" },
  { id: "consent", label: "Consent" },
  { id: "controls", label: "Your controls" },
  { id: "others", label: "Other sites" },
  { id: "changes", label: "Changes" },
  { id: "contact", label: "Contact" },
] as const satisfies readonly LegalTocItem[];

export function CookiesEn() {
  return (
    <>
      <p>
        This cookie policy explains the use of cookies and similar
        technologies on {SERVICE.name} at{" "}
        <ExtLink href={SERVICE.url}>{SERVICE.url}</ExtLink>. It should be
        read with the <InLink href="/privacy">privacy policy</InLink>. It is
        issued with Law no. 506/2004 and the ePrivacy rules that apply in
        Romania and the EU.
      </p>

      <Article id="summary" title="1. Summary">
        <p>
          The application does not set first-party cookies. It does not use
          localStorage, sessionStorage, or IndexedDB to store payloads,
          logos, or settings. It does not use advertising, analytics, or
          social pixels. No cookie banner is shown because the service does
          not place non-essential cookies.
        </p>
        <p>
          Loading the site still uses HTTPS and may create ordinary server
          logs at {HOSTING.name}. Those logs are not cookies.
        </p>
      </Article>

      <Article id="what" title="2. What cookies are">
        <p>
          A cookie is a small file a site asks the browser to store and send
          back on later requests. Similar technologies include localStorage,
          sessionStorage, IndexedDB, pixels, and certain fingerprinting
          techniques. This policy covers those categories together.
        </p>
      </Article>

      <Article id="not-set" title="3. What this service does not set">
        <p>The published generator and legal pages do not set:</p>
        <ul>
          <li>first-party identification or session cookies;</li>
          <li>third-party marketing or analytics cookies;</li>
          <li>consent-platform cookies;</li>
          <li>
            application writes to localStorage, sessionStorage, or IndexedDB.
          </li>
        </ul>
        <p>
          Automated browser tests on the public tool routes expect the cookie
          jar and web storage to be empty after load. That is a product
          invariant, not a marketing slogan.
        </p>
      </Article>

      <Article id="storage" title="4. Browser storage">
        <p>
          Previews and exports may use temporary object URLs and in-memory
          buffers. Those are revoked or released when no longer needed or
          when you use Reset. They are not durable cookies.
        </p>
        <p>
          Your browser may cache same-origin documents, scripts, styles,
          fonts, and images under its own HTTP cache rules. You can clear
          that cache in the browser. The service does not use cache as a
          user-tracking store.
        </p>
      </Article>

      <Article id="hosting" title="5. Hosting and strictly necessary technology">
        <p>
          {HOSTING.name} delivers the site. A CDN or edge platform may
          process technical request data described in the privacy policy.
          If the host ever attaches a strictly necessary cookie to deliver
          TLS, absorb abuse, or route a request, that cookie would be used
          only for that technical purpose. The application itself does not
          read or write such a cookie.
        </p>
        <p>
          See <ExtLink href={HOSTING.privacy}>{HOSTING.privacy}</ExtLink> for
          the host’s own notices.
        </p>
      </Article>

      <Article id="consent" title="6. Consent">
        <p>
          Access to information stored in your terminal equipment is allowed
          without consent when it is strictly necessary to provide a service
          you requested. Delivery of this public website and local generation
          in your browser fall in that category. The service does not use
          additional cookies that would require opt-in consent.
        </p>
        <p>
          If a future version introduces non-essential cookies or similar
          tracking, this policy will be updated and a consent mechanism will
          be added before those technologies are used. That change is not
          authorised by the current product specification.
        </p>
      </Article>

      <Article id="controls" title="7. Your controls">
        <p>
          You can block or delete cookies and clear site data in your
          browser. Doing so does not stop local QR generation, because the
          generator does not depend on cookies. Blocking all site data may
          still affect how any website, including this one, is cached.
        </p>
        <p>
          The service does not respond to a Global Privacy Control signal
          with a cookie change, because it does not run a cookie-based
          advertising or sale system.
        </p>
      </Article>

      <Article id="others" title="8. Other sites">
        <p>
          If you follow a link to{" "}
          <ExtLink href={OPERATOR.portfolio}>{OPERATOR.portfolio}</ExtLink>{" "}
          or another host, that site may set cookies, including bot-protection
          cookies. Those technologies are outside this origin and outside
          this policy.
        </p>
      </Article>

      <Article id="changes" title="9. Changes">
        <p>
          This policy may change if the application, the host, or the law
          changes. The date at the top is the effective date. Effective date
          of this version: {LEGAL_EFFECTIVE_DATE_EN}.
        </p>
      </Article>

      <Article id="contact" title="10. Contact">
        <p>
          {OPERATOR.name}.{" "}
          <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a>. See the{" "}
          <InLink href="/privacy">privacy policy</InLink> for rights and
          complaints.
        </p>
      </Article>
    </>
  );
}
