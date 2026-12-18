// One-off build helper: download destination photos from Wikimedia Commons.
// Uses Wikipedia article images + Commons categories. Retries on HTTP 429.
// Usage: node tools/fetch-images.mjs [slug ...]
import { writeFile, mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const UA = 'JelajahNusaBuild/1.0 (static site build; local use)';
const OUT = path.resolve('assets/images');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// slug -> { wiki: en.wikipedia titles, cats: Commons categories, need, key: words to prefer }
const PLAN = {
  'nusa-penida': { wiki: ['Nusa Penida'], cats: ['Kelingking Beach'], need: 4, key: ['kelingking', 'penida'] },
  'uluwatu': { wiki: ['Uluwatu Temple'], cats: ['Pura Luhur Uluwatu'], need: 4, key: ['uluwatu', 'pura'] },
  'ubud': { wiki: ['Ubud', 'Tegallalang'], cats: ['Ubud'], need: 4, key: ['ubud', 'tegal', 'rice', 'saraswati', 'palace', 'puri'] },
  'gunung-bromo': { wiki: ['Mount Bromo'], cats: ['Mount Bromo'], need: 4, key: ['bromo'] },
  'kawah-ijen': { wiki: ['Ijen'], cats: ['Ijen'], need: 4, key: ['kawah', 'ijen', 'crater'] },
  'candi-borobudur': { wiki: ['Borobudur'], cats: ['Borobudur'], need: 4, key: ['borobudur'] },
  'raja-ampat': { wiki: ['Raja Ampat Islands'], cats: ['Raja Ampat Regency'], need: 4, key: ['raja', 'ampat', 'piaynemo', 'wayag'] },
  'labuan-bajo': { wiki: ['Labuan Bajo'], cats: ['Labuan Bajo'], need: 4, key: ['labuan', 'bajo', 'port', 'boat'] },
  'danau-toba': { wiki: ['Lake Toba'], cats: ['Lake Toba'], need: 4, key: ['toba'] },
  'taman-nasional-komodo': { wiki: ['Komodo National Park', 'Padar, East Nusa Tenggara'], cats: ['Komodo National Park'], need: 4, key: ['padar', 'komodo', 'flores', 'gili'] },
  'tumpak-sewu': { wiki: ['Tumpak Sewu'], cats: ['Tumpak Sewu Waterfall'], need: 4, key: ['tumpak', 'sewu', 'waterfall'] },
  'pantai-pink': { wiki: ['Pink Beach, Komodo'], cats: ['Pink Beach, Komodo'], need: 4, key: ['pink', 'komodo', 'beach'] },
};

const BAD = /(map|logo|construction|diagram|sign\b|chart|plan|poster|stamp|banknote|coin|\.svg|\.pdf|\.tif|icon|flag|graph|coat of arms|locator|locmap|screenshot|panoramio.*map|bombing|painting|drawing|annette|seahorse|diver|snorkel|people|woman|man\b)/i;

async function getJSON(url) {
  for (let attempt = 0; attempt < 6; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.status === 429 || res.status >= 500) {
      const wait = 4000 * (attempt + 1);
      console.log(`  .. rate limited (${res.status}), wait ${wait}ms`);
      await sleep(wait);
      continue;
    }
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  }
  throw new Error('HTTP 429 retries exhausted');
}

