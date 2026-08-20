import { Article, ExtLink, InLink } from "@/components/legal/LegalShell";
import {
  HOSTING,
  LEGAL_EFFECTIVE_DATE_RO,
  OPERATOR,
  SERVICE,
  type LegalTocItem,
} from "@/lib/legal";

export const toc = [
  { id: "summary", label: "Rezumat" },
  { id: "what", label: "Ce sunt cookie-urile" },
  { id: "not-set", label: "Ce nu setează acest serviciu" },
  { id: "storage", label: "Stocare în browser" },
  { id: "hosting", label: "Găzduire și tehnologie strict necesară" },
  { id: "consent", label: "Consimțământ" },
  { id: "controls", label: "Controalele tale" },
  { id: "others", label: "Alte site-uri" },
  { id: "changes", label: "Modificări" },
  { id: "contact", label: "Contact" },
] as const satisfies readonly LegalTocItem[];

export function CookiesRo() {
  return (
    <>
      <p>
        Această politică de cookie-uri explică folosirea cookie-urilor și a
        tehnologiilor similare pe {SERVICE.name} la{" "}
        <ExtLink href={SERVICE.url}>{SERVICE.url}</ExtLink>. Se citește
        împreună cu{" "}
        <InLink href="/ro/privacy">politica de confidențialitate</InLink>.
        Este emisă având în vedere Legea nr. 506/2004 și regulile ePrivacy
        aplicabile în România și în UE.
      </p>

      <Article id="summary" title="1. Rezumat">
        <p>
          Aplicația nu setează cookie-uri first-party. Nu folosește
          localStorage, sessionStorage sau IndexedDB pentru a stoca
          payload-uri, logo-uri sau setări. Nu folosește publicitate,
          analiză de trafic sau pixeli sociali. Nu este afișat un banner de
          cookie-uri deoarece serviciul nu plasează cookie-uri neesențiale.
        </p>
        <p>
          Încărcarea site-ului folosește totuși HTTPS și poate crea jurnale
          obișnuite de server la {HOSTING.name}. Acele jurnale nu sunt
          cookie-uri.
        </p>
      </Article>

      <Article id="what" title="2. Ce sunt cookie-urile">
        <p>
          Un cookie este un fișier mic pe care un site cere browserului să
          îl stocheze și să îl trimită înapoi la cereri ulterioare.
          Tehnologii similare includ localStorage, sessionStorage, IndexedDB,
          pixeli și anumite tehnici de amprentare. Această politică
          acoperă aceste categorii împreună.
        </p>
      </Article>

      <Article id="not-set" title="3. Ce nu setează acest serviciu">
        <p>Generatorul publicat și paginile legale nu setează:</p>
        <ul>
          <li>cookie-uri first-party de identificare sau de sesiune;</li>
          <li>cookie-uri terțe de marketing sau de analiză;</li>
          <li>cookie-uri ale unei platforme de consimțământ;</li>
          <li>
            scrieri de aplicație în localStorage, sessionStorage sau
            IndexedDB.
          </li>
        </ul>
        <p>
          Testele automate de pe rutele publice ale instrumentului așteaptă
          ca jar-ul de cookie-uri și stocarea web să fie goale după
          încărcare. Acesta este un invariant de produs, nu un slogan de
          marketing.
        </p>
      </Article>

      <Article id="storage" title="4. Stocare în browser">
        <p>
          Previzualizările și exporturile pot folosi URL-uri obiect
          temporare și buffere în memorie. Acestea sunt revocate sau eliberate
          când nu mai sunt necesare sau când folosești Reset. Nu sunt
          cookie-uri durabile.
        </p>
        <p>
          Browserul poate pune în cache documente, scripturi, stiluri,
          fonturi și imagini de pe aceeași origine, după propriile reguli
          HTTP. Poți goli acel cache din browser. Serviciul nu folosește
          cache-ul ca magazin de urmărire a utilizatorului.
        </p>
      </Article>

      <Article id="hosting" title="5. Găzduire și tehnologie strict necesară">
        <p>
          {HOSTING.name} livrează site-ul. O platformă CDN sau edge poate
          prelucra date tehnice de cerere descrise în politica de
          confidențialitate. Dacă gazda atașează vreodată un cookie strict
          necesar pentru a livra TLS, a absorbi abuzul sau a ruta o cerere,
          acel cookie ar fi folosit doar în acel scop tehnic. Aplicația
          însăși nu citește și nu scrie un astfel de cookie.
        </p>
        <p>
          Vezi <ExtLink href={HOSTING.privacy}>{HOSTING.privacy}</ExtLink>{" "}
          pentru informările gazdei.
        </p>
      </Article>

      <Article id="consent" title="6. Consimțământ">
        <p>
          Accesul la informațiile stocate în echipamentul terminal este
          permis fără consimțământ când este strict necesar pentru a
          furniza un serviciu cerut de tine. Livrarea acestui site public și
          generarea locală în browser se încadrează în acea categorie.
          Serviciul nu folosește cookie-uri suplimentare care ar necesita
          consimțământ opt-in.
        </p>
        <p>
          Dacă o versiune viitoare introduce cookie-uri neesențiale sau
          urmărire similară, această politică va fi actualizată și un
          mecanism de consimțământ va fi adăugat înainte de folosirea acelor
          tehnologii. Acea schimbare nu este autorizată de specificația
          actuală a produsului.
        </p>
      </Article>

      <Article id="controls" title="7. Controalele tale">
        <p>
          Poți bloca sau șterge cookie-urile și goli datele site-ului din
          browser. Asta nu oprește generarea locală de QR, deoarece
          generatorul nu depinde de cookie-uri. Blocarea tuturor datelor de
          site poate totuși afecta modul în care orice site, inclusiv
          acesta, este pus în cache.
        </p>
        <p>
          Serviciul nu răspunde unui semnal Global Privacy Control printr-o
          schimbare de cookie, deoarece nu rulează un sistem de publicitate
          sau de vânzare bazat pe cookie-uri.
        </p>
      </Article>

      <Article id="others" title="8. Alte site-uri">
        <p>
          Dacă urmezi un link către{" "}
          <ExtLink href={OPERATOR.portfolio}>{OPERATOR.portfolio}</ExtLink>{" "}
          sau o altă gazdă, acel site poate seta cookie-uri, inclusiv
          cookie-uri anti-bot. Acele tehnologii sunt în afara acestei origini
          și în afara acestei politici.
        </p>
      </Article>

      <Article id="changes" title="9. Modificări">
        <p>
          Această politică se poate schimba dacă se schimbă aplicația, gazda
          sau legea. Data din partea de sus este data de aplicare. Data de
          aplicare a acestei versiuni: {LEGAL_EFFECTIVE_DATE_RO}.
        </p>
      </Article>

      <Article id="contact" title="10. Contact">
        <p>
          {OPERATOR.name}.{" "}
          <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a>. Vezi{" "}
          <InLink href="/ro/privacy">politica de confidențialitate</InLink>{" "}
          pentru drepturi și plângeri.
        </p>
      </Article>
    </>
  );
}
