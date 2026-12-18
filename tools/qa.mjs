// Automated QA for JelajahNusa: runs a local static server and drives real Chrome.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve('..');
const PORT = 4173;
const BASE = `http://127.0.0.1:${PORT}`;
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.ico': 'image/x-icon' };

const server = http.createServer(async (req, res) => {
  try {
    const urlPath = decodeURIComponent(new URL(req.url, BASE).pathname);
    let file = path.join(ROOT, urlPath === '/' ? 'index.html' : urlPath);
    const buf = await readFile(file);
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(buf);
  } catch {
    res.writeHead(404); res.end('not found');
  }
});
await new Promise((r) => server.listen(PORT, '127.0.0.1', r));

const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage'] });
let pass = 0, fail = 0;
const issues = [];
function check(name, cond, extra = '') {
  if (cond) { pass++; console.log('  OK  ', name); }
  else { fail++; console.log('  FAIL', name, extra); }
}

async function newPage(width = 1366, height = 900) {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width, height });
  page.on('console', (m) => { if (m.type() === 'error') issues.push('console: ' + m.text() + ' @ ' + page.url()); });
  page.on('pageerror', (e) => issues.push('pageerror: ' + e.message + ' @ ' + page.url()));
  page.on('requestfailed', (r) => { if (r.url().startsWith(BASE)) issues.push('reqfailed: ' + r.url()); });
  page.on('response', (r) => { if (r.url().startsWith(BASE) && r.status() >= 400) issues.push('http ' + r.status() + ': ' + r.url()); });
  return page;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function checkImages(page, label) {
  // Paksa gambar lazy-load di bawah fold ikut dimuat agar pemeriksaan mencakup seluruh halaman.
  await page.evaluate(() => {
    document.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
  });
  await page.waitForFunction(
    () => Array.from(document.images).every((i) => i.complete),
    { timeout: 8000 }
  ).catch(() => {});
  const bad = await page.evaluate(() => Array.from(document.images).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src')));
  check(`${label}: all images loaded`, bad.length === 0, JSON.stringify(bad));
}
async function checkOverflow(page, label) {
  const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  check(`${label}: no horizontal overflow`, o.sw <= o.iw + 1, JSON.stringify(o));
}

/* ---------------- HOME ---------------- */
console.log('\n== HOME (desktop)');
let page = await newPage();
await page.goto(BASE + '/index.html', { waitUntil: 'networkidle0' });
await sleep(400);
check('title unique', (await page.title()).includes('JelajahNusa'));
check('hero headline', await page.$eval('.hero h1', (e) => e.textContent.includes('Temukan Keindahan')));
check('catalog shows 6 initially', (await page.$$('#catalogGrid .destination-card')).length === 6);
check('count text 6 of 12', await page.$eval('#catalogCount', (e) => /6.*12/.test(e.textContent)));
await checkImages(page, 'home');

// load more
await page.click('#catalogLoadMore');
check('load more shows 12', (await page.$$('#catalogGrid .destination-card')).length === 12);
check('load more hidden after all shown', await page.$eval('#catalogFooter', (e) => e.hidden));

// catalog search
await page.type('#catalogSearch', 'bali');
await sleep(150);
check('catalog search "bali" -> 3', (await page.$$('#catalogGrid .destination-card')).length === 3);
await page.$eval('#catalogSearch', (e) => { e.value = ''; e.dispatchEvent(new Event('input', { bubbles: true })); });
await page.click('#catalogCategory .chip[data-category="pantai"]');
await sleep(100);
check('category filter pantai -> 2', (await page.$$('#catalogGrid .destination-card')).length === 2);
await page.click('#catalogReset');
await page.select('#catalogLocation', 'Jawa Timur');
await sleep(100);
check('location filter Jawa Timur -> 3', (await page.$$('#catalogGrid .destination-card')).length === 3);
await page.click('#catalogReset');
await page.select('#catalogSort', 'name-asc');
await sleep(100);
check('sort name A-Z first = Candi Borobudur', await page.$eval('#catalogGrid .destination-card__title', (e) => e.textContent.trim()) === 'Candi Borobudur');
await page.click('#catalogReset');
// empty state
await page.type('#catalogSearch', 'zzz tidak ada');
await sleep(100);
check('empty state visible', await page.$eval('#catalogEmpty', (e) => !e.hidden));
check('grid hidden when empty', await page.$eval('#catalogGrid', (e) => e.hidden));
await page.click('#catalogReset');

// hero live search
await page.type('#heroSearch', 'bali');
await sleep(150);
const sugg = await page.$$eval('#heroSuggestions .search-suggest__item strong', (els) => els.map((e) => e.textContent));
check('hero search "Bali" shows 3 Bali destinations', sugg.length === 3 && sugg.includes('Uluwatu') && sugg.includes('Nusa Penida') && sugg.includes('Ubud'), JSON.stringify(sugg));
await page.$eval('#heroSearch', (e) => { e.value = ''; e.dispatchEvent(new Event('input', { bubbles: true })); });
await page.type('#heroSearch', 'qqqq');
await sleep(120);
check('hero search empty state', await page.$eval('#heroSuggestions', (e) => e.textContent.includes('Tidak ada destinasi')));
await page.$eval('#heroSearch', (e) => { e.value = ''; e.dispatchEvent(new Event('input', { bubbles: true })); });

// favorite from card
await page.click('#catalogGrid .fav-btn');
await sleep(120);
const stored = await page.evaluate(() => localStorage.getItem('jelajahnusa:favorites'));
check('favorite saved to LocalStorage', JSON.parse(stored).length === 1, stored);
check('fav button active', await page.$eval('#catalogGrid .fav-btn', (e) => e.classList.contains('is-active')));
// nav search overlay
await page.click('#navSearchBtn');
await sleep(350);
check('nav search overlay opens', await page.$eval('#navSearch', (e) => e.classList.contains('is-open')));
await page.type('#navSearchInput', 'komodo');
await sleep(150);
check('nav search suggests Komodo', (await page.$$eval('#navSuggestions .search-suggest__item strong', (els) => els.map((e) => e.textContent))).length >= 1);
await page.keyboard.press('Escape');
await sleep(300);
check('nav search closes on Escape', await page.$eval('#navSearch', (e) => !e.classList.contains('is-open')));

// mobile menu on desktop hidden toggle
check('nav toggle hidden on desktop', await page.$eval('#navToggle', (e) => getComputedStyle(e).display === 'none'));

// Favorites page persistence
console.log('\n== FAVORITES');
await page.goto(BASE + '/favorites.html', { waitUntil: 'networkidle0' });
await sleep(250);
check('favorites page shows 1 saved card', (await page.$$('#favoritesGrid .destination-card')).length === 1);
await checkImages(page, 'favorites');
await page.reload({ waitUntil: 'networkidle0' });
await sleep(200);
check('favorite persists after refresh', (await page.$$('#favoritesGrid .destination-card')).length === 1);
await page.click('#favoritesGrid .fav-btn');
await sleep(200);
check('remove favorite -> empty state', await page.$eval('#favoritesGrid', (e) => e.textContent.includes('Belum ada destinasi favorit.')));
check('empty state CTA "Mulai Jelajahi"', await page.$eval('#favoritesGrid', (e) => !!Array.from(e.querySelectorAll('a')).find((a) => a.textContent.trim() === 'Mulai Jelajahi')));

// fresh context empty favorites
const page2 = await newPage();
await page2.goto(BASE + '/favorites.html', { waitUntil: 'networkidle0' });
await sleep(250);
check('fresh visitor sees empty favorites', await page2.$eval('#favoritesGrid', (e) => e.textContent.includes('Belum ada destinasi favorit.')));
await page2.close();

/* ---------------- EXPLORE ---------------- */
console.log('\n== EXPLORE');
await page.goto(BASE + '/explore.html?q=Bali&category=budaya', { waitUntil: 'networkidle0' });
await sleep(300);
check('URL params applied (Bali + budaya -> 2)', (await page.$$('#catalogGrid .destination-card')).length === 2);
check('catalog search input synced from URL', await page.$eval('#catalogSearch', (e) => e.value) === 'Bali');
await page.select('#catalogSort', 'name-asc');
await sleep(150);
check('URL updated after filter change', page.url().includes('sort=name-asc'));
await page.click('#catalogReset');
await sleep(150);
check('reset -> all 12 available, 6 shown', (await page.$$('#catalogGrid .destination-card')).length === 6 && await page.$eval('#catalogCount', (e) => /6.*12/.test(e.textContent)));
check('URL clean after reset', !page.url().includes('?'));
await checkImages(page, 'explore');
await page.goto(BASE + '/explore.html?q=tidakada', { waitUntil: 'networkidle0' });
await sleep(200);
check('explore empty state from URL', await page.$eval('#catalogEmpty', (e) => !e.hidden));

/* ---------------- DETAIL ---------------- */
console.log('\n== DETAIL');
await page.goto(BASE + '/detail.html?slug=labuan-bajo', { waitUntil: 'networkidle0' });
await sleep(300);
check('detail title', (await page.title()).startsWith('Labuan Bajo'));
check('detail h1', await page.$eval('h1', (e) => e.textContent.trim()) === 'Labuan Bajo');
check('gallery has 4 thumbs', (await page.$$('.detail-gallery__thumb')).length === 4);
const srcBefore = await page.$eval('#galleryMain', (e) => e.getAttribute('src'));
await page.click('.detail-gallery__thumb[data-index="1"]');
const srcAfter = await page.$eval('#galleryMain', (e) => e.getAttribute('src'));
check('gallery thumb switches main image', srcBefore !== srcAfter, `${srcBefore} -> ${srcAfter}`);
check('maps link present & valid', await page.$$eval('a[href*="google.com/maps"]', (els) => els.length >= 2 && els.every((a) => a.target === '_blank')));
check('highlights/activities/tips lists present', (await page.$$eval('.detail-list li', (els) => els.length)) >= 9);
check('ticket info shown honestly', await page.$eval('.detail-aside', (e) => e.textContent.includes('Belum tersedia') && e.textContent.includes('belum diverifikasi')));
await page.click('.detail-hero__fav');
await sleep(120);
check('detail favorite toggles on', await page.$eval('.detail-hero__fav', (e) => e.classList.contains('is-active') && e.textContent.includes('Tersimpan')));
await checkImages(page, 'detail');
await page.goto(BASE + '/detail.html?slug=tidak-ada', { waitUntil: 'networkidle0' });
await sleep(200);
check('unknown slug shows not found', await page.$eval('#detailRoot', (e) => e.textContent.includes('tidak ada')));

/* ---------------- ABOUT ---------------- */
console.log('\n== ABOUT');
await page.goto(BASE + '/about.html', { waitUntil: 'networkidle0' });
await sleep(200);
const stats = await page.$$eval('.stats-grid strong', (els) => els.map((e) => e.textContent.trim()));
check('about stats from actual data (12, 6, 6)', stats[0] === '12' && stats[1] === '6' && stats[2] === '6', JSON.stringify(stats));
await checkImages(page, 'about');
check('about has 4 nav links w/o 404', await page.$$eval('.nav__links a', (a) => a.length === 5));

/* ---------------- RESPONSIVE ---------------- */
console.log('\n== RESPONSIVE');
for (const [w, h, label] of [[1080, 800, 'tablet-1080'], [768, 1024, 'tablet-768'], [390, 844, 'mobile-390'], [360, 740, 'mobile-360']]) {
  const p = await newPage(w, h);
  for (const pathName of ['/index.html', '/explore.html', '/favorites.html', '/about.html', '/detail.html?slug=toba'.replace('toba', 'danau-toba')]) {
    await p.goto(BASE + pathName, { waitUntil: 'networkidle0' });
    await sleep(250);
    await checkOverflow(p, `${label} ${pathName}`);
  }
  if (w <= 900) {
    await p.goto(BASE + '/index.html', { waitUntil: 'networkidle0' });
    await sleep(200);
    const cols = await p.$eval('#catalogGrid', (e) => getComputedStyle(e).gridTemplateColumns.split(' ').length);
    if (w <= 640) check(`${label}: destination grid 1 col`, cols === 1, 'cols=' + cols);
    else check(`${label}: destination grid 2 col`, cols === 2, 'cols=' + cols);
    await p.click('#navToggle');
    await sleep(350);
    check(`${label}: mobile menu opens`, await p.$eval('#mobileMenu', (e) => e.classList.contains('is-open')));
    await p.click('#mobileMenu a[href="about.html"]');
    await p.waitForNavigation({ waitUntil: 'networkidle0' }).catch(() => {});
    await sleep(200);
    check(`${label}: mobile nav navigates to about`, p.url().includes('about.html'));
    // search input full width check
    await p.goto(BASE + '/index.html', { waitUntil: 'networkidle0' });
    await sleep(200);
    const sw = await p.$eval('.hero__search-form', (e) => e.getBoundingClientRect().width);
    const parentW = await p.$eval('.hero__search', (e) => e.getBoundingClientRect().width);
    check(`${label}: hero search full width`, Math.abs(sw - parentW) < 2, `${sw} vs ${parentW}`);
  } else {
    await p.goto(BASE + '/explore.html', { waitUntil: 'networkidle0' });
    await sleep(250);
    const cols = await p.$eval('#catalogGrid', (e) => getComputedStyle(e).gridTemplateColumns.split(' ').length);
    if (w > 1024) check(`${label}: destination grid 3 col`, cols === 3, 'cols=' + cols);
    else check(`${label}: destination grid 2 col (tablet)`, cols === 2, 'cols=' + cols);
  }
  await p.close();
}

console.log('\n===== SUMMARY =====');
console.log('passed:', pass, 'failed:', fail);
console.log('console/network issues:', issues.length);
issues.forEach((i) => console.log('  !', i));
await browser.close();
server.close();
process.exit(fail || issues.length ? 1 : 0);
