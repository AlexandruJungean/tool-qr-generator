import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";
import { PrivacyRo, toc } from "@/content/legal/ro/privacy";
import { legalMetadata } from "@/lib/legal";

export const metadata: Metadata = legalMetadata("privacy", "ro");

export default function PrivacyRoPage() {
  return (
    <LegalShell id="privacy" locale="ro" toc={toc}>
      <PrivacyRo />
    </LegalShell>
  );
}
