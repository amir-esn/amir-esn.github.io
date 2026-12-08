import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// WCAG 2.x contrast for the colour tokens in styles/base.css, light and dark.
const css = readFileSync(new URL('../../src/styles/base.css', import.meta.url), 'utf8');
const block = (selector) => Object.fromEntries([...css.split(selector)[1].split('}')[0].matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

test('the default and data-theme blocks define the same dark theme', () => assert.deepEqual(block(':root {'), block(':root[data-theme="dark"] {')));

for (const [name, tokens] of [['default', block(':root {')], ['dark', block(':root[data-theme="dark"] {')]]) {
  test(`${name} theme meets 4.5:1 for text`, () => {
    for (const [fg, bg] of [['text', 'bg'], ['text', 'surface'], ['muted', 'bg'], ['muted', 'surface'], ['muted', 'surface-2'], ['accent', 'bg'], ['accent', 'surface'], ['on-accent', 'accent'], ['ok', 'surface'], ['warn', 'surface'], ['danger', 'surface'], ['bg', 'text'], ['on-brand', 'brand'], ['accent', 'surface-2']]) {
      const r = ratio(tokens[fg], tokens[bg]);
      assert.ok(r >= 4.5, `${fg} on ${bg}: ${r.toFixed(2)}`);
    }
  });
}
