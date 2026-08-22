/* eslint-disable @next/next/no-img-element -- next/image optimization would fetch */
import { OPERATOR, SERVICE } from "@/lib/legal";

export function SiteHeader() {
  return (
    <header className="border-b border-rule bg-background-deep">
      <div className="page-shell grid grid-cols-2 items-center gap-x-3 gap-y-2 py-5 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:py-6">
        <a
          href={OPERATOR.portfolio}
          target="_blank"
          rel="noopener noreferrer"
          className="col-start-1 row-start-1 flex shrink-0 items-center justify-self-start"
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
        <a
          href="/"
          className="col-span-2 row-start-2 text-center font-display text-2xl font-medium leading-8 md:col-span-1 md:col-start-2 md:row-start-1 md:text-3xl md:leading-9"
        >
          {SERVICE.name}
        </a>
        <a
          href={OPERATOR.toolsIndex}
          className="col-start-2 row-start-1 justify-self-end text-sm text-text-muted transition-colors hover:text-text md:col-start-3"
        >
          Other tools
        </a>
      </div>
    </header>
  );
}
