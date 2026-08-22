/* Document navigation only: Next <Link> prefetches over connect-src, which is 'none'. */
/* eslint-disable @next/next/no-html-link-for-pages -- keep tool routes fetch-free */
/* eslint-disable @next/next/no-img-element -- next/image optimization would fetch */
import { OPERATOR } from "@/lib/legal";

export function SiteHeader() {
  return (
    <header className="border-b border-white/5 bg-background-deep">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4">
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
            sizes="160px"
            width={3210}
            height={600}
            alt="Alexandru Jungean"
            className="block h-auto w-40 max-w-full object-contain"
          />
        </a>
        <nav aria-label="Primary" className="flex gap-4 text-sm text-text-secondary">
          <a className="transition-colors hover:text-text" href="/privacy">
            Privacy
          </a>
          <a className="transition-colors hover:text-text" href="/terms">
            Terms
          </a>
        </nav>
      </div>
    </header>
  );
}
