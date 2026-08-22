const ITEMS = [
  {
    question: "Does my content leave this browser?",
    answer:
      "Payloads, logos, previews, and exports stay in browser memory. Tool routes load same-origin bundled assets only. They do not upload your content or call an application API.",
  },
  {
    question: "Which payload types can I encode?",
    answer:
      "URL (http and https only), plain text, email (RFC 6068 mailto), phone (RFC 3966 tel), SMS (RFC 5724 sms), Wi-Fi (the ZXing WIFI dialect), and vCard 4.0.",
  },
  {
    question: "Which logo files are accepted?",
    answer:
      "JPEG, PNG, and WebP. The file signature is checked, size bounds are enforced, and the image is re-encoded in this browser. AVIF and SVG are rejected.",
  },
  {
    question: "What do the warnings mean?",
    answer:
      "Contrast, logo-coverage, small quiet-zone, and transparent-background messages are versioned heuristics. They do not prove that a code will or will not scan.",
  },
  {
    question: "Will the code scan on every phone or print?",
    answer:
      "No QR generator can guarantee a scan in every camera, app, screen, print process, material, or lighting condition. Independent decoder tests reduce known risk; they are not a guarantee.",
  },
] as const;

export function Faq() {
  return (
    <section className="mt-12 max-w-3xl" aria-labelledby="faq-heading">
      <h2
        id="faq-heading"
        className="font-display text-2xl font-semibold text-text"
      >
        Questions
      </h2>
      <div className="mt-4 space-y-2">
        {ITEMS.map((item) => (
          <details
            key={item.question}
            className="rounded-lg bg-white/[0.03] px-4 py-3"
          >
            <summary className="cursor-pointer text-sm font-semibold text-text">
              {item.question}
            </summary>
            <p className="mt-2 text-sm text-text-secondary">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export const FAQ_ITEMS = ITEMS;
