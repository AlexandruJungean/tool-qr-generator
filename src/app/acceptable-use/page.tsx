import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";
import { AcceptableUseEn, toc } from "@/content/legal/en/acceptable-use";
import { legalMetadata } from "@/lib/legal";

export const metadata: Metadata = legalMetadata("acceptable-use", "en");

export default function AcceptableUsePage() {
  return (
    <LegalShell id="acceptable-use" locale="en" toc={toc}>
      <AcceptableUseEn />
    </LegalShell>
  );
}
