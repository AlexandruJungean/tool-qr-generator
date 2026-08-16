/* Document navigation only: Next <Link> prefetches over connect-src, which is 'none'. */
/* eslint-disable @next/next/no-html-link-for-pages -- keep tool routes fetch-free */
export function SiteHeader() {
  return (
    <header className="border-b border-white/5 bg-background-deep">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4">
        <a
          href="/"
          className="font-display text-lg font-semibold tracking-tight text-text"
        >
          QRMint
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
