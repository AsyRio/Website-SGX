// Dijalankan sekali di laptop pengurus: unduh gambar petarung dari tekken.com/fighters,
// ubah ke WebP lebar 600 px, simpan di public/characters/. Bukan bagian job harian.
// Gambar adalah materi berhak cipta Bandai Namco; hapus bila diminta.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public", "characters");
const HEADERS = { "User-Agent": "sgx-player-catalog" };

const key = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

async function get(url) {
  const response = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(90_000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}: ${url}`);
  return response;
}

const characters = JSON.parse(await readFile(path.join(ROOT, "data", "characters.json"), "utf8"));
const html = await (await get("https://tekken.com/fighters")).text();

const fighters = new Map();
const pattern = /thumbnail__image" style="[^"]*?url\((https:\/\/[^)]+)\)[\s\S]*?thumbnail__title"[^>]*>([^<]+)</g;
for (const [, url, name] of html.matchAll(pattern)) fighters.set(key(name), url);
console.log(`${fighters.size} petarung ditemukan`);

await mkdir(OUT, { recursive: true });
const index = {};
const missing = [];
for (const { name, slug } of characters) {
  const url = fighters.get(key(name));
  if (!url) {
    missing.push(name);
    continue;
  }
  const original = Buffer.from(await (await get(url)).arrayBuffer());
  await sharp(original).resize({ width: 600, withoutEnlargement: true }).webp({ quality: 80 })
    .toFile(path.join(OUT, `${slug}.webp`));
  index[slug] = `/characters/${slug}.webp`;
  await new Promise((resolve) => setTimeout(resolve, 500));
}
await writeFile(path.join(OUT, "index.json"), JSON.stringify(index, null, 2) + "\n");
console.log(`${Object.keys(index).length}/${characters.length} gambar tersimpan`);
if (missing.length) {
  console.error(`Tidak ditemukan: ${missing.join(", ")}`);
  process.exitCode = 1;
}
