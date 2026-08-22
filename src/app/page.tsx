import { JsonLd } from "@/components/JsonLd";
import { Generator } from "@/features/generator/Generator";

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="page-shell py-6 md:py-8">
      <h1 className="sr-only">QR Generator</h1>
      <JsonLd />
      <Generator />
    </main>
  );
}
