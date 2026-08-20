import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";
import { NoticeEn, toc } from "@/content/legal/en/notice";
import { legalMetadata } from "@/lib/legal";

export const metadata: Metadata = legalMetadata("legal", "en");

export default function LegalNoticePage() {
  return (
    <LegalShell id="legal" locale="en" toc={toc}>
      <NoticeEn />
    </LegalShell>
  );
}
