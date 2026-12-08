import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { projects, visible, caseStudies, products, homeProducts, technical } from '../../src/content/projects.js';
import { ui, services, TELEGRAM, PHOTO, PHOTO_LARGE } from '../../src/content/site.js';
import { T } from '../../src/features/arya-demo/i18n.js';
import { parsePath, mailto } from '../../src/lib/route.js';

const keysDeep = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? keysDeep(v, `${p}${k}.`) : [`${p}${k}`])).sort();

const both = (field, slug, key) => assert.ok(field?.en?.length && field?.fa?.length, `${slug}.${key}`);

test('every case study is complete in both languages and its images exist with captions', () => {
  for (const p of caseStudies) {
    const optional = ['problems', 'solution', 'chain', 'audience', 'deployment', 'chainNote'].filter((k) => p[k]);
    const keys = p.kind === 'product'
      ? ['name', 'status', 'summary', 'overview', 'features', 'benefits', 'customization', 'licensing', 'demoText', 'techNote', ...optional]
      : ['name', 'status', 'summary', 'problem', 'solution', 'features', 'architecture', 'value'];
    for (const key of keys) {
      assert.ok(p[key]?.en?.length && p[key]?.fa?.length, `${p.slug}.${key}`);
    }
    assert.ok(p.github || p.demoOnRequest || p.demo || p.kind === 'product', `${p.slug} has a way to see the work`);
    if (p.github) assert.match(p.github, /^https:\/\/github\.com\/amirhoseinesnaasharan\//);
    for (const img of p.images) {
      assert.ok(existsSync(new URL(`../../public${img.src}`, import.meta.url)), img.src);
      assert.ok(img.caption.en && img.caption.fa, `caption for ${img.src}`);
    }
  }
});

test('private projects show only what is confirmed and are labelled as private', () => {
  const privates = visible.filter((p) => p.kind === 'private');
  assert.ok(privates.length >= 1);
  for (const p of privates) {
    for (const key of ['name', 'status', 'summary']) assert.ok(p[key].en && p[key].fa, `${p.slug}.${key}`);
    assert.match(p.status.en, /Private/);
    assert.equal(p.images, undefined, 'no screenshots without real images');
  }
});

test('the CRM entry stays hidden until the catalog is added', () => {
  assert.equal(projects.find((p) => p.slug === 'crm').published, false);
});

test('home products: real products in a fixed order, each with a short card text in both languages', () => {
  assert.deepEqual(homeProducts.map((p) => p.slug), ['ah-enterprise-platform', 'enterprise-messaging-platform', 'arya-trade-management', 'appointment-automation']);
  for (const p of homeProducts) {
    both(p.card, p.slug, 'card');
    if (p.highlights) assert.ok(p.highlights.en.length <= 3 && p.highlights.en.length === p.highlights.fa.length, `${p.slug}.highlights`);
    if (p.forWho) both(p.forWho, p.slug, 'forWho');
  }
  const arya = homeProducts.find((p) => p.slug === 'arya-trade-management');
  assert.equal(arya.github, 'https://github.com/amirhoseinesnaasharan/arya-trade-management-showcase');
  assert.equal(arya.demo, '/demo/');
  assert.ok(existsSync(new URL(`../../public${arya.cover}`, import.meta.url)));
});

test('technical projects each link to a public GitHub repository', () => {
  assert.equal(technical.length, 4);
  for (const p of technical) assert.match(p.github, /^https:\/\/github\.com\/amirhoseinesnaasharan\//);
});

test('no invented statistics or percentages in the visible text', () => {
  const text = JSON.stringify(ui);
  assert.doesNotMatch(text, /\d+\s*%|\d+\+\s*(clients|projects|years)|مشتری راضی|سال تجربه/i);
});

test('slugs are unique', () => assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length));

test('both languages define the same keys', () => {
  assert.deepEqual(keysDeep(ui.fa), keysDeep(ui.en));
  assert.deepEqual(keysDeep(T.fa), keysDeep(T.en));
  for (const s of services) assert.ok(s.en.length === 2 && s.fa.length === 2);
});

test('paths', () => {
  assert.deepEqual(parsePath('/'), { lang: 'en', slug: null, found: true });
  assert.deepEqual(parsePath('/fa/'), { lang: 'fa', slug: null, found: true });
  assert.deepEqual(parsePath('/fa/projects/x/'), { lang: 'fa', slug: 'x', found: true });
  assert.deepEqual(parsePath('/projects/x/index.html'), { lang: 'en', slug: 'x', found: true });
  assert.equal(parsePath('/nope').found, false);
  assert.equal(parsePath('/projects/a/b').found, false);
});

test('mailto encodes subject and body', () => {
  assert.equal(mailto('a@b.c', 'A & B', 'x\ny'), 'mailto:a@b.c?subject=A%20%26%20B&body=x%0Ay');
});

test('commercial product pages: complete in both languages, no prices and no source links', () => {
  assert.deepEqual(products.map((p) => p.slug), ['ah-enterprise-platform', 'enterprise-messaging-platform']);
  assert.equal(products.filter((p) => p.spotlight).length, 1);
  for (const p of products) {
    assert.match(p.status.en, /Commercial Software/);
    if (p.modules) assert.ok(p.modules.every(([title, items]) => title.en && title.fa && items.en.length === items.fa.length));
    for (const key of ['problems', 'chain', 'benefits', 'features', 'audience']) if (p[key]) assert.equal(p[key].en.length, p[key].fa.length, `${p.slug}.${key}`);
    assert.equal(p.github, undefined, 'no repository link for commercial source');
    const text = JSON.stringify([p.licensing, p.customization, p.deployment]);
    assert.doesNotMatch(text, /\d[\d,٬.]*\s*(toman|تومان|rial|ریال|\$|USD|€)/i, 'no price stated');
    assert.ok(p.images.every((img) => !/\.(zip|exe|tar|gz|sql)$/.test(img.src)));
  }
});

test('messaging product: dashboard is the main image and unconfirmed technology is not claimed', () => {
  const p = products.find((x) => x.slug === 'enterprise-messaging-platform');
  assert.equal(p.images[0].src, '/images/chat/01-dashboard.webp');
  assert.equal(p.images[1].src, '/images/chat/03-active-chat.webp');
  assert.equal(p.features.en.length, 14);
  assert.equal(p.audience.en.length, 7);
  const text = JSON.stringify(p);
  assert.doesNotMatch(text, /WebSocket|real-time|realtime|بلادرنگ|encrypt|رمزنگاری|Django|React|PostgreSQL|MySQL|Docker/i);
});

test('the header photo, large photo, favicon and product images exist', () => {
  for (const f of ['favicon.svg', 'apple-touch-icon.png', PHOTO.slice(1), PHOTO_LARGE.slice(1), 'images/arya/featured.png', 'images/ah/01-dashboard.jpg', 'images/ah/91-mobile-dashboard.jpg']) {
    assert.ok(existsSync(new URL(`../../public/${f}`, import.meta.url)), f);
  }
});

test('Telegram contact is the confirmed handle', () => {
  assert.deepEqual(TELEGRAM, { handle: '@amiresn1999', url: 'https://t.me/amiresn1999' });
});

test('hero stays short: one-line greeting, headline of at most 12 words, four real areas', () => {
  for (const lang of ['en', 'fa']) {
    const h = ui[lang].hero;
    assert.ok(h.title.split(/\s+/).length <= 12, h.title);
    assert.equal(h.areas.length, 4);
    assert.equal(ui[lang].process.steps.length, 4);
    assert.equal(ui[lang].faq.items.length, 7);
  }
});
