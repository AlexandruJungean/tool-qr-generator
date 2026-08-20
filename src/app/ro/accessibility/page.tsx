import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";
import { AccessibilityRo, toc } from "@/content/legal/ro/accessibility";
import { legalMetadata } from "@/lib/legal";

export const metadata: Metadata = legalMetadata("accessibility", "ro");

export default function AccessibilityRoPage() {
  return (
    <LegalShell id="accessibility" locale="ro" toc={toc}>
      <AccessibilityRo />
    </LegalShell>
  );
}
