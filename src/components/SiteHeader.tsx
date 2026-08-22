/* eslint-disable @next/next/no-img-element -- next/image optimization would fetch */
import { OPERATOR } from "@/lib/legal";

export function SiteHeader() {
  return (
    <header className="border-b border-rule bg-background-deep">
      <div className="page-shell flex items-center py-6 max-md:py-4">
        <a
          href={OPERATOR.portfolio}
          target="_blank"
          rel="noopener noreferrer"
          className="flex shrink-0 items-center"
          title="Alexandru Jungean"
        >
          <img
            src="/logo.webp"
            srcSet="/logo-500.webp 500w, /logo.webp 3210w"
            sizes="(max-width: 767px) 128px, 160px"
            width={3210}
            height={600}
            alt="Alexandru Jungean"
            className="block h-auto w-32 max-w-full object-contain md:w-40"
          />
        </a>
      </div>
    </header>
  );
}
