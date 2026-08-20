import { Article, ExtLink, InLink } from "@/components/legal/LegalShell";
import {
  LEGAL_EFFECTIVE_DATE_RO,
  OPERATOR,
  SERVICE,
  type LegalTocItem,
} from "@/lib/legal";

export const toc = [
  { id: "commitment", label: "Angajament" },
  { id: "scope", label: "Domeniu" },
  { id: "measures", label: "Măsuri existente" },
  { id: "conformance", label: "Conformitate și testare" },
  { id: "limitations", label: "Limitări cunoscute" },
  { id: "eaa", label: "Actul european de accesibilitate" },
  { id: "feedback", label: "Feedback" },
  { id: "contact", label: "Contact" },
] as const satisfies readonly LegalTocItem[];

export function AccessibilityRo() {
  return (
    <>
      <p>
        Această declarație de accesibilitate descrie {SERVICE.name} de la{" "}
        <ExtLink href={SERVICE.url}>{SERVICE.url}</ExtLink>. Raportează
        măsurile care există în produs și testele care au fost rulate. Nu
        pretinde că fiecare stare a fiecărui browser este pe deplin
        conformă.
      </p>

      <Article id="commitment" title="1. Angajament">
        <p>
          Operatorul urmărește ca generatorul să poată fi folosit cu
          tastatura, cu cititoare de ecran și cu mișcare redusă și ca
          documentele legale să rămână lizibile. Accesibilitatea este
          tratată ca o cerință de calitate, nu ca text decorativ.
        </p>
      </Article>

      <Article id="scope" title="2. Domeniu">
        <p>Declarația acoperă originea publică, inclusiv:</p>
        <ul>
          <li>generatorul de pe pagina principală;</li>
          <li>
            confidențialitatea, termenii, cookie-urile, informațiile legale,
            utilizarea acceptabilă, licențele și această declarație, în
            engleză și în română;
          </li>
          <li>antetul și subsolul comune.</li>
        </ul>
        <p>
          Nu acoperă {OPERATOR.portfolio}, fișierele PNG/SVG exportate
          așa cum sunt folosite într-un cititor terț sau ieșirea la tipar.
        </p>
      </Article>

      <Article id="measures" title="3. Măsuri existente">
        <ul>
          <li>
            Control „treci la conținut” care mută focusul pe landmark-ul
            principal.
          </li>
          <li>
            Operare de la tastatură pentru tipul de payload, câmpuri,
            Customize, controale expert și Reset, cu focus vizibil.
          </li>
          <li>
            Etichete, descrieri și stare live de export pentru acțiunile de
            descărcare dezactivate și gata.
          </li>
          <li>
            Regiune de previzualizare care expune starea ocupată cât timp
            rulează o encodare mai nouă.
          </li>
          <li>
            <code className="text-text">prefers-reduced-motion</code>{" "}
            respectat în CSS.
          </li>
          <li>
            Temă întunecată cu tokeni de contrast documentați pentru
            cromatică. Culorile modulelor QR sunt controlate de utilizator;
            avertismentele de contrast sunt euristici despre cod, nu despre
            interfața din jur.
          </li>
          <li>
            Limba documentului: engleză pe paginile implicite; paginile
            legale în română setează{" "}
            <code className="text-text">lang=&quot;ro&quot;</code> pe
            landmark-ul principal.
          </li>
        </ul>
      </Article>

      <Article id="conformance" title="4. Conformitate și testare">
        <p>
          Scanările automate axe rulează pe etichete WCAG 2.2 AA pe pagina
          principală și pe rutele legale, în Chromium și Firefox. Aceste
          scanări fac să eșueze suita de lansare la încălcări critice sau
          grave. Nu înlocuiesc un audit manual complet.
        </p>
        <p>
          Produsul vizează WCAG 2.2 Nivel AA pentru fluxul implementat al
          generatorului. Ținta este un obiectiv de proiectare susținut de
          verificări automate și de un traseu documentat de tastatură. Nu
          este o certificare terță.
        </p>
      </Article>

      <Article id="limitations" title="5. Limitări cunoscute">
        <ul>
          <li>
            Revizuirea manuală de accesibilitate rămasă, dincolo de axe și
            de traseul fericit de tastatură, nu este marcată ca finalizată
            în starea proiectului.
          </li>
          <li>
            Acoperirea end-to-end WebKit este omisă pe gazdele care nu au
            bibliotecile GTK 4 / GStreamer necesare, deci motoarele de tip
            Safari nu sunt în poarta automată pe acele gazde.
          </li>
          <li>
            Selectoarele de culoare și încărcarea fișierului de logo depind
            de controalele native ale browserului. Acestea variază după
            motor și sistem de operare.
          </li>
          <li>
            Documentele legale sunt lungi. Folosesc titluri și o listă de
            cuprins, dar rămân text dens.
          </li>
          <li>
            Un QR generat este o grafică. Utilizatorii de cititor de ecran
            primesc eticheta previzualizării, nu o decodare verbală a
            payload-ului. Câmpurile formularului rămân sursa accesibilă a
            conținutului.
          </li>
        </ul>
      </Article>

      <Article id="eaa" title="6. Actul european de accesibilitate">
        <p>
          Directiva (UE) 2019/882 și Legea nr. 232/2022 stabilesc cerințe
          de accesibilitate pentru anumite produse și servicii de la 28
          iunie 2025. Microîntreprinderile care prestează servicii au o
          exceptare legală de la o parte din acele obligații.
        </p>
        <p>
          Operatorul este o persoană fizică care oferă un instrument
          gratuit la scară de microîntreprindere. Această declarație este
          publicată ca o descriere exactă a măsurilor actuale, nu ca o
          afirmație că procedura de evaluare a conformității EAA pentru un
          prestator mare de servicii a fost parcursă.
        </p>
      </Article>

      <Article id="feedback" title="7. Feedback">
        <p>
          Dacă nu poți folosi o parte a serviciului, trimite e-mail la{" "}
          <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a> cu
          subiectul „QR Generator accesibilitate”, URL-ul paginii,
          browserul și tehnologia asistivă pe care o folosești și ce te
          așteptai să se întâmple. Operatorul va răspunde într-un termen
          rezonabil și va spune ce poate fi schimbat în arhitectura
          actuală.
        </p>
      </Article>

      <Article id="contact" title="8. Contact">
        <p>
          {OPERATOR.name}, {OPERATOR.city}.{" "}
          <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a>.
          Conexe: <InLink href="/ro/legal">informații legale</InLink>,{" "}
          <InLink href="/ro/privacy">politica de confidențialitate</InLink>.
          Data de aplicare: {LEGAL_EFFECTIVE_DATE_RO}.
        </p>
      </Article>
    </>
  );
}
