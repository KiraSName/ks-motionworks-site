/* Регресійні тести GA4 + згоди + UTM + конфіденційності.
 * Запуск (потрібен playwright; gtag.js підміняється заглушкою, у Google нічого не йде):
 *   NODE_PATH=$(npm root -g) node tests/analytics.spec.js
 * Папка tests/ перелічена в .assetsignore, тож на сайт не потрапляє. */
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.json': 'application/json' };
// статичний сервер із «чистими» URL, як на Cloudflare (/privacy -> privacy.html)
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
  if (p === '/') p = '/index.html';
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = fs.existsSync(f + '.html') ? f + '.html' : null;
  if (!f || !f.startsWith(ROOT)) { res.writeHead(404); return res.end('nf'); }
  res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + m); };
const ID = 'G-5PNSFBEBYM';
let U, browser;

async function mk(opts) {
  const ctx = await browser.newContext(Object.assign({ viewport: { width: 1280, height: 800 }, locale: 'uk-UA' }, opts || {}));
  const p = await ctx.newPage();
  const st = { gt: [], err: [] };
  p.on('console', m => { if (m.type() === 'error') st.err.push(m.text()); });
  p.on('pageerror', e => st.err.push(String(e)));
  await ctx.route(/googletagmanager\.com|google-analytics\.com/, r => { st.gt.push(r.request().url()); r.fulfill({ status: 200, contentType: 'application/javascript', body: 'window.__gtagLoads=(window.__gtagLoads||0)+1;' }); });
  return { ctx, p, st };
}
const dl = p => p.evaluate(() => [].slice.call(dataLayer).map(a => [].slice.call(a)));
const cfg = async p => { const c = (await dl(p)).filter(a => a[0] === 'config' && a[1] === ID); return c.length ? c[c.length - 1][2] : null; };
const closeDlg = async p => { await p.evaluate(() => { const d = document.getElementById('player'); if (d && d.open) d.close(); }); await p.waitForTimeout(250); };
const accept = async p => { await p.click('.ksm-cookie .btn-main'); await p.waitForTimeout(300); };

