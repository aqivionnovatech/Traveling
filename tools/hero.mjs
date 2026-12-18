// Download a wide hero photo (higher resolution) for the landing page.
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const UA = 'JelajahNusaBuild/1.0 (static site build; local use)';
const API = 'https://commons.wikimedia.org/w/api.php';
const url = API + '?' + new URLSearchParams({
  format: 'json', action: 'query',
  titles: 'File:Kelingking Beach, Nusa Penida.jpg',
  prop: 'imageinfo', iiprop: 'url|size', iiurlwidth: '2600'
});
const res = await fetch(url, { headers: { 'User-Agent': UA } });
const data = await res.json();
const info = Object.values(data.query.pages)[0].imageinfo[0];
console.log('source:', info.thumburl, info.thumbwidth + 'x' + info.thumbheight);
const img = await fetch(info.thumburl, { headers: { 'User-Agent': UA } });
const buf = Buffer.from(await img.arrayBuffer());
await sharp(buf).resize({ width: 2200, withoutEnlargement: true }).jpeg({ quality: 72, progressive: true, mozjpeg: true }).toFile('../assets/images/hero.jpg');
console.log('hero.jpg saved');
