import { JsonLd } from "@/components/JsonLd";
import { Generator } from "@/features/generator/Generator";

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="mx-auto w-full max-w-6xl px-4 py-4">
      <JsonLd />
      <h1 className="mb-4 font-display text-xl font-semibold tracking-tight sm:text-2xl">
        QR Generator
      </h1>
      <Generator />
    </main>
  );
}
