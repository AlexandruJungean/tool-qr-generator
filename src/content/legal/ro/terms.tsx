import { Article, ExtLink, InLink } from "@/components/legal/LegalShell";
import {
  AUTHORITY,
  HOSTING,
  LEGAL_EFFECTIVE_DATE_RO,
  OPERATOR,
  SERVICE,
  type LegalTocItem,
} from "@/lib/legal";

export const toc = [
  { id: "agreement", label: "Acordul" },
  { id: "operator", label: "Operator și serviciu" },
  { id: "eligibility", label: "Eligibilitate" },
  { id: "no-account", label: "Fără cont și fără preț" },
  { id: "licence", label: "Licența de folosire" },
  { id: "operation", label: "Cum funcționează serviciul" },
  { id: "your-content", label: "Conținutul tău" },
  { id: "logos", label: "Logo-uri și drepturi ale terților" },
  { id: "aup", label: "Utilizare acceptabilă" },
  { id: "exports", label: "Exporturi și fișiere" },
  { id: "scan", label: "Compatibilitate de scanare" },
  { id: "ip", label: "Proprietate intelectuală" },
  { id: "feedback", label: "Feedback" },
  { id: "third-parties", label: "Găzduire și alte site-uri" },
  { id: "no-advice", label: "Fără sfat profesional" },
  { id: "disclaimer", label: "Declinări" },
  { id: "liability", label: "Răspundere" },
  { id: "indemnity", label: "Despăgubire" },
  { id: "consumers", label: "Drepturile consumatorilor" },
  { id: "changes", label: "Modificări și disponibilitate" },
  { id: "law", label: "Lege și litigii" },
  { id: "general", label: "Dispoziții generale" },
  { id: "contact", label: "Contact" },
] as const satisfies readonly LegalTocItem[];

