import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";
import { LicensesRo, toc } from "@/content/legal/ro/licenses";
import { legalMetadata } from "@/lib/legal";

export const metadata: Metadata = legalMetadata("licenses", "ro");

export default function LicensesRoPage() {
  return (
    <LegalShell id="licenses" locale="ro" toc={toc}>
      <LicensesRo />
    </LegalShell>
  );
}
