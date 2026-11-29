import type { NextConfig } from "next";

// Static Next HTML still needs script/style 'unsafe-inline' for the framework
// bootstrap. Per-request nonces would force dynamic rendering and break the
// build-once artifact. Production connect-src is 'none': tool routes use
// document navigation only and must not fetch, upload, or open sockets.
// `next dev` must allow same-origin + HMR websockets or the generator client
// never hydrates and the preview stays empty after a valid URL is typed.
const isDev = process.env.NODE_ENV !== "production";

const contentSecurityPolicy = [
  "default-src 'self'",
  isDev
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
    : "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data: blob:",
  isDev ? "connect-src 'self' ws: wss:" : "connect-src 'none'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "media-src 'none'",
  "manifest-src 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Referrer-Policy", value: "no-referrer" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
];

// Production is a static export served straight from Netlify's CDN: no
// server handler, so page views never invoke a function. Production headers
// live in `public/_headers` (copied to `out/_headers`) and must match the
// production values above; tests/unit/static-headers.test.ts checks them.
// `headers()` cannot apply to an export, so it is only used by `next dev`.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  output: "export",
  ...(isDev
    ? {
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
      }
    : {}),
};

export default nextConfig;
