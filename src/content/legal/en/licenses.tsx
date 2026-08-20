import { Article, ExtLink, InLink } from "@/components/legal/LegalShell";
import {
  LEGAL_EFFECTIVE_DATE_EN,
  OPERATOR,
  SERVICE,
  type LegalTocItem,
} from "@/lib/legal";
import { BSD_3_CLAUSE, MIT_LICENSE, SIL_OFL_1_1 } from "../license-texts";

export const toc = [
  { id: "site", label: "Site copyright" },
  { id: "fonts", label: "Fonts" },
  { id: "runtime", label: "Runtime software" },
  { id: "mit", label: "MIT licence text" },
  { id: "bsd", label: "BSD-3-Clause text" },
  { id: "ofl", label: "SIL OFL 1.1 text" },
  { id: "notices", label: "How to read these notices" },
] as const satisfies readonly LegalTocItem[];

export function LicensesEn() {
  return (
    <>
      <p>
        This page is the copyright and third-party notice for {SERVICE.name}.
        It does not change the <InLink href="/terms">terms of use</InLink>.
      </p>

      <Article id="site" title="1. Site copyright">
        <p>
          © 2026 {OPERATOR.name}. The original
          interface, copy, shipped logo assets, and compilation of the
          service are protected. You may use the published site under the
          terms. You may not republish the site as your own product.
        </p>
        <p>
          QR codes you generate from your own payload are graphical encodings
          of your content. This notice does not claim copyright in a payload
          you typed.
        </p>
      </Article>

      <Article id="fonts" title="2. Fonts">
        <p>
          Fonts are self-hosted on this origin. Tool routes do not load fonts
          from a CDN.
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Family</th>
                <th>Files</th>
                <th>Licence</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Clash Display (500, 600)</td>
                <td>
                  ClashDisplay-Medium.woff2, ClashDisplay-Semibold.woff2
                </td>
                <td>
                  Fontshare Font Licence (FFL). Official terms:{" "}
                  <ExtLink href="https://www.fontshare.com/licenses/ffs-ffl">
                    fontshare.com/licenses/ffs-ffl
                  </ExtLink>
                  . Files were copied for self-hosting from Fontshare. The
                  font software is not sold as a standalone product.
                </td>
              </tr>
              <tr>
                <td>Inter (400, 600)</td>
                <td>Inter-Regular.woff2, Inter-SemiBold.woff2</td>
                <td>
                  SIL Open Font License 1.1. Source: the official Inter 4.1
                  web distribution. Full text in article 6.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Article>

      <Article id="runtime" title="3. Runtime software">
        <p>
          The published application incorporates the following runtime
          packages. Development-only test tools are not shipped to visitors
          and are omitted here.
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Package</th>
                <th>Role</th>
                <th>Licence</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>next 16.3.1</td>
                <td>Application framework</td>
                <td>
                  MIT —{" "}
                  <ExtLink href="https://github.com/vercel/next.js">
                    vercel/next.js
                  </ExtLink>
                </td>
              </tr>
              <tr>
                <td>react 19.2.8 / react-dom 19.2.8</td>
                <td>User interface</td>
                <td>
                  MIT —{" "}
                  <ExtLink href="https://github.com/facebook/react">
                    facebook/react
                  </ExtLink>
                </td>
              </tr>
              <tr>
                <td>uqr 0.1.3</td>
                <td>QR matrix generation</td>
                <td>
                  MIT —{" "}
                  <ExtLink href="https://github.com/unjs/uqr">
                    unjs/uqr
                  </ExtLink>
                </td>
              </tr>
              <tr>
                <td>jpeg-js 0.4.4</td>
                <td>Local JPEG decode</td>
                <td>
                  BSD-3-Clause —{" "}
                  <ExtLink href="https://github.com/eugeneware/jpeg-js">
                    eugeneware/jpeg-js
                  </ExtLink>
                </td>
              </tr>
              <tr>
                <td>pako 2.1.0 / 2.2.x resolved</td>
                <td>Local zlib inflate/deflate</td>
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
          Copyright notices of the original authors remain with those
          authors. The MIT, BSD-3-Clause, and OFL texts below apply to the
          corresponding components.
        </p>
      </Article>

      <Article id="mit" title="4. MIT licence text">
        <p>
          The following MIT text applies to next, react, react-dom, uqr, and
          the MIT portion of pako.
        </p>
        <pre>{MIT_LICENSE}</pre>
      </Article>

      <Article id="bsd" title="5. BSD-3-Clause text">
        <p>The following text applies to jpeg-js.</p>
        <pre>{BSD_3_CLAUSE}</pre>
      </Article>

      <Article id="ofl" title="6. SIL OFL 1.1 text">
        <p>The following text applies to the self-hosted Inter files.</p>
        <pre>{SIL_OFL_1_1}</pre>
      </Article>

      <Article id="notices" title="7. How to read these notices">
        <p>
          Licence texts are reproduced so visitors and redistributors can
          read them without leaving the origin. They do not make the operator
          the licensor of third-party software. Effective date of this page:{" "}
          {LEGAL_EFFECTIVE_DATE_EN}.
        </p>
      </Article>
    </>
  );
}
