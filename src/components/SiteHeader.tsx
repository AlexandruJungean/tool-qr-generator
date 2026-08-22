/* eslint-disable @next/next/no-img-element -- next/image optimization would fetch */
import { OPERATOR } from "@/lib/legal";

export function SiteHeader() {
  return (
    <header className="border-b border-white/5 bg-background-deep">
      <div className="mx-auto flex w-full max-w-6xl items-center px-4 py-2.5">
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
            sizes="128px"
            width={3210}
            height={600}
            alt="Alexandru Jungean"
            className="block h-auto w-28 max-w-full object-contain"
          />
        </a>
      </div>
    </header>
  );
}
