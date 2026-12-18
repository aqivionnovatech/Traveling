// check candidate commons categories
const UA = 'JelajahNusaBuild/1.0 (static site build; local use)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cats = process.argv.slice(2);
for (const c of cats) {
  const url = 'https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({ format: 'json', action: 'query', list: 'categorymembers', cmtitle: 'Category:' + c, cmtype: 'file', cmlimit: '6' });
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!res.ok) { console.log(c, '-> HTTP', res.status); await sleep(2000); continue; }
    const d = await res.json();
    const m = (d?.query?.categorymembers ?? []).map((x) => x.title);
    console.log(c, '->', m.length ? m.length + ' files' : 'EMPTY', '|', m.slice(0, 4).join(' ; '));
  } catch (e) { console.log(c, 'ERR', e.message); }
  await sleep(900);
}