export function TermsRo() {
  return (
    <>
      <p>
        Acești termeni de utilizare („termenii”) reglementează accesul la
        și folosirea {SERVICE.name} de la{" "}
        <ExtLink href={SERVICE.url}>{SERVICE.url}</ExtLink>. Prin
        încărcarea sau folosirea serviciului accepți acești termeni și{" "}
        <InLink href="/ro/acceptable-use">
          politica de utilizare acceptabilă
        </InLink>
        . Dacă nu ești de acord, nu folosi serviciul.
      </p>
      <p>
        <InLink href="/ro/privacy">Politica de confidențialitate</InLink>,{" "}
        <InLink href="/ro/cookies">politica de cookie-uri</InLink>,{" "}
        <InLink href="/ro/legal">informațiile legale</InLink>,{" "}
        <InLink href="/ro/licenses">licențele</InLink> și{" "}
        <InLink href="/ro/accessibility">
          declarația de accesibilitate
        </InLink>{" "}
        fac parte din setul legal public. Ele nu reduc drepturile
        imperative care nu pot fi înlăturate.
      </p>

      <Article id="agreement" title="1. Acordul">
        <p>
          Acești termeni sunt un contract între tine și {OPERATOR.name}. Se
          aplică de fiecare dată când folosești generatorul sau orice pagină
          publică de pe originea {SERVICE.url}, inclusiv oglinzile aceluiași
          deploy publicat pe un hostname Netlify care servește acest
          proiect.
        </p>
        <p>
          Dacă folosești serviciul pentru o organizație, confirmi că ai
          autoritatea de a obliga acea organizație.
        </p>
      </Article>

      <Article id="operator" title="2. Operator și serviciu">
        <p>
          Serviciul este un generator static de QR, local în browser. Poate
          codifica URL (doar http și https), text simplu, e-mail (RFC 6068
          mailto), telefon (RFC 3966 tel), SMS (RFC 5724 sms), Wi-Fi
          (dialectul documentat ZXing WIFI) și vCard 4.0.           Poți seta culori, un fundal transparent, corecție de erori, stilul
          modulelor și colțurilor (modulele rotunjite se unesc cu vecinii),
          o zonă de liniște (patru module este implicitul propus), rotunjirea
          pătratelor din colțuri și un logo central opțional JPEG, PNG sau
          WebP. Modulele de date de sub
          logo sunt omise, nu tăiate. Poți exporta PNG și un SVG
          restricționat, fără cont și fără filigran.
        </p>
        <p>
          Serviciul este un serviciu al societății informaționale, oferit
          gratuit de {OPERATOR.name}, stabilit în {OPERATOR.city},{" "}
          {OPERATOR.countryRo}. Identificarea prestatorului este în{" "}
          <InLink href="/ro/legal">informațiile legale</InLink>.
        </p>
      </Article>

      <Article id="eligibility" title="3. Eligibilitate">
        <p>
          Trebuie să ai capacitatea legală de a încheia un contract. Dacă
          ești sub vârsta consimțământului digital din țara ta, folosește
          serviciul doar cu un părinte sau tutore, conform legii locale. Nu
          folosi serviciul acolo unde legea aplicabilă îl interzice.
        </p>
      </Article>

      <Article id="no-account" title="4. Fără cont și fără preț">
        <p>
          Serviciul nu creează conturi, șabloane salvate sau ciorne pe
          server. Nu există taxă, abonament sau cumpărare în aplicație pe
          această origine. Absența unui preț nu creează o garanție și nici
          obligația de a menține serviciul online.
        </p>
      </Article>

      <Article id="licence" title="5. Licența de folosire">
        <p>
          Operatorul îți acordă o licență personală, revocabilă,
          neexclusivă, netransferabilă și fără redevențe de a folosi
          interfața publicată pentru a genera și exporta coduri QR în scopuri
          legale, conform acestor termeni și politicii de utilizare
          acceptabilă.
        </p>
        <p>
          Nu poți extrage serviciul într-un mod care degradează
          disponibilitatea, copia site-ul pentru a denatura paternitatea,
          decompila exceptând cazurile permise de legea imperativă sau
          folosi serviciul ca backend nedeclarat pentru un alt produs.
        </p>
      </Article>

      <Article id="operation" title="6. Cum funcționează serviciul">
        <p>
          Generarea rulează în browser după încărcarea asset-urilor de pe
          aceeași origine. Serializatoarele primesc câmpuri structurate și
          emit șiruri. Nu execută un URI pe care îl lipești ca markup.
          Câmpul URL cere o schemă http sau https explicită și folosește
          parserul WHATWG URL al browserului.
        </p>
        <p>
          Operatorul nu găzduiește destinațiile codurilor URL, nu operează
          un redirector și nu vede parolele Wi-Fi, numerele de telefon sau
          câmpurile vCard pe care le tastezi.
        </p>
      </Article>

      <Article id="your-content" title="7. Conținutul tău">
        <p>
          Păstrezi drepturile pe care le ai deja asupra textului, numerelor,
          URL-urilor și fișierelor pe care le furnizezi. Nu acorzi operatorului
          o licență asupra acelui conținut, deoarece operatorul nu îl
          primește.
        </p>
        <p>Ești singurul responsabil pentru:</p>
        <ul>
          <li>exactitatea și legalitatea a tot ce codifici;</li>
          <li>
            existența unui temei legal pentru a codifica date ale altor
            persoane, inclusiv contacte vCard și numere de telefon;
          </li>
          <li>
            consecințele tipăririi, afișării sau trimiterii unui cod,
            inclusiv partajarea unei parole Wi-Fi sau a unui corp mailto/sms;
          </li>
          <li>
            verificarea unui cod cu dispozitivele și procesul de tipar pe
            care le vei folosi efectiv, înainte să te bazezi pe el.
          </li>
        </ul>
      </Article>

      <Article id="logos" title="8. Logo-uri și drepturi ale terților">
        <p>
          Dacă atașezi un logo, confirmi că ai dreptul de a folosi acea
          imagine într-un QR, inclusiv drepturi de marcă și de autor.
          Serviciul acceptă doar JPEG, PNG și WebP, verifică semnătura
          fișierului, aplică limite de dimensiune și re-encodează imaginea
          în browser. Logo-urile AVIF și SVG sunt respinse. Aceste limite
          sunt praguri de securitate, nu o afirmație despre ghidul tău de
          brand.
        </p>
      </Article>

      <Article id="aup" title="9. Utilizare acceptabilă">
        <p>
          Trebuie să respecți{" "}
          <InLink href="/ro/acceptable-use">
            politica de utilizare acceptabilă
          </InLink>
          . Nu folosi serviciul pentru a crea coduri care facilitează
          frauda, phishing-ul, malware-ul, abuzul de comunicări nesolicitate,
          accesul neautorizat sau altă activitate ilegală.
        </p>
        <p>
          Deoarece generarea este locală, operatorul nu inspectează
          payload-urile în tranzit. Responsabilitatea pentru conținutul
          codificat rămâne a ta, chiar dacă operatorul nu îl vede niciodată.
        </p>
      </Article>

      <Article id="exports" title="10. Exporturi și fișiere">
        <p>
          Fișierele PNG și SVG sunt create pe dispozitivul tău. Ieșirea SVG
          conține doar geometria QR generată și, opțional, date raster
          re-encodate încorporate. Nu este un editor SVG general și nu trebuie
          tratat ca un sandbox pentru SVG terț.
        </p>
        <p>
          Tu decizi unde sunt stocate, tipărite sau publicate fișierele
          exportate. Operatorul nu păstrează o copie.
        </p>
      </Article>

      <Article id="scan" title="11. Compatibilitate de scanare">
        <p>
          Niciun generator QR nu poate garanta că un cod se va scana în
          fiecare cameră, aplicație, ecran, proces de tipar, material, nivel
          de deteriorare sau condiție de iluminare.
        </p>
        <p>
          Mesajele de contrast, de acoperire a logo-ului și de fundal
          transparent sunt euristici versionate. Ele nu dovedesc succesul
          sau eșecul. Testele
          independente de decodare și verificările fizice reprezentative pe
          dispozitiv sau tipar, atunci când sunt înregistrate, sunt porți de
          lansare. Nu sunt o garanție că acel cod se va scana pentru un
          terț.
        </p>
        <p>
          Patru module de zonă de liniște este implicitul propus. Poți să o
          reduci; sub patru apare un avertisment. Avertismentul este o
          euristică. Nu este o garanție de scanare.
        </p>
      </Article>

      <Article id="ip" title="12. Proprietate intelectuală">
        <p>
          Operatorul deține sau este licențiat să folosească programul,
          designul, textele, fișierele de logo livrate cu site-ul și
          compilarea. Fonturile și componentele open-source rămân sub
          propriile licențe, enumerate în{" "}
          <InLink href="/ro/licenses">licențe și mențiuni</InLink>.
        </p>
        <p>
          „QR Generator”, cromatica site-ului și „Developed by Alexandru
          Jungean” nu îți acordă o licență de marcă dincolo de referința
          nominativă la instrumentul folosit.
        </p>
        <p>
          Un QR este o codificare grafică a payload-ului tău. Acești termeni
          nu transferă nicio licență de standard sau de brevet dincolo de
          ceea ce legea aplicabilă acordă deja prin folosirea codificării QR
          în software.
        </p>
      </Article>

      <Article id="feedback" title="13. Feedback">
        <p>
          Dacă trimiți idei sau corecții, acorzi operatorului o licență
          mondială, fără redevențe și irevocabilă de a folosi acel feedback
          pentru a îmbunătăți serviciul, fără obligația de a-l implementa
          sau de a-l păstra confidențial, decât dacă tu și operatorul
          conveniți altfel în scris.
        </p>
      </Article>

      <Article id="third-parties" title="14. Găzduire și alte site-uri">
        <p>
          Site-ul este găzduit de {HOSTING.name}. Disponibilitatea, DNS și
          TLS depind de acea gazdă și de rețeaua ta. Site-urile legate,
          inclusiv{" "}
          <ExtLink href={OPERATOR.portfolio}>{OPERATOR.portfolio}</ExtLink>,
          sunt în afara acestor termeni.
        </p>
      </Article>

      <Article id="no-advice" title="15. Fără sfat profesional">
        <p>
          Serviciul este un instrument de formatare și export. Nu este sfat
          juridic, de securitate, de accesibilitate, de tipar, de marketing
          sau medical. Nu este un produs de testare de penetrare și nu
          înlocuiește verificarea unui cod de producție pe dispozitivele
          care contează pentru tine.
        </p>
      </Article>

      <Article id="disclaimer" title="16. Declinări">
        <p>
          Serviciul este furnizat „ca atare” și „așa cum este disponibil”.
          În măsura maximă permisă de legea imperativă, operatorul declină
          garanțiile implicite de vandabilitate, potrivire pentru un scop
          particular, folosință liniștită și neîncălcare, precum și orice
          garanție că:
        </p>
        <ul>
          <li>un cod generat se va scana într-un mediu dat;</li>
          <li>
            un serializator se potrivește cu dialectul fiecărui cititor din
            teren;
          </li>
          <li>site-ul va fi neîntrerupt sau fără erori;</li>
          <li>
            prelucrarea locală te va proteja de un browser sau o extensie
            compromise.
          </li>
        </ul>
      </Article>

      <Article id="liability" title="17. Răspundere">
        <p>
          Nimic din acești termeni nu exclude sau limitează răspunderea care
          nu poate fi exclusă conform dreptului român sau altei legi
          imperative aplicabile, inclusiv răspunderea pentru deces sau
          vătămare corporală cauzată de neglijență, pentru fraudă sau
          declarație frauduloasă, ori pentru vicii pe care legea
          consumatorului nu permite să fie înlăturate.
        </p>
        <p>Sub rezerva paragrafului anterior, operatorul nu răspunde pentru:</p>
        <ul>
          <li>profituri, date, goodwill sau tiraje pierdute;</li>
          <li>
            scanări eșuate, scanări greșite sau comportament specific
            cititorului;
          </li>
          <li>
            divulgarea unui payload pe care ai ales să îl codifici, afișezi
            sau trimiți;
          </li>
          <li>
            folosirea neautorizată a unui cod după ce a părăsit
            dispozitivul tău;
          </li>
          <li>întreruperi sau schimbări la furnizorul de găzduire;</li>
          <li>
            prejudicii indirecte sau consecvente, acolo unde o astfel de
            excludere este permisă.
          </li>
        </ul>
        <p>
          Acolo unde răspunderea poate fi limitată, răspunderea totală a
          operatorului născută din serviciu este limitată la suma pe care
          i-ai plătit-o operatorului pentru serviciu în cele douăsprezece
          luni dinaintea pretenției, adică zero cât timp serviciul rămâne
          gratuit pe această origine.
        </p>
      </Article>

      <Article id="indemnity" title="18. Despăgubire">
        <p>
          Vei despăgubi operatorul pentru pretenții, pierderi și costuri
          legale rezonabile născute din conținutul tău, din codurile tale
          sau din încălcarea acestor termeni ori a politicii de utilizare
          acceptabilă, exceptând măsura cauzată de dolul operatorului sau
          acolo unde legea imperativă a consumatorului interzice o astfel de
          clauză.
        </p>
      </Article>

      <Article id="consumers" title="19. Drepturile consumatorilor">
        <p>
          Dacă ești consumator în România sau în Uniunea Europeană, nimic
          din acești termeni nu îți ia drepturile pe care le ai conform
          dreptului imperativ al consumatorului, inclusiv regulile privind
          clauzele abuzive. Deoarece serviciul este conținut digital
          gratuit, fără preț, regulile de retragere și rambursare aplicabile
          contractelor la distanță cu plată nu creează o sumă de recuperat.
        </p>
        <p>
          Plângerile consumatorilor din România pot fi adresate{" "}
          {AUTHORITY.anpcName} (
          <ExtLink href={AUTHORITY.anpcUrl}>{AUTHORITY.anpcUrl}</ExtLink>
          ). Platforma europeană de soluționare online a litigiilor este la{" "}
          <ExtLink href={AUTHORITY.odrUrl}>{AUTHORITY.odrUrl}</ExtLink>.
          Operatorul nu este obligat să folosească un anumit organism
          alternativ de soluționare, decât dacă legea o cere.
        </p>
      </Article>

      <Article id="changes" title="20. Modificări și disponibilitate">
        <p>
          Operatorul poate schimba serviciul, acești termeni sau poate lua
          originea offline, fără obligația de a menține versiuni vechi în
          funcțiune. Data din partea de sus a paginii este data de aplicare.
          Continuarea folosirii după o schimbare înseamnă acceptarea
          noilor termeni, exceptând cazurile în care legea imperativă cere
          o altă metodă.
        </p>
        <p>
          Operatorul poate bloca accesul dacă legea o cere sau dacă
          folosirea ar impune un risc grav de securitate sau juridic.
        </p>
      </Article>

      <Article id="law" title="21. Lege și litigii">
        <p>
          Acești termeni sunt guvernați de legea română, cu excluderea
          normelor conflictuale care ar trimite la un alt sistem, exceptând
          faptul că păstrezi protecțiile imperative ale țării reședinței
          obișnuite dacă ești consumator.
        </p>
        <p>
          Instanțele de la sediul operatorului din {OPERATOR.city},{" "}
          {OPERATOR.countryRo}, sunt competente, fără a aduce atingere
          dreptului consumatorului de a acționa sau de a fi acționat în
          instanțele cerute de Regulamentul (UE) nr. 1215/2012 sau de alte
          norme imperative de competență.
        </p>
      </Article>

      <Article id="general" title="22. Dispoziții generale">
        <p>
          Dacă o clauză este nulă, restul rămâne în vigoare. Neexercitarea
          unei clauze nu este o renunțare. Nu poți cesiona acești termeni
          fără acord. Operatorul îi poate cesiona unui succesor al
          serviciului. Acești termeni sunt întregul acord pentru folosirea
          serviciului și înlocuiesc declarațiile anterioare despre acea
          folosire, exceptând frauda.
        </p>
        <p>Data de aplicare a acestei versiuni: {LEGAL_EFFECTIVE_DATE_RO}.</p>
      </Article>

      <Article id="contact" title="23. Contact">
        <p>
          {OPERATOR.name}. E-mail:{" "}
          <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a>.
          Telefon:{" "}
          <a href={`tel:${OPERATOR.phoneTel}`}>{OPERATOR.phoneDisplay}</a>.
          Pagină de contact:{" "}
          <ExtLink href={OPERATOR.contactPage}>
            {OPERATOR.contactPage}
          </ExtLink>
          .
        </p>
      </Article>
    </>
  );
}