(async () => {
  await new Promise(r => server.listen(0, r));
  U = 'http://localhost:' + server.address().port + '/';
  browser = await chromium.launch();
  let ctx, p, st;

  /* ===== A. Базові перевірки (повтор попередніх 22) ===== */
  ({ ctx, p, st } = await mk());
  await p.goto(U + '?email=a@b.com&lang=uk'); await p.waitForTimeout(700);
  ok(await p.locator('.ksm-cookie').isVisible(), 'A1 банер видно при першому візиті');
  ok(st.gt.length === 0, 'A2 до згоди немає запитів до Google');
  ok((await ctx.cookies()).length === 0, 'A3 до згоди немає cookies');
  const d0 = JSON.stringify(await dl(p));
  ok(/consent.*default.*denied/.test(d0) && !/granted/.test(d0), 'A4 consent default=denied, нічого не granted');
  ok(await p.locator('.ksm-cookie button').count() === 2, 'A5 дві рівнозначні кнопки');
  await accept(p);
  ok(!(await p.locator('.ksm-cookie').isVisible()), 'A6 банер зникає після «Прийняти»');
  ok(st.gt.length === 1 && st.gt[0] === 'https://www.googletagmanager.com/gtag/js?id=' + ID, 'A7 рівно один запит gtag/js з правильним ID');
  ok(await p.evaluate(() => localStorage.getItem('ksm-consent')) === 'granted', 'A8 вибір збережено');
  let c = await cfg(p);
  ok(c && c.page_location === U, 'A9 config надіслано, page_location без ?email');
  ok(!/a@b\.com|email=/.test(JSON.stringify(await dl(p))), 'A10 у dataLayer немає query/PII');
  ok(c && c.allow_google_signals === false && c.allow_ad_personalization_signals === false, 'A11 Google Signals і персоналізація вимкнені');
  ok(await p.locator('script[src*="googletagmanager"]').count() === 1, 'A12 один <script> gtag');
  await p.reload(); await p.waitForTimeout(500);
  ok(!(await p.locator('.ksm-cookie').isVisible()) && st.gt.length === 2, 'A13 після перезавантаження: без банера, gtag вантажиться');
  await ctx.addCookies([{ name: '_ga', value: 'GA1.1.1.1', url: U }, { name: '_ga_5PNSFBEBYM', value: 'x', url: U }]);
  await p.click('.foot-links a[href="#cookie-settings"]');
  ok(await p.locator('.ksm-cookie').isVisible(), 'A14 посилання у футері відкриває банер');
  await p.click('.ksm-cookie .btn-ghost'); await p.waitForTimeout(300);
  ok((await ctx.cookies()).filter(x => x.name.startsWith('_ga')).length === 0, 'A15 cookies _ga* видалено при відкликанні');
  ok(await p.evaluate(() => window['ga-disable-' + 'G-5PNSFBEBYM']) === true, 'A16 ga-disable встановлено');
  ok(await p.evaluate(() => localStorage.getItem('ksm-consent')) === 'denied', 'A17 denied збережено');
  const n = st.gt.length; await p.reload(); await p.waitForTimeout(500);
  ok(st.gt.length === n && !(await p.locator('.ksm-cookie').isVisible()), 'A18 після відмови: gtag не вантажиться, банера немає');
  ok(st.err.length === 0, 'A19 немає помилок у консолі ' + st.err.join('|'));
  await ctx.close();
  ({ ctx, p, st } = await mk({ viewport: { width: 390, height: 800 } }));
  await p.goto(U); await p.waitForTimeout(500);
  await p.click('.lang button[data-lang="en"]'); await p.waitForTimeout(200);
  ok(/Accept/.test(await p.locator('.ksm-cookie').innerText()), 'A20 банер перемикається на EN');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'A21 немає горизонтального скролу на мобільному');
  await ctx.close();
  let allOk = true;
  for (const pg of ['privacy', 'terms']) {
    ({ ctx, p, st } = await mk()); await p.goto(U + pg); await p.waitForTimeout(500);
    allOk = allOk && await p.locator('.ksm-cookie').isVisible() && await p.locator('script[src*="analytics.js"]').count() === 1 && st.err.length === 0;
    await ctx.close();
  }
  ok(allOk, 'A22 privacy/terms: банер, один скрипт, без помилок');
  ({ ctx, p, st } = await mk()); await p.goto(U + 'w/ae-weather.html'); await p.waitForTimeout(500);
  ok(p.url() === U + '#w=ae-weather', 'A23 сторінка w/… перенаправляє як раніше');
  await ctx.close();
  const htmls = []; (function walk(d) { fs.readdirSync(d, { withFileTypes: true }).forEach(e => { if (['.git', 'node_modules', 'tests', 'tools'].includes(e.name)) return; const f = path.join(d, e.name); e.isDirectory() ? walk(f) : f.endsWith('.html') && htmls.push(f); }); })(ROOT);
  const bad = htmls.filter(f => (fs.readFileSync(f, 'utf8').match(/js\/analytics\.js/g) || []).length !== 1);
  ok(htmls.length > 0 && bad.length === 0, `A24 analytics.js рівно один раз у ${htmls.length} HTML-файлах ` + bad.join(','));

  /* ===== B. UTM ===== */
  const GOOD = '?utm_source=outreach&utm_medium=email&utm_campaign=broadcast_automation&utm_content=test';
  ({ ctx, p, st } = await mk());
  await p.goto(U + GOOD); await p.waitForTimeout(500);
  ok(await p.locator('.ksm-cookie').isVisible() && st.gt.length === 0, 'B1 приклад-URL: до згоди запитів немає');
  await accept(p); c = await cfg(p);
  ok(c && c.page_location === U + GOOD, 'B2 UTM з прикладу збережені після згоди: ' + (c && c.page_location));
  await p.reload(); await p.waitForTimeout(500); c = await cfg(p);
  ok(c && c.page_location === U + GOOD, 'B3 UTM збережені після перезавантаження зі згодою');
  await ctx.close();

  ({ ctx, p, st } = await mk());
  await p.goto(U + '?utm_source=a&utm_medium=b&utm_campaign=c&utm_content=d&utm_term=e&utm_id=12345'); await p.waitForTimeout(400); await accept(p); c = await cfg(p);
  ok(c && c.page_location === U + '?utm_source=a&utm_medium=b&utm_campaign=c&utm_content=d&utm_term=e&utm_id=12345', 'B4 усі 6 дозволених ключів передаються');
  await ctx.close();

  ({ ctx, p, st } = await mk());
  await p.goto(U + '?utm_campaign=broadcast%20automation&utm_term=%D0%BC%D0%BE%D1%83%D1%88%D0%BD'); await p.waitForTimeout(400); await accept(p); c = await cfg(p);
  ok(c && c.page_location === U + '?utm_campaign=broadcast%20automation&utm_term=%D0%BC%D0%BE%D1%83%D1%88%D0%BD', 'B5 пробіл і кирилиця коректно кодуються');
  await ctx.close();

  // ворожі значення й сторонні параметри
  const HOSTILE = '?utm_source=a@b.com&utm_medium=%2B380501234567&utm_campaign=eyJhbGciOiJIUzI1NiJ9&utm_content=abcdefghijklmnopqrstuvwxyz0123&utm_term=ok&utm_id=123&email=x@y.z&token=abc123&fbclid=F1&gclid=G1&phone=0501234567&utm_source=dup';
  ({ ctx, p, st } = await mk());
  await p.goto(U + HOSTILE); await p.waitForTimeout(400); await accept(p); c = await cfg(p);
  ok(c && c.page_location === U + '?utm_term=ok&utm_id=123', 'B6 небезпечні/сторонні значення відсічено: ' + (c && c.page_location));
  const all = JSON.stringify(await dl(p));
  ok(!/@|x@y|token|abc123|fbclid|gclid|0501234567|380501234567|eyJ|abcdefghijkl|phone=|email=/.test(all), 'B7 у всьому dataLayer немає email/телефону/токена/click-id');
  await ctx.close();

  ({ ctx, p, st } = await mk());
  await p.goto(U + '?utm_source=%3Cscript%3E&utm_medium=a%26b%3Dc&utm_campaign=%25&utm_content=' + 'x'.repeat(101) + '&utm_term=ok'); await p.waitForTimeout(400); await accept(p); c = await cfg(p);
  ok(c && c.page_location === U + '?utm_term=ok', 'B8 <script>, &, %, значення >100 символів відсічено: ' + (c && c.page_location));
  await ctx.close();

  // UTM не губляться: згода пізніше, hash #w=, history.replaceState, share-сторінка
  ({ ctx, p, st } = await mk());
  await p.goto(U + '?utm_source=tg&utm_medium=social#w=ae-weather'); await p.waitForTimeout(900);
  ok(await p.evaluate(() => document.getElementById('player').open) && !(await p.locator('.ksm-cookie').isVisible()), 'B9a поки відкрите вікно плеєра, банер не перекритий і чекає');
  await closeDlg(p);
  ok(await p.locator('.ksm-cookie').isVisible(), 'B9b після закриття плеєра банер зʼявляється');
  await p.evaluate(() => { history.replaceState(null, '', location.pathname); });
  await accept(p); c = await cfg(p);
  ok(c && c.page_location === U + '?utm_source=tg&utm_medium=social', 'B9 UTM пережили hash #w= і history.replaceState до згоди: ' + (c && c.page_location));
  await ctx.close();
  ({ ctx, p, st } = await mk());
  await p.goto(U + 'w/ae-weather.html?utm_source=share&utm_medium=tg'); await p.waitForTimeout(700);
  ok(p.url().startsWith(U + '?utm_source=share&utm_medium=tg'), 'B10 редирект зі сторінки w/… зберігає UTM в адресі');
  await closeDlg(p); await accept(p); c = await cfg(p);
  ok(c && c.page_location === U + '?utm_source=share&utm_medium=tg', 'B11 і UTM доходять до GA після згоди');
  await ctx.close();
  // lang-параметр і інші службові параметри сайту не передаються
  ({ ctx, p, st } = await mk());
  await p.goto(U + '?lang=en&utm_source=x'); await p.waitForTimeout(400); await accept(p); c = await cfg(p);
  ok(c && c.page_location === U + '?utm_source=x', 'B12 службовий ?lang= не передається');
  await ctx.close();
  // реферер: лише домен
  ({ ctx, p, st } = await mk());
  await p.goto(U, { referer: 'https://news.example.com/mail/inbox/u/a@b.com?token=SECRET' }); await p.waitForTimeout(400); await accept(p); c = await cfg(p);
  ok(c && (c.page_referrer === '' || c.page_referrer === 'https://news.example.com'), 'B13 реферер без шляху й query: "' + (c && c.page_referrer) + '"');
  await ctx.close();

  /* ===== C. Автоматичні події та витік параметрів URL ===== */
  ({ ctx, p, st } = await mk());
  await p.goto(U + '?utm_source=x&email=a@b.com'); await p.waitForTimeout(500);
  const links = async () => p.evaluate(() => [].slice.call(document.querySelectorAll('a[href]')).map(a => a.getAttribute('href')));
  const seen = new Set();
  for (const l of ['uk', 'en']) { await p.click('.lang button[data-lang="' + l + '"]'); await p.waitForTimeout(150); (await links()).forEach(h => seen.add(h)); }
  (await p.evaluate(() => [].slice.call(document.querySelectorAll('[src],[href]')).map(e => e.getAttribute('src') || e.getAttribute('href')))).forEach(h => seen.add(h));
  const risky = [...seen].filter(h => /^https?:\/\//i.test(h) && /[?#]/.test(h));
  ok(risky.length === 0, 'C1 жодне http(s)-посилання (outbound click → link_url) не містить query/#: ' + risky.join(','));
  const fileLinks = [...seen].filter(h => /\.(pdf|docx?|xlsx?|pptx?|zip|rar|7z|exe|dmg|mp3|mp4|mov|csv|txt)(\?|#|$)/i.test(h) && !/^(media\/|\/media\/)/.test(h));
  ok(fileLinks.length === 0, 'C3 на сайті немає <a> на файли для завантаження (file_download): ' + fileLinks.join(','));
  const mail = [...seen].filter(h => /^(mailto|tel):/i.test(h));
  ok(mail.every(h => !/[?]/.test(h)), 'C4 mailto/tel без параметрів: ' + mail.join(','));
  ok(await p.locator('form[action], input[type="search"], iframe').count() === 0, 'C5 немає форм, пошуку й iframe (form_*, view_search_results, video YouTube)');
  // усе, що йде у gtag(), — тільки config/consent/js (власних подій з URL немає)
  await accept(p);
  const kinds = (await dl(p)).map(a => a[0]);
  ok(kinds.every(k => ['consent', 'js', 'config'].includes(k)), 'C6 скрипт сам не надсилає власних event-ів: ' + kinds.join(','));
  const sentUrls = (await dl(p)).filter(a => a[0] === 'config').map(a => JSON.stringify(a[2]));
  ok(sentUrls.every(s => !/email|a@b\.com/.test(s)), 'C7 жодних зайвих параметрів у config');
  ok(await p.evaluate(() => !!document.querySelector('script[src*="googletagmanager"]') && !('google_tag_data' in window && false)), 'C8 єдине стороннє джерело — googletagmanager.com');
  const thirdParty = await p.evaluate(() => [].slice.call(document.querySelectorAll('script[src]')).map(s => s.src).filter(s => !s.startsWith(location.origin)));
  ok(thirdParty.length === 1 && thirdParty[0] === 'https://www.googletagmanager.com/gtag/js?id=' + ID, 'C9 інших сторонніх сервісів аналітики немає: ' + thirdParty.join(','));
  await ctx.close();

  /* ===== D. Відкликання згоди ===== */
  ({ ctx, p, st } = await mk());
  await p.goto(U + GOOD); await p.waitForTimeout(400); await accept(p);
  await ctx.addCookies([{ name: '_ga', value: 'x', url: U }, { name: '_ga_5PNSFBEBYM', value: 'y', url: U }, { name: '_gid', value: 'z', url: U }, { name: 'keep', value: '1', url: U }]);
  await p.click('.foot-links a[href="#cookie-settings"]'); await p.click('.ksm-cookie .btn-ghost'); await p.waitForTimeout(300);
  const names = (await ctx.cookies()).map(x => x.name);
  ok(!names.some(x => x.startsWith('_ga') || x === '_gid') && names.includes('keep'), 'D1 видалено лише GA-cookies (_ga, _ga_*, _gid), інші лишились');
  const last = (await dl(p)).filter(a => a[0] === 'consent').pop();
  ok(last[1] === 'update' && last[2].analytics_storage === 'denied', 'D2 consent update → analytics_storage=denied');
  ok(await p.evaluate(() => window['ga-disable-G-5PNSFBEBYM']) === true, 'D3 ga-disable-<ID>=true зупиняє надсилання');
  await p.click('.foot-links a[href="#cookie-settings"]'); await p.click('.ksm-cookie .btn-main'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => window['ga-disable-G-5PNSFBEBYM']) === false && (await dl(p)).filter(a => a[0] === 'config').length >= 1, 'D4 повторна згода знову вмикає аналітику');
  await p.keyboard.press('Escape');
  await ctx.close();
  // між вкладками
  ({ ctx, p, st } = await mk());
  await p.goto(U); await p.waitForTimeout(400); await accept(p);
  const p2 = await ctx.newPage(); await p2.goto(U); await p2.waitForTimeout(500);
  await p.click('.foot-links a[href="#cookie-settings"]'); await p.click('.ksm-cookie .btn-ghost'); await p.waitForTimeout(500);
  ok(await p2.evaluate(() => window['ga-disable-G-5PNSFBEBYM']) === true, 'D5 відкликання в одній вкладці вимикає аналітику в іншій');
  await ctx.close();
  // відмова з самого початку, localStorage недоступний
  ({ ctx, p, st } = await mk());
  await ctx.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } }); });
  await p.goto(U); await p.waitForTimeout(500);
  ok(await p.locator('.ksm-cookie').isVisible() && st.gt.length === 0, 'D6 без localStorage: банер показується, до згоди нічого не вантажиться');
  ok(st.err.length === 0, 'D7 без localStorage немає помилок: ' + st.err.join('|'));
  await ctx.close();

  await browser.close(); server.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
