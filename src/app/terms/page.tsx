import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Acceptable use and scan-compatibility limitations for QR Generator.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <main id="main" tabIndex={-1} className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-14">
      <h1 className="font-display text-4xl font-semibold tracking-tight">
        Terms
      </h1>
      <div className="mt-6 space-y-4 text-text-secondary">
        <p>
          Use QR Generator only for content you are allowed to encode. Do not use it
          to create codes that facilitate fraud, unauthorized access, or other
          unlawful activity.
        </p>
        <p>
          Contrast and logo-coverage warnings are heuristics. They do not prove
          that a code will or will not scan. Independent decoder tests and
          physical device or print checks are release gates, not guarantees.
        </p>
        <p>
          The software is provided as-is. No generated output is warranted to
          scan in every environment.
        </p>
      </div>
    </main>
  );
}
