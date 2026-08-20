import { Article, ExtLink, InLink } from "@/components/legal/LegalShell";
import {
  AUTHORITY,
  HOSTING,
  LEGAL_DOCUMENT_IDS,
  LEGAL_EFFECTIVE_DATE_RO,
  LEGAL_NAV_LABELS,
  LEGAL_TITLES,
  OPERATOR,
  SERVICE,
  legalPath,
  type LegalTocItem,
} from "@/lib/legal";

export const toc = [
  { id: "provider", label: "Prestatorul" },
  { id: "service", label: "Serviciul" },
  { id: "contact", label: "Contact" },
  { id: "register", label: "Registru și TVA" },
  { id: "hosting", label: "Găzduire" },
  { id: "documents", label: "Documente legale" },
  { id: "ip", label: "Proprietate intelectuală" },
  { id: "liability", label: "Răspundere" },
  { id: "authorities", label: "Autorități" },
  { id: "law", label: "Legea aplicabilă" },
] as const satisfies readonly LegalTocItem[];

export function NoticeRo() {
  return (
    <>
      <p>
        Aceste informații legale identifică prestatorul {SERVICE.name} în
        temeiul articolului 5 din Legea nr. 365/2002 privind comerțul
        electronic și al articolului 5 din Directiva 2000/31/CE. Ele
        enumeră și documentele legale publice ale serviciului.
      </p>

      <Article id="provider" title="1. Prestatorul">
        <p>
          Nume: {OPERATOR.name}
          <br />
          Formă juridică: persoană fizică
          <br />
          Locul de stabilire: {OPERATOR.city}, {OPERATOR.countryRo}
        </p>
        <p>
          O adresă poștală completă (stradă și număr) este disponibilă
          autorităților competente și oricărei persoane care face o cerere
          legitimă la e-mailul de contact. Nu este publicată aici pentru a
          nu inventa o stradă care nu apare pe pagina publică de contact.
        </p>
      </Article>

      <Article id="service" title="2. Serviciul">
        <p>
          Denumirea comercială a site-ului: {SERVICE.name}
          <br />
          URL: <ExtLink href={SERVICE.url}>{SERVICE.url}</ExtLink>
          <br />
          Natură: serviciu gratuit al societății informaționale — generator
          static de QR, local în browser, fără cont și fără plată pe
          această origine.
        </p>
        <p>
          Serviciul face parte din suita Jungean Tools asociată cu{" "}
          <ExtLink href={OPERATOR.portfolio}>{OPERATOR.portfolio}</ExtLink>.
          Site-ul de portofoliu este un site separat.
        </p>
      </Article>

      <Article id="contact" title="3. Contact">
        <ul>
          <li>
            E-mail:{" "}
            <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a>
          </li>
          <li>
            Telefon:{" "}
            <a href={`tel:${OPERATOR.phoneTel}`}>{OPERATOR.phoneDisplay}</a>
          </li>
          <li>
            Pagină de contact:{" "}
            <ExtLink href={OPERATOR.contactPage}>
              {OPERATOR.contactPage}
            </ExtLink>
          </li>
        </ul>
        <p>
          Aceste date sunt identificarea publică folosită pentru serviciu.
          Folosește adresa de e-mail pentru notificări formale, inclusiv
          cereri de confidențialitate și de retragere privind această
          origine.
        </p>
      </Article>

      <Article id="register" title="4. Registru și TVA">
        <p>
          Pentru acest serviciu nu este publicat un număr de înregistrare în
          registrul comerțului, un identificator unic european sau un cod de
          TVA. Operatorul oferă instrumentul ca persoană fizică și nu
          încasează un preț pe această origine.
        </p>
        <p>
          Dacă o autoritate competentă sau o persoană cu un interes legal
          cere un număr de identificare fiscală, operatorul va comunica
          numărul care se aplică, dacă există, ca răspuns la o cerere
          trimisă la e-mailul de contact.
        </p>
      </Article>

      <Article id="hosting" title="5. Găzduire">
        <p>
          Gazdă: {HOSTING.name}
          <br />
          Hostname-ul proiectului publicat: {SERVICE.url}
          <br />
          Informații de confidențialitate ale gazdei:{" "}
          <ExtLink href={HOSTING.privacy}>{HOSTING.privacy}</ExtLink>
        </p>
        <p>
          DNS și TLS pentru subdomeniul qr sunt operate în aceeași zonă
          găzduită de Netlify ca{" "}
          {OPERATOR.portfolio.replace("https://", "")}.
        </p>
      </Article>

      <Article id="documents" title="6. Documente legale">
        <p>Setul legal public pe această origine este:</p>
        <ul>
          {LEGAL_DOCUMENT_IDS.map((id) => (
            <li key={id}>
              <InLink href={legalPath(id, "ro")}>
                {LEGAL_TITLES.ro[id]}
              </InLink>{" "}
              ({LEGAL_NAV_LABELS.ro[id]})
            </li>
          ))}
        </ul>
        <p>
          Versiunile în limba engleză sunt publicate la aceleași căi fără
          prefixul <InLink href="/legal">/ro</InLink>. Engleza prevalează
          dacă textele diferă, fără a limita drepturile imperative române
          sau europene.
        </p>
      </Article>

      <Article id="ip" title="7. Proprietate intelectuală">
        <p>
          Conținutul site-ului este protejat prin drepturi de autor și
          drepturi conexe, exceptând cazul în care se aplică o licență
          terță. Fonturile și componentele open-source sunt enumerate în{" "}
          <InLink href="/ro/licenses">licențe și mențiuni</InLink>. Nu poți
          copia serviciul într-un mod care sugerează că operatorul a
          publicat copia ta.
        </p>
      </Article>

      <Article id="liability" title="8. Răspundere">
        <p>
          Folosirea este guvernată de{" "}
          <InLink href="/ro/terms">termenii de utilizare</InLink>. Codurile
          generate nu sunt garantate să se scaneze în orice mediu.
          Informațiile de pe acest site descriu comportamentul implementat
          și testat și nu creează un mandat profesional.
        </p>
      </Article>

      <Article id="authorities" title="9. Autorități">
        <ul>
          <li>
            Protecția datelor: {AUTHORITY.anspdcpName},{" "}
            {AUTHORITY.anspdcpAddress}.{" "}
            <ExtLink href={AUTHORITY.anspdcpUrl}>
              {AUTHORITY.anspdcpUrl}
            </ExtLink>
          </li>
          <li>
            Protecția consumatorilor: {AUTHORITY.anpcName}.{" "}
            <ExtLink href={AUTHORITY.anpcUrl}>{AUTHORITY.anpcUrl}</ExtLink>
          </li>
          <li>
            Soluționarea online a litigiilor în UE:{" "}
            <ExtLink href={AUTHORITY.odrUrl}>{AUTHORITY.odrUrl}</ExtLink>
          </li>
        </ul>
      </Article>

      <Article id="law" title="10. Legea aplicabilă">
        <p>
          Serviciul este oferit din {OPERATOR.city}, {OPERATOR.countryRo}.
          Legea română se aplică obligației de identificare a prestatorului
          și, astfel cum este prevăzut în termeni, contractului de
          folosire, sub rezerva normelor imperative de protecție a
          consumatorilor și a datelor.
        </p>
        <p>Data de aplicare a acestei versiuni: {LEGAL_EFFECTIVE_DATE_RO}.</p>
      </Article>
    </>
  );
}
