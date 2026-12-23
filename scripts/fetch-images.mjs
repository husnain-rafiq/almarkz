// Downloads the curated Unsplash photos once and stores optimised WebP copies in /public/images.
// Usage: node scripts/fetch-images.mjs          (only fetches keys whose .webp is missing)
//        node scripts/fetch-images.mjs --all    (re-downloads everything in scripts/images.map)
import fs from 'node:fs'; import sharp from 'sharp';
const all = process.argv.includes('--all');
const lines = fs.readFileSync(new URL('./images.map', import.meta.url), 'utf8').trim().split('\n').filter((l) => l.trim() && !l.startsWith('#'));
const metaPath = 'src/content/image-meta.json';
const prev = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, 'utf8')) : {};
const out = { ...prev }; // keeps entries that are not from Unsplash
for (const line of lines) {
  const [key, id, w = '1600'] = line.trim().split(/\s+/);
  const file = `public/images/${key}.webp`;
  if (!all && fs.existsSync(file) && prev[key]) { out[key] = prev[key]; continue; }
  const url = `https://images.unsplash.com/photo-${id}?w=${w}&q=80&fm=jpg&fit=max`;
  const res = await fetch(url); if (!res.ok) throw new Error(`${key}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const info = await sharp(buf).webp({ quality: 68 }).toFile(file);
  out[key] = { w: info.width, h: info.height, license: 'Unsplash License', source: `https://unsplash.com/photos/${id}` };
  console.log(key, info.width, info.height, Math.round(info.size / 1024) + 'KB');
}
fs.writeFileSync(metaPath, JSON.stringify(out, null, 1) + '\n');
