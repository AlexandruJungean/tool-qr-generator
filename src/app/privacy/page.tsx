import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";
import { PrivacyEn, toc } from "@/content/legal/en/privacy";
import { legalMetadata } from "@/lib/legal";

export const metadata: Metadata = legalMetadata("privacy", "en");

export default function PrivacyPage() {
  return (
    <LegalShell id="privacy" locale="en" toc={toc}>
      <PrivacyEn />
    </LegalShell>
  );
}
