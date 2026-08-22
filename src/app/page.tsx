import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Generator } from "@/features/generator/Generator";

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="mx-auto w-full max-w-5xl px-4 py-6 sm:py-8">
      <JsonLd />
      <header className="mb-6">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            QR Generator
          </h1>
          <p className="text-sm font-semibold text-brand-light">
            by Alex Jungean
          </p>
        </div>
        <p className="mt-2 max-w-2xl text-text-secondary">
          Create a QR code with standards-aware formatting and verification
          guidance.
        </p>
      </header>
      <Generator />
      <section className="mt-12 max-w-3xl space-y-4 text-sm text-text-secondary">
        <h2 className="font-display text-2xl font-semibold text-text">
          About this generator
        </h2>
        <p>
          Payloads, logos, previews, and exports stay in browser memory. Tool
          routes load same-origin assets only and do not upload your content.
        </p>
        <p>
          Contrast, logo-coverage, quiet-zone, and transparent-background
          messages are heuristics. They do not prove
          that a code will or will not scan. No QR generator can guarantee a
          scan in every camera, app, screen, print process, or lighting
          condition.
        </p>
      </section>
      <Faq />
    </main>
  );
}
