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
  { id: "who", label: "Cine este operatorul" },
  { id: "scope", label: "Domeniul de aplicare" },
  { id: "layers", label: "Două straturi de prelucrare" },
  { id: "not-received", label: "Date pe care operatorul nu le primește" },
  { id: "visit-data", label: "Date create la încărcarea site-ului" },
  { id: "purposes", label: "Scopuri și temeiuri" },
  { id: "recipients", label: "Destinatari și împuterniciți" },
  { id: "transfers", label: "Transferuri internaționale" },
  { id: "retention", label: "Durata stocării" },
  { id: "cookies", label: "Cookie-uri și stocare în browser" },
  { id: "contact-data", label: "Dacă contactezi operatorul" },
  { id: "security", label: "Măsuri de securitate" },
  { id: "automated", label: "Decizii automatizate" },
  { id: "children", label: "Copii" },
  { id: "rights", label: "Drepturile tale" },
  { id: "exercise", label: "Exercitarea drepturilor" },
  { id: "complaints", label: "Plângeri" },
  { id: "third-parties", label: "Alte site-uri" },
  { id: "other-laws", label: "Utilizatori din afara UE" },
  { id: "changes", label: "Modificări" },
  { id: "contact", label: "Contact" },
] as const satisfies readonly LegalTocItem[];

