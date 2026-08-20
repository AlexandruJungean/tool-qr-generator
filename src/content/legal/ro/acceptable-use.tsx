import { Article, InLink } from "@/components/legal/LegalShell";
import {
  LEGAL_EFFECTIVE_DATE_RO,
  OPERATOR,
  SERVICE,
  type LegalTocItem,
} from "@/lib/legal";

export const toc = [
  { id: "purpose", label: "Scop" },
  { id: "permitted", label: "Utilizare permisă" },
  { id: "purposes-banned", label: "Scopuri interzise" },
  { id: "content-banned", label: "Conținut interzis" },
  { id: "technical", label: "Abuz tehnic" },
  { id: "others-data", label: "Datele altor persoane" },
  { id: "no-monitoring", label: "Fără monitorizarea payload-ului" },
  { id: "enforcement", label: "Aplicare" },
  { id: "reporting", label: "Raportare" },
  { id: "relation", label: "Relația cu termenii" },
] as const satisfies readonly LegalTocItem[];

export function AcceptableUseRo() {
  return (
    <>
      <p>
        Această politică de utilizare acceptabilă („politica”) face parte
        din <InLink href="/ro/terms">termenii de utilizare</InLink> pentru{" "}
        {SERVICE.name}. Stabilește ce poți și ce nu poți codifica sau face
        cu serviciul.
      </p>

      <Article id="purpose" title="1. Scop">
        <p>
          Serviciul există ca să poți formata și exporta coduri QR statice
          pentru payload-uri legale de tip URL, text, e-mail, telefon, SMS,
          Wi-Fi și vCard 4.0, cu stilizare locală opțională și un logo
          local.
        </p>
      </Article>

      <Article id="permitted" title="2. Utilizare permisă">
        <p>Poți folosi serviciul pentru a:</p>
        <ul>
          <li>
            crea coduri pentru conținut pe care ai dreptul să îl publici sau
            să îl partajezi;
          </li>
          <li>
            codifica propriile date de contact sau datele altei persoane,
            cu un temei legal;
          </li>
          <li>
            codifica o rețea Wi-Fi pe care ești autorizat să o divulgi, cu
            înțelegerea că oricine scanează codul poate obține parola;
          </li>
          <li>
            exporta PNG sau SVG restricționat pentru tipar sau ecran pe care
            le controlezi.
          </li>
        </ul>
      </Article>

      <Article id="purposes-banned" title="3. Scopuri interzise">
        <p>
          Nu trebuie să folosești serviciul pentru a crea sau distribui
          coduri care:
        </p>
        <ul>
          <li>
            facilitează frauda, phishing-ul, furtul de identitate sau
            înșelăciuni de plată;
          </li>
          <li>
            instalează sau livrează malware, spyware sau alt software
            dăunător;
          </li>
          <li>
            încearcă accesul neautorizat la un sistem, cont, rețea sau
            credențial;
          </li>
          <li>
            ocolesc controale de acces, porți de vârstă sau sisteme de
            licențiere;
          </li>
          <li>
            hărțuiesc, amenință sau constrâng o persoană ori dezvăluie
            locația sau datele de contact ale altei persoane pentru a
            produce un prejudiciu;
          </li>
          <li>
            trafichează material de abuz sexual asupra copiilor sau orice
            conținut sexual care implică un minor;
          </li>
          <li>
            organizează sau instruiesc o infracțiune ori evită sancțiuni
            legale;
          </li>
          <li>
            trimit comunicări nesolicitate cu încălcarea legii aplicabile
            privind marketingul sau spam-ul, folosind destinații mailto, sms
            sau URL.
          </li>
        </ul>
      </Article>

      <Article id="content-banned" title="4. Conținut interzis">
        <p>Nu trebuie să codifici sau să suprapui:</p>
        <ul>
          <li>
            conținut pe care nu ai dreptul să îl folosești, inclusiv mărci
            și opere protejate folosite ca logo fără permisiune;
          </li>
          <li>
            conținut extremist sau terorist ilegal, astfel cum este definit
            de legea aplicabilă;
          </li>
          <li>
            date cu caracter personal ale altei persoane atunci când nu ai
            temei legal și nici dreptul de a le divulga printr-un cod
            scanabil;
          </li>
          <li>
            payload-uri concepute exclusiv pentru a bloca sau exploata o
            aplicație cititoare, inclusiv scheme URI intenționat
            malformate dincolo de eșecurile obișnuite de validare.
          </li>
        </ul>
      </Article>

      <Article id="technical" title="5. Abuz tehnic">
        <p>Nu trebuie să:</p>
        <ul>
          <li>
            ataci, supraîncarci sau sondezi originea dincolo de folosirea
            obișnuită a paginilor publice;
          </li>
          <li>
            încerci să ocolești politica de securitate a conținutului, o
            cale de încărcare sau granița exclusiv locală;
          </li>
          <li>
            prezinți o copie a site-ului ca serviciu oficial al
            operatorului;
          </li>
          <li>
            folosești extracție automată care afectează disponibilitatea
            pentru alte persoane.
          </li>
        </ul>
      </Article>

      <Article id="others-data" title="6. Datele altor persoane">
        <p>
          Un cod vCard, telefon, SMS, e-mail sau Wi-Fi poate expune datele
          altei persoane sau un secret partajat oricui poate vedea sau
          scana codul. Nu trebuie să codifici astfel de date decât dacă le
          poți divulga legal. Operatorul nu va vedea payload-ul și nu poate
          retrage un cod tipărit în numele tău.
        </p>
      </Article>

      <Article id="no-monitoring" title="7. Fără monitorizarea payload-ului">
        <p>
          Generarea este locală în browser. Operatorul nu primește
          payload-uri și nu operează o revizuire umană sau automată a ceea
          ce tastezi. Absența monitorizării nu este permisiunea de a încălca
          legea. Rămâi responsabil pentru conținutul codificat.
        </p>
      </Article>

      <Article id="enforcement" title="8. Aplicare">
        <p>
          Dacă operatorul află de o folosire ilegală — de exemplu printr-un
          raport, o hotărâre judecătorească sau o plângere publică — poate
          restricționa accesul la origine, publica o notificare și
          coopera cu autoritățile competente. Deoarece payload-urile nu sunt
          stocate, operatorul poate fi în imposibilitatea de a șterge un
          cod care există deja pe hârtie, pe un telefon sau pe un site
          terț.
        </p>
      </Article>

      <Article id="reporting" title="9. Raportare">
        <p>
          Pentru a raporta un cod care pare să încalce această politică,
          trimite e-mail la{" "}
          <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a> cu
          subiectul „QR Generator raport abuz”, o descriere a prejudiciului
          și orice URL sau fișier pe care ai dreptul să îl partajezi. Nu
          trimite imagini ilegale.
        </p>
      </Article>

      <Article id="relation" title="10. Relația cu termenii">
        <p>
          Încălcarea acestei politici este o încălcare a termenilor.
          Operatorul poate actualiza politica atunci când se schimbă legea
          sau serviciul. Data de aplicare a acestei versiuni:{" "}
          {LEGAL_EFFECTIVE_DATE_RO}.
        </p>
        <p>
          Conexe: <InLink href="/ro/terms">termeni</InLink>,{" "}
          <InLink href="/ro/privacy">confidențialitate</InLink>,{" "}
          <InLink href="/ro/legal">informații legale</InLink>.
        </p>
      </Article>
    </>
  );
}
