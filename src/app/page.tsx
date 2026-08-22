import { JsonLd } from "@/components/JsonLd";
import { Generator } from "@/features/generator/Generator";

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="page-shell py-6 md:py-8">
      <JsonLd />
      <h1 className="mb-5 font-display text-2xl font-medium leading-8 md:mb-6 md:text-[1.75rem] md:leading-9">
        QR Generator
      </h1>
      <Generator />
    </main>
  );
}
