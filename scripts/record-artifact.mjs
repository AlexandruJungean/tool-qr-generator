import { createHash } from "node:crypto";
import { createWriteStream } from "node:fs";
import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative } from "node:path";

const root = process.cwd();

async function hashFile(path) {
  const hash = createHash("sha256");
  hash.update(await readFile(path));
  return hash.digest("hex");
}

async function hashTree(directory) {
  const hash = createHash("sha256");
  async function walk(current) {
    const entries = (await readdir(current, { withFileTypes: true })).sort(
      (left, right) => left.name.localeCompare(right.name),
    );
    for (const entry of entries) {
      const full = join(current, entry.name);
      const rel = relative(directory, full).replaceAll("\\", "/");
      hash.update(rel);
      if (entry.isDirectory()) {
        await walk(full);
      } else {
        hash.update(await readFile(full));
      }
    }
  }
  await walk(directory);
  return hash.digest("hex");
}

const nextDir = join(root, ".next");
const lockfile = join(root, "package-lock.json");
const record = {
  recordedAt: new Date().toISOString(),
  node: process.version,
  lockfileSha256: await hashFile(lockfile),
  nextArtifactSha256: (await stat(nextDir).catch(() => null))
    ? await hashTree(nextDir)
    : null,
};

const output = join(root, "docs", "ARTIFACT-LOCAL.json");
const json = `${JSON.stringify(record, null, 2)}\n`;
await new Promise((resolve, reject) => {
  const stream = createWriteStream(output);
  stream.on("error", reject);
  stream.on("finish", resolve);
  stream.end(json);
});
process.stdout.write(json);
