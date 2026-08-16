import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-white/5 bg-background-deep">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tight text-text"
        >
          QRMint
        </Link>
        <nav aria-label="Primary" className="flex gap-4 text-sm text-text-secondary">
          <Link className="transition-colors hover:text-text" href="/privacy">
            Privacy
          </Link>
          <Link className="transition-colors hover:text-text" href="/terms">
            Terms
          </Link>
        </nav>
      </div>
    </header>
  );
}
