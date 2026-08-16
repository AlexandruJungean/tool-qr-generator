import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-14">
      <h1 className="font-display text-4xl font-semibold tracking-tight">
        Page not found
      </h1>
      <p className="mt-6 text-text-secondary">
        That address is not a QRMint page. The generator is on the home page.
      </p>
      <p className="mt-4">
        <Link className="text-brand underline" href="/">
          Back to the generator
        </Link>
      </p>
    </main>
  );
}