const commons = async (params) => getJSON('https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({ format: 'json', ...params }));
const wiki = async (params) => getJSON('https://en.wikipedia.org/w/api.php?' + new URLSearchParams({ format: 'json', ...params }));

async function wikiImages(title) {
  const d = await wiki({ action: 'query', titles: title, prop: 'images', imlimit: '40', redirects: '1' });
  const page = Object.values(d?.query?.pages ?? {})[0];
  return (page?.images ?? []).map((i) => i.title).filter((t) => t.startsWith('File:'));
}

async function catFiles(cat) {
  const d = await commons({ action: 'query', list: 'categorymembers', cmtitle: 'Category:' + cat, cmtype: 'file', cmlimit: '50' });
  return (d?.query?.categorymembers ?? []).map((x) => x.title).filter((t) => t.startsWith('File:'));
}

async function imageInfo(titles) {
  const out = [];
  for (let i = 0; i < titles.length; i += 40) {
    const chunk = titles.slice(i, i + 40);
    const d = await commons({ action: 'query', titles: chunk.join('|'), prop: 'imageinfo', iiprop: 'url|size|mime', iiurlwidth: '1600' });
    for (const p of Object.values(d?.query?.pages ?? {})) {
      const info = p.imageinfo?.[0];
      if (info) out.push({ title: p.title, info });
    }
    await sleep(700);
  }
  return out;
}

async function download(url, dest) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.status === 429) { await sleep(5000 * (attempt + 1)); continue; }
    if (!res.ok) throw new Error('download ' + res.status);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 20000) throw new Error('file too small');
    if (buf[0] !== 0xff || buf[1] !== 0xd8) throw new Error('not a jpeg');
    await writeFile(dest, buf);
    return buf.length;
  }
  throw new Error('download 429 retries exhausted');
}

const only = process.argv.slice(2);
let credits = {};
try { credits = JSON.parse(await readFile('tools/image-credits.json', 'utf8')); } catch { /* fresh */ }
await mkdir(OUT, { recursive: true });

for (const [slug, cfg] of Object.entries(PLAN)) {
  if (only.length && !only.includes(slug)) continue;
  console.log('\n==', slug);
  const ordered = [];
  const push = (t) => { if (t && !ordered.includes(t)) ordered.push(t); };
  for (const w of cfg.wiki) {
    try { (await wikiImages(w)).forEach(push); } catch (e) { console.log('  ! wiki', w, e.message); }
    await sleep(600);
  }
  for (const c of cfg.cats) {
    try { (await catFiles(c)).forEach(push); } catch (e) { console.log('  ! cat', c, e.message); }
    await sleep(600);
  }
  let infos = [];
  try { infos = await imageInfo(ordered); } catch (e) { console.log('  ! imageinfo', e.message); }
  let candidates = infos
    .filter((p) => p.info.mime === 'image/jpeg' && p.info.width >= 1200 && p.info.width >= p.info.height * 1.2 && p.info.width <= p.info.height * 2.3)
    .filter((p) => !BAD.test(p.title) && !BAD.test(decodeURIComponent(p.info.url)));
  // score by preferred keywords, then order index
  candidates.sort((a, b) => {
    const sa = cfg.key.reduce((n, k) => n + (a.title.toLowerCase().includes(k) ? 1 : 0), 0);
    const sb = cfg.key.reduce((n, k) => n + (b.title.toLowerCase().includes(k) ? 1 : 0), 0);
    if (sb !== sa) return sb - sa;
    return ordered.indexOf(a.title) - ordered.indexOf(b.title);
  });
  const chosen = [];
  let i = 1;
  for (const c of candidates) {
    if (i > cfg.need) break;
    try {
      const size = await download(c.info.thumburl || c.info.url, path.join(OUT, `${slug}-${i}.jpg`));
      chosen.push({ file: `${slug}-${i}.jpg`, title: c.title, dim: `${c.info.width}x${c.info.height}`, kb: Math.round(size / 1024) });
      console.log('   ', `${slug}-${i}.jpg`, '|', `${c.info.width}x${c.info.height}`, '|', Math.round(size / 1024) + 'KB', '|', c.title);
      i++;
    } catch (e) { console.log('  ! skip', c.title, e.message); }
    await sleep(400);
  }
  credits[slug] = chosen;
  console.log(slug, '->', chosen.length, 'photos');
}
await writeFile('tools/image-credits.json', JSON.stringify(credits, null, 2));
console.log('\ndone');
