import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";
import { CookiesEn, toc } from "@/content/legal/en/cookies";
import { legalMetadata } from "@/lib/legal";

export const metadata: Metadata = legalMetadata("cookies", "en");

export default function CookiesPage() {
  return (
    <LegalShell id="cookies" locale="en" toc={toc}>
      <CookiesEn />
    </LegalShell>
  );
}
