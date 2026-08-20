import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";
import { CookiesRo, toc } from "@/content/legal/ro/cookies";
import { legalMetadata } from "@/lib/legal";

export const metadata: Metadata = legalMetadata("cookies", "ro");

export default function CookiesRoPage() {
  return (
    <LegalShell id="cookies" locale="ro" toc={toc}>
      <CookiesRo />
    </LegalShell>
  );
}
