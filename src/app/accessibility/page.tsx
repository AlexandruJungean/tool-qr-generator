import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";
import { AccessibilityEn, toc } from "@/content/legal/en/accessibility";
import { legalMetadata } from "@/lib/legal";

export const metadata: Metadata = legalMetadata("accessibility", "en");

export default function AccessibilityPage() {
  return (
    <LegalShell id="accessibility" locale="en" toc={toc}>
      <AccessibilityEn />
    </LegalShell>
  );
}
