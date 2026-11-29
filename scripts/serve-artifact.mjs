// Serves the static export in `out/` the way Netlify does: clean URLs,
// `404.html`, and headers from `out/_headers`. Used by `npm start` and e2e.
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";

const root = path.resolve(process.cwd(), process.env.ARTIFACT_DIR ?? "out");
const args = process.argv.slice(2);
function arg(name, fallback) {
  const index = args.indexOf(`--${name}`);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
}
const host = arg("hostname", process.env.HOST ?? "127.0.0.1");
const port = Number(arg("port", process.env.PORT ?? 4173));

const MIME = new Map([
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".txt", "text/plain; charset=utf-8"],
  [".xml", "application/xml; charset=utf-8"],
  [".woff2", "font/woff2"],
  [".ico", "image/x-icon"],
  [".png", "image/png"],
  [".webp", "image/webp"],
  [".svg", "image/svg+xml"],
]);

if (!existsSync(root)) {
  console.error(`Artifact directory missing: ${root}. Run npm run build first.`);
  process.exit(1);
}

function parseHeaders(source) {
  const rules = [];
  let current = null;
  for (const raw of source.split(/\r?\n/)) {
    if (!raw.trim() || raw.trimStart().startsWith("#")) continue;
    if (!/^\s/.test(raw)) {
      current = { pattern: raw.trim(), headers: {} };
      rules.push(current);
      continue;
    }
    const match = raw.trim().match(/^([^:]+):\s*(.*)$/);
    if (current && match) current.headers[match[1]] = match[2];
  }
  return rules;
}

function matches(pattern, urlPath) {
  if (pattern.endsWith("*")) return urlPath.startsWith(pattern.slice(0, -1));
  return urlPath === pattern;
}

const headersFile = path.join(root, "_headers");
const rules = existsSync(headersFile) ? parseHeaders(readFileSync(headersFile, "utf8")) : [];

function file(candidate) {
  return existsSync(candidate) && statSync(candidate).isFile() ? candidate : null;
}

function resolve(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    return null;
  }
  const resolved = path.resolve(root, path.normalize(decoded).replace(/^[/\\]+/, ""));
  if (resolved !== root && !resolved.startsWith(root + path.sep)) return null;
  if (path.basename(resolved) === "_headers") return null;
  return file(resolved) ?? file(`${resolved}.html`) ?? file(path.join(resolved, "index.html"));
}

createServer((request, response) => {
  const urlPath = new URL(request.url ?? "/", `http://${host}`).pathname;
  const found = resolve(urlPath);
  const target = found ?? resolve("/404.html");
  const headers = { "Content-Type": MIME.get(path.extname(target ?? "")) ?? "application/octet-stream" };
  for (const rule of rules) {
    if (matches(rule.pattern, urlPath)) Object.assign(headers, rule.headers);
  }
  if (!target) {
    response.writeHead(404, { ...headers, "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }
  response.writeHead(found ? 200 : 404, headers);
  if (request.method === "HEAD") {
    response.end();
    return;
  }
  createReadStream(target).pipe(response);
}).listen(port, host, () => {
  console.log(`Serving ${root} at http://${host}:${port}`);
});
