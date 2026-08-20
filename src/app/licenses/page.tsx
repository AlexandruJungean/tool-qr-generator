import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";
import { LicensesEn, toc } from "@/content/legal/en/licenses";
import { legalMetadata } from "@/lib/legal";

export const metadata: Metadata = legalMetadata("licenses", "en");

export default function LicensesPage() {
  return (
    <LegalShell id="licenses" locale="en" toc={toc}>
      <LicensesEn />
    </LegalShell>
  );
}
