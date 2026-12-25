#!/usr/bin/env node
// Local: node scripts/check-readme-sponsors.mjs
// After pushing: node scripts/check-readme-sponsors.mjs --remote [--ref main]
// Remote checks fetch actual image sources; relative paths use GitHub rendering rules.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
let remote = false;
let ref = "main";
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--remote") remote = true;
  else if (args[i] === "--ref" && args[i + 1]) ref = args[++i];
  else throw new Error(`Unknown or incomplete argument: ${args[i]}`);
}
assert.match(ref, /^[a-zA-Z0-9._/-]+$/, "Invalid Git ref");

const expected = {
  "README.md": ["assets/sponsors/modelgo-zh.jpg", "assets/sponsors/astraflow.jpg"],
  "README.en.md": ["assets/sponsors/modelgo-en.jpg"],
};
const checks = [];
for (const [readme, expectedImages] of Object.entries(expected)) {
  const markdown = readFileSync(resolve(root, readme), "utf8");
  const start = markdown.search(/^## ❤️ /m);
  assert.ok(start >= 0, `${readme}: sponsors section missing`);
  const section = markdown.slice(start).split(/\n## /)[0];
  const images = [...section.matchAll(/<img\b[^>]*>/gi)];
  assert.equal(images.length, expectedImages.length, `${readme}: unexpected image count`);
  const paths = [];
  for (const [tag] of images) {
    const attrs = Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)]
      .map(([, name, value]) => [name.toLowerCase(), value]));
    assert.ok(attrs.alt?.trim(), `${readme}: image alt text missing`);
    assert.ok(attrs.width, `${readme}: image width missing`);
    const pinned = attrs.src?.match(/^https:\/\/raw\.githubusercontent\.com\/jnMetaCode\/agency-orchestrator\/([a-f0-9]{40})\/(assets\/sponsors\/[^?#]+)(?:\?version=\d+)?$/);
    assert.ok(pinned || attrs.src?.startsWith("./assets/sponsors/"), `${readme}: use repository assets or a pinned repository image`);
    const path = pinned ? pinned[2] : attrs.src.slice(2);
    const absolute = resolve(root, path);
    assert.ok(absolute.startsWith(`${root}${sep}`), `${readme}: path escapes repository`);
    const bytes = readFileSync(absolute);
    assert.ok(bytes.length > 1000 && bytes.length < 300_000, `${path}: unexpected file size`);
    const png = bytes.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex"));
    const jpeg = bytes.readUInt16BE(0) === 0xffd8;
    assert.ok(png || jpeg, `${path}: unsupported or invalid image`);
    if (jpeg) assert.equal(bytes.readUInt16BE(bytes.length - 2), 0xffd9, `${path}: truncated JPEG`);
    if (png) assert.ok(bytes.subarray(-12).equals(Buffer.from("0000000049454e44ae426082", "hex")), `${path}: truncated PNG`);
    paths.push(path);
    checks.push({ path, bytes, source: pinned ? attrs.src : null });
    console.log(`PASS local ${readme}: ${path} (${bytes.length} bytes)`);
  }
  assert.deepEqual(paths, expectedImages, `${readme}: sponsor assets changed unexpectedly`);
  assert.ok(!section.includes("github.com/user-attachments/"), `${readme}: fragile attachment URL`);
}

if (remote) {
  for (const { path, bytes, source } of checks) {
    const url = source || `https://github.com/jnMetaCode/agency-orchestrator/raw/${ref}/${path}`;
    const downloaded = execFileSync("curl", [
      "--fail", "--silent", "--show-error", "--location",
      "--retry", "2", "--connect-timeout", "10", "--max-time", "20", url,
    ], { maxBuffer: 2_000_000, timeout: 70_000 });
    assert.ok(downloaded.equals(bytes), `${path}: remote bytes differ from local image`);
    console.log(`PASS remote ${url} (${downloaded.length} matching bytes)`);
  }
}
console.log(`Sponsor image checks passed${remote ? ` (remote ref: ${ref})` : " (local only)"}.`);
