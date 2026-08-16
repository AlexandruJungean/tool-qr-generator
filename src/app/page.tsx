export default function Home() {
  return (
    <main id="main" className="mx-auto w-full max-w-5xl px-4 py-10 sm:py-14">
      <section className="rounded-lg bg-white/[0.03] p-6 sm:p-8">
        <p className="text-sm font-semibold text-brand">Jungean Tools</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-text sm:text-5xl">
          QRMint
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-text-secondary">
          Create a QR code with standards-aware formatting and verification
          guidance.
        </p>
        <p className="mt-4 max-w-2xl text-sm text-text-muted">
          This foundation build establishes the browser-local serializer,
          logo, SVG, and privacy boundaries. The generator editor is not
          available yet. Payload, logo, preview, and export data will stay in
          browser memory and will not be uploaded.
        </p>
      </section>
    </main>
  );
}
