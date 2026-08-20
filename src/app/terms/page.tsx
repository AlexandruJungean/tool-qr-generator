import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";
import { TermsEn, toc } from "@/content/legal/en/terms";
import { legalMetadata } from "@/lib/legal";

export const metadata: Metadata = legalMetadata("terms", "en");

export default function TermsPage() {
  return (
    <LegalShell id="terms" locale="en" toc={toc}>
      <TermsEn />
    </LegalShell>
  );
}
