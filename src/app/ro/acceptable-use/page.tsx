import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";
import { AcceptableUseRo, toc } from "@/content/legal/ro/acceptable-use";
import { legalMetadata } from "@/lib/legal";

export const metadata: Metadata = legalMetadata("acceptable-use", "ro");

export default function AcceptableUseRoPage() {
  return (
    <LegalShell id="acceptable-use" locale="ro" toc={toc}>
      <AcceptableUseRo />
    </LegalShell>
  );
}
