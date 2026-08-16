import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background-deep">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-text-muted">
          Developed by{" "}
          <a
            href="https://alexjungean.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-text"
          >
            Alexandru Jungean
          </a>
        </p>
        <nav aria-label="Legal" className="flex gap-4 text-xs text-text-muted">
          <Link className="transition-colors hover:text-text" href="/privacy">
            Privacy
          </Link>
          <Link className="transition-colors hover:text-text" href="/terms">
            Terms
          </Link>
        </nav>
      </div>
    </footer>
  );
}
