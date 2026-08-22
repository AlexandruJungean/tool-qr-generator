import { FOOTER_LEGAL_LINKS } from "@/lib/legal";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background-deep">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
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
        <nav
          aria-label="Legal"
          className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-text-muted"
        >
          {FOOTER_LEGAL_LINKS.map((item) => (
            <a
              key={item.href}
              className="transition-colors hover:text-text"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
