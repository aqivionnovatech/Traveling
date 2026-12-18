// One-off: resize + recompress downloaded destination photos.
import sharp from 'sharp';
import { readdir, stat, rename } from 'node:fs/promises';
import path from 'node:path';

const DIR = path.resolve('..', 'assets/images');
const files = (await readdir(DIR)).filter((f) => /\.jpe?g$/i.test(f));
let before = 0, after = 0;
for (const f of files) {
  const src = path.join(DIR, f);
  const tmp = src + '.tmp.jpg';
  const s0 = await stat(src);
  await sharp(src).rotate().resize({ width: 1400, withoutEnlargement: true }).jpeg({ quality: 76, progressive: true, mozjpeg: true }).toFile(tmp);
  const s1 = await stat(tmp);
  await rename(tmp, src);
  before += s0.size; after += s1.size;
  console.log(f, Math.round(s0.size / 1024) + 'KB ->', Math.round(s1.size / 1024) + 'KB');
}
console.log('TOTAL', Math.round(before / 1024) + 'KB ->', Math.round(after / 1024) + 'KB');
