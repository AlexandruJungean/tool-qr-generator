import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";
import { TermsRo, toc } from "@/content/legal/ro/terms";
import { legalMetadata } from "@/lib/legal";

export const metadata: Metadata = legalMetadata("terms", "ro");

export default function TermsRoPage() {
  return (
    <LegalShell id="terms" locale="ro" toc={toc}>
      <TermsRo />
    </LegalShell>
  );
}
