// End-to-end tests against the built site (run `npm run build` first).
// A small server mimics GitHub Pages: folders serve index.html and unknown paths return 404.html with status 404.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const DIST = fileURLToPath(new URL('../../dist/', import.meta.url));
const TYPES = { '.webp': 'image/webp', '.jpg': 'image/jpeg', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain', '.woff2': 'font/woff2' };
let server; let base; let browser;

async function resolveFile(urlPath) {
  const path = normalize(decodeURIComponent(urlPath.split('?')[0])).replace(/^(\.\.[/\\])+/, '');
  for (const candidate of [join(DIST, path), join(DIST, path, 'index.html')]) {
    try { if ((await stat(candidate)).isFile()) return candidate; } catch { /* try next */ }
  }
  return null;
}

before(async () => {
  server = createServer(async (req, res) => {
    const file = await resolveFile(req.url);
    const body = await readFile(file ?? join(DIST, '404.html'));
    res.writeHead(file ? 200 : 404, { 'content-type': TYPES[extname(file ?? '404.html')] ?? 'application/octet-stream' });
    res.end(body);
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

async function open(path, { width = 1280, height = 800 } = {}) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  const response = await page.goto(base + path);
  await page.waitForSelector('main');
  return { page, context, errors, response };
}
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const kpi = (page, id) => page.textContent(`[data-kpi=${id}] dd`);

test('home page loads in English with one h1 and no console errors (CSP included)', async () => {
  const { page, context, errors } = await open('/');
  assert.equal(await page.getAttribute('html', 'dir'), 'ltr');
  assert.equal(await page.locator('h1').count(), 1);
  assert.match(await page.title(), /Amirhosein Esnaasharan/);
  assert.ok(await page.locator('meta[http-equiv="Content-Security-Policy"]').count());
  assert.deepEqual(errors, []);
  await context.close();
});

test('language switch keeps the page and sets RTL', async () => {
  const { page, context } = await open('/projects/arya-trade-management/');
  await page.click('a.lang');
  await page.waitForURL('**/fa/projects/arya-trade-management/');
  assert.equal(await page.getAttribute('html', 'dir'), 'rtl');
  assert.equal(await page.getAttribute('html', 'lang'), 'fa');
  await context.close();
});

test('header: section links, active marker and a mobile menu that closes after a choice', async () => {
  const { page, context } = await open('/');
  for (const id of ['products', 'projects', 'services', 'about', 'contact']) assert.ok(await page.locator(`#site-nav a[href="/#${id}"]`).count(), id);
  await page.evaluate(() => document.getElementById('about').scrollIntoView({ behavior: 'instant' }));
  await page.waitForTimeout(400);
  assert.equal(await page.getAttribute('#site-nav a[aria-current="true"]', 'href'), '/#about');
  await context.close();
  const m = await open('/fa/', { width: 360, height: 740 });
  await m.page.click('.menu-btn');
  assert.equal(await m.page.getAttribute('.menu-btn', 'aria-expanded'), 'true');
  await m.page.click('#site-nav a[href="/fa/#services"]');
  assert.equal(await m.page.isVisible('#site-nav'), false, 'menu closes after choosing a section');
  await m.page.click('.menu-btn');
  await m.page.keyboard.press('Escape');
  assert.equal(await m.page.isVisible('#site-nav'), false, 'Esc closes the menu');
  await m.context.close();
});

test('products and technical projects on the home page', async () => {
  const { page, context } = await open('/');
  assert.equal(await page.locator('#products .product-card').count(), 4);
  assert.equal(await page.locator('#products .product-card.is-wide').count(), 1, 'A&H is the large card');
  assert.match(await page.locator('#products .is-private a:has-text("Request a demo")').getAttribute('href'), /^mailto:.*Request%20a%20demo/);
  assert.ok(await page.locator('#products a[href="/demo/?lang=en"]').count(), 'Arya live demo');
  assert.ok(await page.locator('#products a[href="https://github.com/amirhoseinesnaasharan/arya-trade-management-showcase"]').count(), 'Arya showcase');
  assert.equal(await page.locator('#products .is-wide a[href*="github.com"]').count(), 0, 'no source link for A&H');
  assert.equal(await page.locator('#projects .project-card').count(), 4);
  assert.equal(await page.locator('#projects .project-card a[href^="https://github.com/amirhoseinesnaasharan/"]').count(), 4);
  assert.match(await page.getAttribute('#projects .head-link', 'href'), /tab=repositories/);
  await page.click('#products .product-card:has-text("Arya") a:has-text("View details")');
  await page.waitForURL('**/projects/arya-trade-management/');
  for (const h of ['The problem', 'The approach', 'Features', 'Technology', 'How it’s built', 'Where it helps', 'Screenshots']) {
    assert.ok(await page.locator(`h2:has-text("${h}")`).count(), h);
  }
  const broken = await page.evaluate(async () => {
    const imgs = [...document.images]; imgs.forEach((i) => { i.loading = 'eager'; });
    await Promise.all(imgs.map((i) => i.decode().catch(() => {})));
    return imgs.filter((i) => !i.naturalWidth).map((i) => i.src);
  });
  assert.deepEqual(broken, []);
  await context.close();
});

test('FAQ answers start closed and open on click; the form explains errors kindly', async () => {
  const { page, context } = await open('/fa/');
  assert.equal(await page.locator('#faq details').count(), 7);
  assert.equal(await page.locator('#faq details[open]').count(), 0);
  await page.click('#faq details:first-child summary');
  assert.equal(await page.locator('#faq details[open]').count(), 1);
  await page.click('#contact-form button[type=submit]');
  assert.equal(await page.locator('#contact-form .field-error').count(), 3);
  assert.match(await page.textContent('#cf-name-error'), /لطفاً نامتان را بنویسید/);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'cf-name');
  await page.fill('#cf-name', 'Test');
  assert.equal(await page.locator('#cf-name-error').count(), 0);
  await context.close();
});

test('every internal link returns 200 and every page has a title', async () => {
  const { page, context } = await open('/');
  const seen = new Set(); const queue = ['/', '/fa/']; const external = new Set(); const downloads = [];
  while (queue.length) {
    const path = queue.shift();
    if (seen.has(path)) continue;
    seen.add(path);
    const res = await page.goto(base + path);
    assert.equal(res.status(), 200, path);
    assert.ok((await page.title()).length > 0, path);
    for (const href of await page.$$eval('a[href]', (as) => as.map((a) => a.href))) {
      const url = new URL(href);
      if (/\.(zip|rar|7z|tar|gz|exe|msi|sql|dump|xlsx|xlsm|db)$/i.test(url.pathname)) downloads.push(href);
      if (url.origin === base) { if (!/\.\w+$/.test(url.pathname) && !seen.has(url.pathname)) queue.push(url.pathname); else if (/\.\w+$/.test(url.pathname)) assert.equal((await page.request.get(url.href)).status(), 200, url.pathname); } else if (url.protocol.startsWith('http')) external.add(url.origin + url.pathname);
    }
  }
  assert.ok(seen.size >= 13, `crawled ${seen.size} pages`);
  assert.deepEqual(downloads, [], 'no download links to source, installers or databases');
  console.log(`crawled ${seen.size} internal pages; external links (not requested): ${[...external].join(', ')}`);
  await context.close();
});

test('unknown address returns 404 with a helpful page', async () => {
  const { page, context, response } = await open('/no-such-page/');
  assert.equal(response.status(), 404);
  assert.match(await page.textContent('h1'), /couldn’t be found/);
  assert.equal(await page.getAttribute('meta[name="robots"]', 'content'), 'noindex');
  await context.close();
});

test('mobile: menu works and nothing overflows horizontally', async () => {
  for (const [path, width] of [['/', 320], ['/fa/', 360], ['/', 390], ['/fa/', 430], ['/fa/', 768], ['/', 1024], ['/projects/arya-trade-management/', 360], ['/fa/projects/ah-enterprise-platform/', 360], ['/demo/', 360], ['/demo/?lang=fa', 360]]) {
    const { page, context } = await open(path, { width, height: 740 });
    assert.equal(await overflow(page), 0, `${path} at ${width}px`);
    if (width > 700) { await context.close(); continue; }
    if (!path.startsWith('/demo')) {
      assert.equal(await page.isVisible('#site-nav'), false);
      await page.click('.menu-btn');
      assert.equal(await page.isVisible('#site-nav'), true);
    }
    await context.close();
  }
});

test('demo: filters change KPIs, charts render, category note is explained', async () => {
  const { page, context, errors } = await open('/demo/');
  assert.match(await page.textContent('.banner'), /Demo data/);
  assert.match(await page.textContent('.filter-note'), /Inventory shows current stock/);
  const all = await kpi(page, 'sales');
  assert.equal(await page.locator('.chart').count(), 3);
  assert.equal(await page.locator('.chart').first().locator('li').count(), 12);
  await page.selectOption('[data-filter=province]', 'isfahan');
  assert.notEqual(await kpi(page, 'sales'), all);
  const stockBefore = await kpi(page, 'value');
  await page.selectOption('[data-filter=category]', 'storage');
  assert.notEqual(await kpi(page, 'value'), stockBefore, 'category filter changes inventory');
  await page.selectOption('[data-filter=month]', '1');
  await page.selectOption('[data-filter=channel]', 'online');
  await page.selectOption('[data-filter=customerType]', 'corporate');
  if (await page.locator('.empty').count()) assert.equal(await kpi(page, 'margin'), '—');
  await page.click('button:has-text("Clear filters")');
  assert.equal(await kpi(page, 'sales'), all);
  assert.deepEqual(errors, []);
  await context.close();
});

test('demo: every view renders a table', async () => {
  const { page, context } = await open('/demo/');
  for (const view of ['orders', 'customers', 'products', 'inventory']) {
    await page.click(`[data-view=${view}]`);
    assert.ok(await page.locator('tbody tr').count() > 0, view);
  }
  await context.close();
});

test('demo: product edits validate, persist, keep past sales and reset', async () => {
  const { page, context } = await open('/demo/');
  const sales = await kpi(page, 'sales');
  await page.click('[data-view=products]');
  const price = page.getByLabel('List price P-101');
  await price.fill('-5'); await price.press('Enter');
  assert.match(await page.textContent('.field-error'), /from 1 to/);
  assert.equal(await price.getAttribute('aria-invalid'), 'true');
  await price.fill('55,000,000'); await price.press('Enter');
  assert.equal(await page.locator('.field-error').count(), 0);
  await page.click('form.add-form button[type=submit]');
  assert.ok(await page.locator('#add-name-error').count(), 'empty add form shows errors');
  await page.fill('input[name=name]', 'Demo webcam');
  for (const [k, v] of Object.entries({ price: '1,900,000', cost: '1500000', opening: '12', reorder: '4' })) await page.fill(`form.add-form input[name=${k}]`, v);
  const rows = await page.locator('tbody tr').count();
  await page.click('form.add-form button[type=submit]');
  assert.equal(await page.locator('tbody tr').count(), rows + 1);
  await page.reload();
  await page.click('[data-view=products]');
  assert.equal(await page.getByLabel('List price P-101').inputValue(), '55,000,000');
  assert.equal(await page.locator('tbody tr').count(), rows + 1);
  await page.click('[data-view=dashboard]');
  assert.equal(await kpi(page, 'sales'), sales, 'historical sales unchanged');
  await page.click('button:has-text("Reset demo data")');
  assert.match(await page.textContent('.notice'), /restored/);
  await page.click('[data-view=products]');
  assert.equal(await page.locator('tbody tr').count(), rows);
  await context.close();
});

test('demo: corrupted saved data is cleared with a notice', async () => {
  const { page, context, errors } = await open('/demo/');
  await page.evaluate(() => localStorage.setItem('arya-demo:v2', '{"version":2,"edits":{"P-101":{"price":-1}},"added":[]}'));
  await page.reload();
  assert.match(await page.textContent('.notice'), /unreadable/);
  assert.equal(await page.evaluate(() => localStorage.getItem('arya-demo:v2')), null);
  assert.deepEqual(errors, []);
  await context.close();
});

test('demo: Persian view uses RTL and Persian digits', async () => {
  const { page, context } = await open('/demo/?lang=fa');
  assert.equal(await page.getAttribute('html', 'dir'), 'rtl');
  assert.match(await kpi(page, 'orders'), /^[۰-۹٬]+$/);
  await page.click('button.lang');
  assert.equal(await page.getAttribute('html', 'dir'), 'ltr');
  await context.close();
});

test('hero shows the real profile photo, a short introduction and both calls to action', async () => {
  for (const [path, texts] of [['/', ['Let’s discuss your project', 'Explore my work']], ['/fa/', ['گفت‌وگو درباره پروژه', 'مشاهده نمونه‌کارها']]]) {
    const { page, context } = await open(path);
    const hero = page.locator('.hero');
    for (const text of texts) assert.ok(await hero.locator(`a:has-text("${text}")`).count(), `${path}: ${text}`);
    assert.equal(await hero.locator('h1').count(), 1);
    assert.ok(await hero.locator('.photo-frame img').evaluate((i) => i.complete && i.naturalWidth > 0), 'profile photo loads');
    for (const s of ['GitHub', 'Telegram', 'Email']) assert.ok(await hero.locator(`.social:has-text("${s}")`).count(), s);
    await context.close();
  }
});

test('A&H product page: every section, demo and quote in the header, four calls to action at the end, no source links', async () => {
  const { page, context, errors } = await open('/projects/ah-enterprise-platform/');
  assert.match(await page.textContent('h1'), /A&H Enterprise Platform/);
  assert.match(await page.textContent('.product-label'), /Commercial software/i);
  for (const id of ['overview', 'problems', 'features', 'modules', 'benefits', 'screenshots', 'tech', 'deployment', 'customization', 'licensing', 'demo']) {
    assert.equal(await page.locator(`section#${id} h2`).count(), 1, id);
  }
  for (const label of ['Request a demo', 'Ask for a quote']) assert.match(await page.locator(`.detail-head .product-ctas a:has-text("${label}")`).getAttribute('href'), /^mailto:/, label);
  for (const label of ['Request a demo', 'Ask for a quote', 'Ask about licensing', 'Request customization']) {
    assert.match(await page.locator(`#demo a:has-text("${label}")`).getAttribute('href'), /^mailto:/, label);
  }
  assert.ok(await page.locator('.gallery figure').count() >= 14);
  assert.equal(await page.locator('.gallery figcaption').count(), await page.locator('.gallery figure').count());
  assert.equal(await page.locator('a[href*="github.com"]:not(.site-footer a)').count(), 0, 'no repository link on the product page');
  assert.match(await page.textContent('#licensing'), /source code is not public/);
  assert.deepEqual(errors, []);
  await context.close();
  const fa = await open('/fa/projects/ah-enterprise-platform/');
  for (const label of ['درخواست دمو', 'استعلام قیمت', 'پرسش درباره لایسنس', 'درخواست سفارشی‌سازی']) {
    assert.ok(await fa.page.locator(`#demo a:has-text("${label}")`).count(), label);
  }
  assert.match(await fa.page.textContent('.product-label'), /نرم‌افزار تجاری/);
  await fa.context.close();
});

test('header brand: profile photo and English name in both languages, links home', async () => {
  for (const path of ['/projects/arya-trade-management/', '/fa/projects/arya-trade-management/']) {
    const { page, context } = await open(path);
    const brand = page.locator('.site-top .brand');
    assert.ok(await brand.locator('img.brand-avatar[src="/images/profile.jpg"]').evaluate((img) => img.naturalWidth > 0), 'real profile photo');
    assert.equal(await brand.locator('svg').count(), 0, 'no AE icon');
    assert.equal((await brand.locator('.brand-name').textContent()).trim(), 'Amirhosein Esnaasharan');
    assert.equal((await brand.locator('.brand-role').textContent()).trim(), 'Software Developer');
    await brand.click();
    await page.waitForURL(path.startsWith('/fa') ? '**/fa/' : /\/$/);
    await context.close();
  }
  const res = await (await browser.newContext()).request.get(`${base}/favicon.svg`);
  assert.equal(res.status(), 200);
});

test('home shows the products section with demo requests', async () => {
  const { page, context } = await open('/');
  const section = page.locator('#products');
  assert.match(await section.textContent(), /A&H Enterprise Platform/);
  assert.match(await section.locator('a:has-text("Request a demo")').first().getAttribute('href'), /^mailto:/);
  assert.match(await section.textContent(), /Enterprise Messaging & Collaboration Platform/);
  assert.equal(await page.locator('#projects .project-card:has-text("A&H")').count(), 0, 'products are not repeated as technical projects');
  await context.close();
});

test('basic accessibility checks on key pages', async () => {
  for (const path of ['/', '/fa/', '/projects/arya-trade-management/', '/projects/ah-enterprise-platform/', '/fa/projects/ah-enterprise-platform/', '/projects/enterprise-messaging-platform/', '/demo/']) {
    const { page, context } = await open(path);
    const problems = await page.evaluate(() => {
      const out = [];
      if (!document.documentElement.lang) out.push('missing lang');
      if (document.querySelectorAll('h1').length > 1) out.push('multiple h1');
      document.querySelectorAll('img:not([alt])').forEach((i) => out.push(`img without alt ${i.src}`));
      document.querySelectorAll('input, select, textarea').forEach((el) => {
        if (!el.labels?.length && !el.getAttribute('aria-label')) out.push(`unlabelled ${el.outerHTML.slice(0, 60)}`);
      });
      document.querySelectorAll('button, a[href]').forEach((el) => { if (!el.textContent.trim() && !el.getAttribute('aria-label') && !el.querySelector('img[alt]:not([alt=""])')) out.push(`no accessible name ${el.outerHTML.slice(0, 60)}`); });
      const ids = [...document.querySelectorAll('[id]')].map((e) => e.id);
      ids.filter((id, i) => ids.indexOf(id) !== i).forEach((id) => out.push(`duplicate id ${id}`));
      return out;
    });
    assert.deepEqual(problems, [], path);
    await page.keyboard.press('Tab');
    assert.match(await page.evaluate(() => document.activeElement.className), /skip/, `${path}: first Tab reaches skip link`);
    await context.close();
  }
});

test('demo: 50 saved products survive a refresh and the add form enforces the limit', async () => {
  const { page, context, errors } = await open('/demo/');
  await page.evaluate(() => {
    const added = Array.from({ length: 50 }, (_, i) => ({ id: `D-${String(i + 1).padStart(3, '0')}`, name: `Saved item ${i + 1}`, category: 'office', price: 1000, cost: 500, opening: 1, reorder: 0 }));
    localStorage.setItem('arya-demo:v2', JSON.stringify({ version: 2, edits: {}, added }));
  });
  await page.reload();
  assert.equal(await page.locator('.notice').count(), 0, 'no recovery notice');
  await page.click('[data-view=products]');
  assert.equal(await page.locator('tbody tr').count(), 24 + 50);
  await page.fill('input[name=name]', 'One too many');
  for (const [k, v] of Object.entries({ price: '1000', cost: '500', opening: '1', reorder: '0' })) await page.fill(`form.add-form input[name=${k}]`, v);
  await page.click('form.add-form button[type=submit]');
  assert.match(await page.textContent('.form-error'), /up to 50/);
  assert.equal(await page.locator('tbody tr').count(), 74);
  assert.equal(JSON.parse(await page.evaluate(() => localStorage.getItem('arya-demo:v2'))).added.length, 50);
  assert.deepEqual(errors, []);
  await context.close();
});

test('Telegram link appears in the hero, contact section and footer', async () => {
  const { page, context } = await open('/fa/');
  for (const scope of ['.hero', '#contact .cta-card', '#contact .contact-ways', '.site-footer']) {
    assert.ok(await page.locator(`${scope} a[href="https://t.me/amiresn1999"]`).count(), scope);
  }
  assert.match(await page.textContent('#contact'), /@amiresn1999/);
  await context.close();
});

test('messaging product page: sections, real screenshots, lightbox and no unconfirmed technology', async () => {
  const { page, context, errors } = await open('/projects/enterprise-messaging-platform/');
  assert.match(await page.textContent('h1'), /Enterprise Messaging & Collaboration Platform/);
  for (const id of ['overview', 'problems', 'solution', 'features', 'benefits', 'audience', 'screenshots', 'tech', 'customization', 'licensing', 'demo']) {
    assert.equal(await page.locator(`section#${id} h2`).count(), 1, id);
  }
  assert.equal(await page.locator('section#modules').count(), 0, 'no empty sections');
  assert.equal(await page.locator('#features .ticks li').count(), 14);
  assert.match(await page.getAttribute('.cover-frame img', 'src'), /01-dashboard\.webp$/);
  assert.match(await page.getAttribute('.gallery figure:first-child img', 'src'), /03-active-chat\.webp$/);
  // Images keep their own aspect ratio.
  const ratios = await page.locator('.cover-frame img, .gallery img').evaluateAll(async (imgs) => {
    await Promise.all(imgs.map((i) => { i.loading = 'eager'; return i.decode().catch(() => {}); }));
    return imgs.map((i) => Math.abs(i.clientWidth / i.clientHeight - i.naturalWidth / i.naturalHeight));
  });
  assert.ok(ratios.every((d) => d < 0.02), JSON.stringify(ratios));
  // Click to enlarge, Esc to close.
  await page.click('.gallery figure:first-child a');
  assert.equal(await page.locator('dialog.lightbox[open]').count(), 1);
  await page.click('dialog.lightbox button:has-text("Next image")');
  assert.match(await page.getAttribute('dialog.lightbox img', 'src'), /02-conversations\.webp$/);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('dialog.lightbox[open]').count(), 0);
  const text = await page.textContent('main');
  assert.doesNotMatch(text, /WebSocket|real-time|encrypt/i);
  assert.ok(await page.locator('#demo a[href="https://t.me/amiresn1999"]').count());
  assert.deepEqual(errors, []);
  await context.close();
  const fa = await open('/fa/projects/enterprise-messaging-platform/');
  assert.match(await fa.page.textContent('h1'), /سامانه پیام‌رسان و ارتباطات سازمانی/);
  assert.equal(await fa.page.getAttribute('html', 'dir'), 'rtl');
  await fa.context.close();
});