export function PrivacyRo() {
  return (
    <>
      <p>
        Această politică de confidențialitate explică modul în care{" "}
        {OPERATOR.name} („operatorul”, „eu”) prelucrează date cu caracter
        personal în legătură cu {SERVICE.name}, disponibil la{" "}
        <ExtLink href={SERVICE.url}>{SERVICE.url}</ExtLink> („serviciul”).
        Este emisă în temeiul articolelor 13 și 14 din Regulamentul (UE)
        2016/679 (GDPR), al Legii nr. 190/2018 și al Legii nr. 506/2004.
      </p>
      <p>
        Serviciul este construit astfel încât payload-urile QR, logo-urile
        opționale, previzualizările și exporturile să rămână în memoria
        browserului și să nu fie încărcate pe un server de aplicație.
        Vizita oricărei pagini publice creează totuși date tehnice obișnuite
        de conexiune la nivelul găzduirii. Politica descrie ambele fapte. Nu
        pretinde că încărcarea unui site web nu prelucrează nicio dată cu
        caracter personal.
      </p>

      <Article id="who" title="1. Cine este operatorul">
        <p>
          Operatorul este {OPERATOR.name}, persoană fizică stabilită în{" "}
          {OPERATOR.city}, {OPERATOR.countryRo}.
        </p>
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
            Pagină publică de contact:{" "}
            <ExtLink href={OPERATOR.contactPage}>
              {OPERATOR.contactPage}
            </ExtLink>
          </li>
          <li>
            Portofoliu:{" "}
            <ExtLink href={OPERATOR.portfolio}>{OPERATOR.portfolio}</ExtLink>
          </li>
        </ul>
        <p>
          O adresă poștală completă (stradă și număr) nu este publicată pe
          acest site. Va fi comunicată fără întârziere unei autorități de
          supraveghere, unei instanțe sau unei persoane vizate care trimite
          o cerere legitimă la e-mailul de contact.
        </p>
        <p>
          Nu este desemnat un responsabil cu protecția datelor. Activitatea
          principală a operatorului nu este monitorizarea la scară largă,
          regulată și sistematică a persoanelor și nu este prelucrarea la
          scară largă a datelor din categorii speciale.
        </p>
      </Article>

      <Article id="scope" title="2. Domeniul de aplicare">
        <p>Această politică se aplică:</p>
        <ul>
          <li>
            paginilor publice ale serviciului, inclusiv generatorului și
            documentelor legale;
          </li>
          <li>
            datelor tehnice create când browserul solicită acele pagini sau
            resursele pachetizate de pe aceeași origine;
          </li>
          <li>
            datelor pe care le trimiți dacă îl contactezi pe operator în
            legătură cu serviciul.
          </li>
        </ul>
        <p>Politica nu se aplică:</p>
        <ul>
          <li>
            site-urilor pe care le codifici într-un QR sau destinațiilor
            atinse de un terț care scanează un cod creat de tine;
          </li>
          <li>
            portofoliului{" "}
            <ExtLink href={OPERATOR.portfolio}>alexjungean.com</ExtLink>,
            formularului de contact sau altor site-uri legate din subsol,
            care au propriile prelucrări;
          </li>
          <li>
            dispozitivului tău, extensiilor de browser, sistemului de
            operare, imprimantei sau aplicațiilor de cameră, pe care
            operatorul nu le controlează.
          </li>
        </ul>
      </Article>

      <Article id="layers" title="3. Două straturi de prelucrare">
        <p>
          <strong className="text-text">Strat de aplicație.</strong> După
          încărcarea paginii și a scripturilor, stilurilor, fonturilor și
          imaginilor de pe aceeași origine, generarea QR, verificările de
          logo, previzualizarea și exportul PNG/SVG rulează în browser.
          Rutele instrumentului nu includ analiză de trafic, telemetrie, SDK
          de raportare a erorilor, scripturi terțe, fonturi remote, încărcări
          pe server, conturi sau un API de aplicație la runtime. Payload-urile
          și octeții logo-ului nu sunt scriși de serviciu în cookie-uri,
          localStorage, sessionStorage sau IndexedDB.
        </p>
        <p>
          <strong className="text-text">Strat de găzduire.</strong> Site-ul
          static este servit prin HTTPS de {HOSTING.name} din proiectul
          publicat la {SERVICE.url}. Solicitarea unui document sau a unui
          asset pachetizat este o cerere HTTPS obișnuită. Gazda prelucrează
          în mod necesar date tehnice pentru a livra fișierul, a menține TLS
          și a opera un site public.
        </p>
        <p>
          Aceste straturi nu trebuie confundate. „Generare locală în
          browser” înseamnă că operatorul nu primește textul, URL-urile,
          credențialele Wi-Fi, vCard-urile, numerele de telefon sau
          fișierele de logo pe care le tastezi sau le atașezi. Nu înseamnă
          că gazda nu înregistrează o adresă IP atunci când pagina este
          cerută.
        </p>
      </Article>

      <Article id="not-received" title="4. Date pe care operatorul nu le primește">
        <p>Operatorul nu primește, nu stochează și nu are acces la:</p>
        <ul>
          <li>
            câmpurile URL, text, e-mail, telefon, SMS, Wi-Fi sau vCard pe
            care le introduci;
          </li>
          <li>fișierele opționale de logo JPEG, PNG sau WebP;</li>
          <li>imaginile de previzualizare sau exporturile PNG/SVG;</li>
          <li>
            metadatele derivate ale encoderului, rezultatele avertismentelor
            sau URL-urile obiect create în pagină.
          </li>
        </ul>
        <p>
          Aceste materiale există în memoria efemeră a browserului, pe
          dispozitivul tău. Închiderea filei, folosirea Reset sau părăsirea
          paginii le elimină din starea de lucru a aplicației. Operatorul nu
          poate satisface o cerere de acces sau de ștergere pentru un
          conținut care nu a fost niciodată transmis.
        </p>
        <p>
          Dacă trimiți ulterior un fișier generat, o captură de ecran sau un
          payload altei persoane, acea divulgare este actul tău, nu o
          prelucrare a acestui serviciu.
        </p>
      </Article>

      <Article id="visit-data" title="5. Date create la încărcarea site-ului">
        <p>
          Când browserul solicită {SERVICE.url} sau un asset de pe aceeași
          origine, infrastructura de găzduire poate prelucra date tehnice
          HTTP(S) tipice, cum ar fi:
        </p>
        <ul>
          <li>adresa IP și locația de rețea aproximativă derivată din ea;</li>
          <li>data și ora cererii;</li>
          <li>calea și query-string-ul paginii sau asset-ului cerut;</li>
          <li>user-agent și alte antete standard de cerere;</li>
          <li>
            referrer, dacă browserul îl trimite (acest serviciu emite{" "}
            <code className="text-text">Referrer-Policy: no-referrer</code>{" "}
            și nu adaugă parametri de urmărire);
          </li>
          <li>metadate TLS și de livrare folosite pentru HTTPS.</li>
        </ul>
        <p>
          Generatorul nu pune date de payload sau de logo în bara de adresă,
          în antete sau în corpul cererilor ulterioare de asset-uri. Un
          marker de interogare folosit doar în teste automate nu este un
          identificator de analiză de produs.
        </p>
        <p>
          Operatorul nu rulează pe serviciu un produs propriu de analiză,
          pixel publicitar, recoltare de sesiune sau test A/B.
        </p>
      </Article>

      <Article id="purposes" title="6. Scopuri și temeiuri">
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Prelucrare</th>
                <th>Scop</th>
                <th>Temei (art. 6 GDPR)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  Găzduirea și livrarea paginilor publice și a asset-urilor
                  pachetizate
                </td>
                <td>
                  Pune serviciul la dispoziție prin HTTPS și returnează
                  fișierul cerut
                </td>
                <td>
                  Art. 6(1)(f) interes legitim de a oferi un serviciu al
                  societății informaționale; când folosești generatorul, și
                  art. 6(1)(b) ca pași necesari pentru prestarea serviciului
                </td>
              </tr>
              <tr>
                <td>
                  Jurnale de securitate, abuz și disponibilitate la gazdă
                </td>
                <td>
                  Detectarea atacurilor, a supraîncărcării și a folosirii
                  abuzive a originii publice
                </td>
                <td>
                  Art. 6(1)(f) interes legitim de a securiza un site public;
                  art. 6(1)(c) atunci când o obligație legală impune
                  păstrarea
                </td>
              </tr>
              <tr>
                <td>
                  Corespondența pe care o trimiți la e-mailul sau telefonul
                  de contact
                </td>
                <td>
                  Răspuns la întrebări, cereri privind drepturile și păstrarea
                  unei evidențe a schimbului
                </td>
                <td>
                  Art. 6(1)(f) interes legitim de comunicare; art. 6(1)(c)
                  pentru cererile persoanelor vizate și pretenții legale;
                  art. 6(1)(b) dacă mesajul privește un contract
                </td>
              </tr>
              <tr>
                <td>
                  Publicarea acestei politici și a paginilor legale conexe
                </td>
                <td>Îndeplinirea obligațiilor de transparență</td>
                <td>Art. 6(1)(c) obligație legală</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Interesele legitime se limitează la livrarea, securizarea și
          documentarea unui instrument public gratuit. Nu includ publicitate,
          profilare sau vânzarea de date. Poți formula opoziție conform
          articolului 21 GDPR. Dacă prelucrarea este necesară pentru a
          livra site-ul însuși, o opoziție poate însemna că serviciul nu îți
          poate fi furnizat.
        </p>
        <p>
          Operatorul nu prelucrează date din categorii speciale ca parte a
          serviciului. Dacă alegi să codifici informații de sănătate,
          biometrice sau alte date sensibile într-un QR, acel conținut
          rămâne pe dispozitivul tău și este responsabilitatea ta.
        </p>
      </Article>

      <Article id="recipients" title="7. Destinatari și împuterniciți">
        <p>
          Împuternicitul de găzduire este {HOSTING.name}, care servește
          site-ul publicat. Vezi{" "}
          <ExtLink href={HOSTING.privacy}>{HOSTING.privacy}</ExtLink> și{" "}
          <ExtLink href={HOSTING.gdpr}>{HOSTING.gdpr}</ExtLink>.
        </p>
        <p>
          E-mailul trimis la {OPERATOR.email} este transportat de Google LLC
          ca furnizor al căsuței. Apelurile telefonice folosesc rețeaua
          publică de telefonie.
        </p>
        <p>
          Datele pot fi divulgate și consilierilor profesioniști, unei
          instanțe sau unei autorități competente atunci când operatorul
          este obligat sau îndreptățit legal să o facă, ori pentru apărarea
          unei pretenții.
        </p>
        <p>
          Operatorul nu vinde date cu caracter personal și nu le partajează
          cu advertiseri sau brokeri de date.
        </p>
      </Article>

      <Article id="transfers" title="8. Transferuri internaționale">
        <p>
          {HOSTING.name} este stabilit în Statele Unite și poate prelucra
          date de găzduire în afara Spațiului Economic European. Google LLC
          poate prelucra e-mailul în afara SEE.
        </p>
        <p>
          Acolo unde are loc un transfer, acesta se bazează pe o decizie de
          adecvare atunci când există una (inclusiv Cadrul UE–SUA de
          protecție a datelor pentru o organizație certificată) sau pe
          clauze contractuale standard și măsuri suplimentare descrise de
          destinatar. Poți cere operatorului informații suplimentare despre
          garanțiile relevante.
        </p>
      </Article>

      <Article id="retention" title="9. Durata stocării">
        <ul>
          <li>
            Payload-urile, logo-urile, previzualizările și exporturile de la
            nivelul aplicației nu sunt păstrate de operator.
          </li>
          <li>
            Jurnalele de găzduire sunt păstrate doar pe durata aplicată de{" "}
            {HOSTING.name} în operarea obișnuită a site-ului. Operatorul nu
            deține un depozit separat de jurnale pentru acest serviciu.
          </li>
          <li>
            Corespondența este păstrată cât este necesar pentru a încheia
            cererea și pe durata de prescripție a pretențiilor conexe, apoi
            este ștearsă sau arhivată cu acces redus.
          </li>
        </ul>
      </Article>

      <Article id="cookies" title="10. Cookie-uri și stocare în browser">
        <p>
          Aplicația nu setează cookie-uri first-party și nu folosește
          localStorage, sessionStorage sau IndexedDB pentru a persista
          payload-urile sau setările. Testele automate de pe rutele publice
          ale instrumentului așteaptă un jar de cookie-uri gol și stocare web
          goală după încărcare.
        </p>
        <p>
          Nu este afișat un banner de consimțământ deoarece serviciul nu
          folosește cookie-uri neesențiale sau tehnologii similare de
          urmărire. Detalii în{" "}
          <InLink href="/ro/cookies">politica de cookie-uri</InLink>.
        </p>
        <p>
          Browserul poate păstra un cache HTTP al asset-urilor de pe aceeași
          origine. Acel cache este controlat de browser, nu de un magazin de
          aplicație scris de acest serviciu.
        </p>
      </Article>

      <Article id="contact-data" title="11. Dacă contactezi operatorul">
        <p>
          Dacă trimiți e-mail, suni sau scrii prin pagina publică de contact,
          operatorul prelucrează identitatea și datele de contact pe care le
          furnizezi, conținutul mesajului și metadatele tehnice ale
          comunicării. Nu trimite parole, numere complete de card sau date
          din categorii speciale care nu sunt necesare.
        </p>
        <p>
          Formularul de contact al portofoliului de pe alexjungean.com este
          un alt site. Poate folosi propriii împuterniciți, inclusiv
          instrumente anti-bot. Folosește adresa de e-mail din această
          politică dacă vrei ca cererea să fie tratată ca o cerere de
          confidențialitate privind QR Generator.
        </p>
      </Article>

      <Article id="security" title="12. Măsuri de securitate">
        <p>
          Următoarele măsuri sunt implementate în serviciul publicat. Ele
          reduc riscuri specifice. Nu sunt o certificare și nu fac
          serviciul sigur pe un dispozitiv compromis.
        </p>
        <ul>
          <li>HTTPS cu HSTS pe originea publicată.</li>
          <li>
            Content-Security-Policy care limitează scripturile, fonturile și
            conexiunile la aceeași origine, cu{" "}
            <code className="text-text">connect-src &apos;none&apos;</code>{" "}
            după navigarea documentului.
          </li>
          <li>
            Referrer-Policy <code className="text-text">no-referrer</code>,
            interzicerea încadrării în frame și o politică de permisiuni care
            dezactivează camera, microfonul, geolocația și API-urile de
            plată.
          </li>
          <li>
            Verificări locale de logo: validare magic-byte, limite de
            dimensiune, decodare și re-encodare în browser, respingerea
            AVIF, SVG și a tipurilor nepotrivite.
          </li>
          <li>
            Export SVG limitat la geometria QR generată și date raster
            re-encodate încorporate, fără scripturi sau referințe externe.
          </li>
        </ul>
        <p>
          Operatorul nu te poate proteja de o extensie malițioasă, de un
          computer partajat sau de un cod pe care alegi să îl tipărești sau
          să îl redistribui.
        </p>
      </Article>

      <Article id="automated" title="13. Decizii automatizate">
        <p>
          Serviciul nu ia decizii automatizate care produc efecte juridice
          sau similare semnificative asupra ta. Mesajele de contrast și de
          acoperire a logo-ului sunt euristici pe dispozitiv despre
          previzualizarea curentă. Nu sunt o decizie de credit, identitate
          sau eligibilitate.
        </p>
      </Article>

      <Article id="children" title="14. Copii">
        <p>
          Serviciul este un instrument cu destinație generală. Nu este
          îndreptat către copii sub 16 ani, vârsta consimțământului digital
          în România conform articolului 8 GDPR. Operatorul nu colectează în
          cunoștință de cauză date de contact de la un copil. Dacă consideri
          că un copil a trimis date personale prin e-mail, contactează
          operatorul pentru ștergere.
        </p>
      </Article>

      <Article id="rights" title="15. Drepturile tale">
        <p>Acolo unde se aplică GDPR, poți solicita:</p>
        <ul>
          <li>accesul la datele pe care operatorul le deține despre tine;</li>
          <li>rectificarea datelor inexacte;</li>
          <li>ștergerea, atunci când există un temei din articolul 17;</li>
          <li>restricționarea prelucrării;</li>
          <li>opoziția la prelucrarea bazată pe interese legitime;</li>
          <li>
            portabilitatea datelor pe care le-ai furnizat, când temeiul este
            contractul sau consimțământul și prelucrarea este automatizată;
          </li>
          <li>
            retragerea consimțământului, dacă acesta a fost temeiul folosit.
          </li>
        </ul>
        <p>
          Aceste drepturi se aplică datelor pe care operatorul le deține
          efectiv, de exemplu unui e-mail pe care l-ai trimis. Nu pot fi
          folosite pentru a recupera un payload QR care nu a părăsit
          browserul.
        </p>
      </Article>

      <Article id="exercise" title="16. Exercitarea drepturilor">
        <p>
          Trimite e-mail la{" "}
          <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a> cu
          subiectul „QR Generator cerere confidențialitate”. Descrie cererea
          și suficiente informații pentru a identifica corespondența
          relevantă. Operatorul poate cere informații suplimentare pentru a
          confirma că ești tu.
        </p>
        <p>
          Răspunsul va fi trimis fără întârzieri nejustificate și, în orice
          caz, în termen de o lună, prelungibil cu încă două luni pentru
          cereri complexe sau numeroase, cu informarea privind prelungirea.
        </p>
      </Article>

      <Article id="complaints" title="17. Plângeri">
        <p>
          Poți depune o plângere la {AUTHORITY.anspdcpName},{" "}
          {AUTHORITY.anspdcpAddress}. Site:{" "}
          <ExtLink href={AUTHORITY.anspdcpUrl}>
            {AUTHORITY.anspdcpUrl}
          </ExtLink>
          . Dacă locuiești în alt stat SEE, poți plânge și la autoritatea
          locală de supraveghere. ANSPDCP este autoritatea principală pentru
          acest operator.
        </p>
      </Article>

      <Article id="third-parties" title="18. Alte site-uri">
        <p>
          Linkurile către {OPERATOR.portfolio}, {HOSTING.name}, autorități
          și texte de licență părăsesc această origine. Acele site-uri își
          stabilesc propriile cookie-uri și politici. Atribuția obligatorie
          din subsol deschide {OPERATOR.portfolio} într-un tab nou. Acel
          site nu este aplicația QR Generator și nu este acoperit de
          granița de prelucrare locală descrisă aici.
        </p>
      </Article>

      <Article id="other-laws" title="19. Utilizatori din afara UE">
        <p>
          Operatorul este stabilit în România și redactează această
          informare pentru GDPR. Dacă folosești serviciul din Regatul Unit,
          pot fi relevante și UK GDPR și Information Commissioner’s Office.
          Dacă te afli într-un stat american cu o lege de confidențialitate
          a consumatorilor, operatorul nu vinde și nu „partajează”
          informații personale pentru publicitate comportamentală
          cross-context și nu folosește serviciul pentru a te profila.
          Jurnalele de găzduire sunt date tehnice deținute de gazdă pentru
          livrare și securitate.
        </p>
      </Article>

      <Article id="changes" title="20. Modificări">
        <p>
          Această politică se poate schimba când se schimbă serviciul, gazda
          sau legea. Data din partea de sus a paginii este data de
          aplicare. Textul curent de pe {SERVICE.url} este singura versiune
          operativă. Modificările materiale rămân lizibile pe această
          pagină.
        </p>
        <p>Data de aplicare a acestei versiuni: {LEGAL_EFFECTIVE_DATE_RO}.</p>
      </Article>

      <Article id="contact" title="21. Contact">
        <p>
          Operator: {OPERATOR.name}, {OPERATOR.city}, {OPERATOR.countryRo}.
          E-mail: <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a>.
          Telefon:{" "}
          <a href={`tel:${OPERATOR.phoneTel}`}>{OPERATOR.phoneDisplay}</a>.
        </p>
        <p>
          Documente conexe:{" "}
          <InLink href="/ro/terms">termeni de utilizare</InLink>,{" "}
          <InLink href="/ro/cookies">politica de cookie-uri</InLink>,{" "}
          <InLink href="/ro/legal">informații legale</InLink>,{" "}
          <InLink href="/ro/acceptable-use">utilizare acceptabilă</InLink>.
        </p>
      </Article>
    </>
  );
}
