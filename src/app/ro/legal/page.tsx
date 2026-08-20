import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";
import { NoticeRo, toc } from "@/content/legal/ro/notice";
import { legalMetadata } from "@/lib/legal";

export const metadata: Metadata = legalMetadata("legal", "ro");

export default function LegalNoticeRoPage() {
  return (
    <LegalShell id="legal" locale="ro" toc={toc}>
      <NoticeRo />
    </LegalShell>
  );
}
