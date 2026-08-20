import { Article, ExtLink, InLink } from "@/components/legal/LegalShell";
import {
  LEGAL_EFFECTIVE_DATE_RO,
  OPERATOR,
  SERVICE,
  type LegalTocItem,
} from "@/lib/legal";
import { BSD_3_CLAUSE, MIT_LICENSE, SIL_OFL_1_1 } from "../license-texts";

export const toc = [
  { id: "site", label: "Drepturi de autor ale site-ului" },
  { id: "fonts", label: "Fonturi" },
  { id: "runtime", label: "Software de runtime" },
  { id: "mit", label: "Textul licenței MIT" },
  { id: "bsd", label: "Textul BSD-3-Clause" },
  { id: "ofl", label: "Textul SIL OFL 1.1" },
  { id: "notices", label: "Cum se citesc aceste mențiuni" },
] as const satisfies readonly LegalTocItem[];

export function LicensesRo() {
  return (
    <>
      <p>
        Această pagină este mențiunea de drepturi de autor și de terți
        pentru {SERVICE.name}. Nu modifică{" "}
        <InLink href="/ro/terms">termenii de utilizare</InLink>. Textele
        integrale ale licențelor sunt păstrate în limba originală a
        licenței.
      </p>

      <Article id="site" title="1. Drepturi de autor ale site-ului">
        <p>
          © 2026 {OPERATOR.name}. Interfața originală, textele, asset-urile
          de logo livrate cu site-ul și compilarea serviciului sunt
          protejate. Poți folosi site-ul publicat conform termenilor. Nu
          poți republica site-ul ca produs propriu.
        </p>
        <p>
          Codurile QR pe care le generezi din propriul payload sunt
          codificări grafice ale conținutului tău. Această mențiune nu
          revendică drepturi de autor asupra unui payload pe care l-ai
          tastat.
        </p>
      </Article>

      <Article id="fonts" title="2. Fonturi">
        <p>
          Fonturile sunt găzduite pe această origine. Rutele instrumentului
          nu încarcă fonturi de pe un CDN.
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Familie</th>
                <th>Fișiere</th>
                <th>Licență</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Clash Display (500, 600)</td>
                <td>
                  ClashDisplay-Medium.woff2, ClashDisplay-Semibold.woff2
                </td>
                <td>
                  Fontshare Font Licence (FFL). Termeni oficiali:{" "}
                  <ExtLink href="https://www.fontshare.com/licenses/ffs-ffl">
                    fontshare.com/licenses/ffs-ffl
                  </ExtLink>
                  . Fișierele au fost copiate pentru self-hosting de la
                  Fontshare. Software-ul de font nu este vândut ca produs
                  de sine stătător.
                </td>
              </tr>
              <tr>
                <td>Inter (400, 600)</td>
                <td>Inter-Regular.woff2, Inter-SemiBold.woff2</td>
                <td>
                  SIL Open Font License 1.1. Sursă: distribuția web oficială
                  Inter 4.1. Text integral în articolul 6.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Article>

      <Article id="runtime" title="3. Software de runtime">
        <p>
          Aplicația publicată încorporează pachetele de runtime de mai jos.
          Uneltele de test folosite doar la dezvoltare nu sunt livrate
          vizitatorilor și sunt omise aici.
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Pachet</th>
                <th>Rol</th>
                <th>Licență</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>next 16.3.1</td>
                <td>Framework de aplicație</td>
                <td>
                  MIT —{" "}
                  <ExtLink href="https://github.com/vercel/next.js">
                    vercel/next.js
                  </ExtLink>
                </td>
              </tr>
              <tr>
                <td>react 19.2.8 / react-dom 19.2.8</td>
                <td>Interfață</td>
                <td>
                  MIT —{" "}
                  <ExtLink href="https://github.com/facebook/react">
                    facebook/react
                  </ExtLink>
                </td>
              </tr>
              <tr>
                <td>uqr 0.1.3</td>
                <td>Generarea matricei QR</td>
                <td>
                  MIT —{" "}
                  <ExtLink href="https://github.com/unjs/uqr">
                    unjs/uqr
                  </ExtLink>
                </td>
              </tr>
              <tr>
                <td>jpeg-js 0.4.4</td>
                <td>Decodare JPEG locală</td>
                <td>
                  BSD-3-Clause —{" "}
                  <ExtLink href="https://github.com/eugeneware/jpeg-js">
                    eugeneware/jpeg-js
                  </ExtLink>
                </td>
              </tr>
              <tr>
                <td>pako 2.1.0 / 2.2.x rezolvat</td>
                <td>Inflate/deflate zlib local</td>
                <td>
                  MIT AND Zlib —{" "}
                  <ExtLink href="https://github.com/nodeca/pako">
                    nodeca/pako
                  </ExtLink>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Mențiunile de copyright ale autorilor originali rămân ale acelor
          autori. Textele MIT, BSD-3-Clause și OFL de mai jos se aplică
          componentelor corespunzătoare.
        </p>
      </Article>

      <Article id="mit" title="4. Textul licenței MIT">
        <p>
          Următorul text MIT se aplică pentru next, react, react-dom, uqr și
          porțiunea MIT din pako.
        </p>
        <pre>{MIT_LICENSE}</pre>
      </Article>

      <Article id="bsd" title="5. Textul BSD-3-Clause">
        <p>Următorul text se aplică pentru jpeg-js.</p>
        <pre>{BSD_3_CLAUSE}</pre>
      </Article>

      <Article id="ofl" title="6. Textul SIL OFL 1.1">
        <p>
          Următorul text se aplică fișierelor Inter găzduite pe origine.
        </p>
        <pre>{SIL_OFL_1_1}</pre>
      </Article>

      <Article id="notices" title="7. Cum se citesc aceste mențiuni">
        <p>
          Textele de licență sunt reproduse ca vizitatorii și redistribuitorii
          să le poată citi fără a părăsi originea. Ele nu îl fac pe
          operator licențiatorul software-ului terț. Data de aplicare a
          acestei pagini: {LEGAL_EFFECTIVE_DATE_RO}.
        </p>
      </Article>
    </>
  );
}
