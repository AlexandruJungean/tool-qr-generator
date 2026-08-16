import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "QRMint processes QR payloads and logos in the browser. Tool routes load same-origin assets only and do not upload user data.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main id="main" className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-14">
      <h1 className="font-display text-4xl font-semibold tracking-tight">
        Privacy
      </h1>
      <div className="mt-6 space-y-4 text-text-secondary">
        <p>
          QRMint is designed so QR payloads, optional logos, previews, and
          exports stay in browser memory. The generator does not upload those
          materials to a server.
        </p>
        <p>
          Tool routes load only same-origin bundled documents, scripts, styles,
          fonts, and images. They do not include analytics, telemetry, error
          reporting, third-party scripts, remote fonts, or runtime API calls.
        </p>
        <p>
          This foundation build does not yet expose the generator editor. The
          same local-processing boundary applies to the public pages that are
          available now.
        </p>
        <p>
          A generated code is not guaranteed to scan in every camera, app,
          screen, print process, material, or lighting condition.
        </p>
      </div>
    </main>
  );
}
