import test from 'node:test';
import assert from 'node:assert/strict';
import { generate } from '../../src/features/arya-demo/data.js';
import { parseSaved, loadState, saveState, applyState, emptyState, STORAGE_KEY, nextAddedId, MAX_ADDED, addProductToState, editProductInState } from '../../src/features/arya-demo/storage.js';
import { MAX_PRICE, MAX_QUANTITY } from '../../src/features/arya-demo/logic.js';

const { products } = generate();
const memory = (initial = {}) => {
  const map = new Map(Object.entries(initial));
  return { getItem: (k) => (map.has(k) ? map.get(k) : null), setItem: (k, v) => map.set(k, v), removeItem: (k) => map.delete(k), map };
};
const valid = { edits: { 'P-101': { price: 50_000_000 } }, added: [{ id: 'D-001', name: 'Demo item', category: 'office', price: 1000, cost: 500, opening: 3, reorder: 1 }] };

test('round trip keeps edits and added products', () => {
  const s = memory();
  assert.equal(saveState(s, valid), true);
  const { state, status } = loadState(s, products);
  assert.equal(status, 'ok');
  assert.deepEqual(state, valid);
  const applied = applyState(products, state);
  assert.equal(applied.find((p) => p.id === 'P-101').price, 50_000_000);
  assert.equal(applied.at(-1).name.fa, 'Demo item');
  assert.equal(nextAddedId(state), 'D-002');
});

test('nothing saved means a clean state', () => {
  assert.deepEqual(loadState(memory(), products), { state: emptyState(), status: 'empty' });
});

test('corrupt or tampered data is rejected and removed', () => {
  const bad = [
    '{not json', '[]', 'null', JSON.stringify({ version: 1, edits: {}, added: [] }),
    JSON.stringify({ version: 2, edits: { 'P-999': { price: 5 } }, added: [] }),
    JSON.stringify({ version: 2, edits: { 'P-101': { price: -5 } }, added: [] }),
    JSON.stringify({ version: 2, edits: { 'P-101': { cost: 5 } }, added: [] }),
    JSON.stringify({ version: 2, edits: { 'P-101': {} }, added: [] }),
    JSON.stringify({ version: 2, edits: {}, added: [{ ...valid.added[0], opening: -1 }] }),
    JSON.stringify({ version: 2, edits: {}, added: [{ ...valid.added[0], id: 'P-101' }] }),
    JSON.stringify({ version: 2, edits: {}, added: [valid.added[0], valid.added[0]] }),
    JSON.stringify({ version: 2, edits: {}, added: [{ ...valid.added[0], extra: '<script>' }] }),
    JSON.stringify({ version: 2, edits: {}, added: Array.from({ length: 51 }, (_, i) => ({ ...valid.added[0], id: `D-${i}` })) }),
  ];
  for (const raw of bad) {
    const s = memory({ [STORAGE_KEY]: raw });
    assert.equal(loadState(s, products).status, 'invalid', raw.slice(0, 60));
    assert.equal(s.map.has(STORAGE_KEY), false, 'removed');
  }
});

test('blocked or full storage does not break the demo', () => {
  const throwing = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('quota'); }, removeItem() { throw new Error('blocked'); } };
  assert.equal(loadState(throwing, products).status, 'unavailable');
  assert.equal(loadState(null, products).status, 'unavailable');
  assert.equal(saveState(throwing, valid), false);
});

test('saving the empty state clears storage (reset)', () => {
  const s = memory({ [STORAGE_KEY]: JSON.stringify({ version: 2, ...valid }) });
  saveState(s, emptyState());
  assert.equal(s.map.has(STORAGE_KEY), false);
  assert.ok(parseSaved(null, products).status === 'empty');
});

const draft = (i) => ({ name: `Item ${i}`, category: 'office', price: 1000 + i, cost: 500, opening: 1, reorder: 0 });
const fill = (n) => Array.from({ length: n }).reduce((st, _, i) => addProductToState(st, draft(i)).state, emptyState());

test(`adding stops at exactly ${MAX_ADDED} products`, () => {
  const almost = fill(MAX_ADDED - 1);
  const full = addProductToState(almost, draft(99));
  assert.deepEqual(full.errors, {});
  assert.equal(full.state.added.length, MAX_ADDED);
  assert.equal(full.state.added.at(-1).id, 'D-050');
  const refused = addProductToState(full.state, draft(100));
  assert.deepEqual(refused.errors, { form: 'limitReached' });
  assert.equal(refused.state, full.state, 'state unchanged');
});

test(`refresh keeps a full set of ${MAX_ADDED} added products (nothing is deleted)`, () => {
  const s = memory();
  saveState(s, fill(MAX_ADDED));
  const loaded = loadState(s, products);
  assert.equal(loaded.status, 'ok');
  assert.equal(loaded.state.added.length, MAX_ADDED);
  assert.ok(s.map.has(STORAGE_KEY), 'saved data still present');
});

test(`saved data with ${MAX_ADDED + 1} products is rejected, the same limit as adding`, () => {
  const over = fill(MAX_ADDED);
  over.added.push({ ...over.added[0], id: 'D-051' });
  const s = memory({ [STORAGE_KEY]: JSON.stringify({ version: 2, ...over }) });
  assert.equal(loadState(s, products).status, 'invalid');
});

test('values at the input limits survive a refresh; values beyond them are refused when entered', () => {
  const edge = { name: `  ${'x'.repeat(60)}  `, category: 'storage', price: MAX_PRICE, cost: MAX_PRICE, opening: MAX_QUANTITY, reorder: MAX_QUANTITY };
  let { state, errors } = addProductToState(emptyState(), edge);
  assert.deepEqual(errors, {});
  ({ state, errors } = editProductInState(state, 'P-101', { price: MAX_PRICE, reorder: 0 }));
  assert.deepEqual(errors, {});
  const s = memory();
  saveState(s, state);
  const loaded = loadState(s, products);
  assert.equal(loaded.status, 'ok');
  assert.deepEqual(loaded.state, state);
  assert.deepEqual(addProductToState(emptyState(), { ...edge, price: MAX_PRICE + 1 }).errors, { price: 'priceRange' });
  assert.deepEqual(editProductInState(state, 'P-101', { price: 0 }).errors, { price: 'priceRange' });
});

test('editing ignores fields other than price and reorder point', () => {
  const { state, errors } = editProductInState(emptyState(), 'P-101', { price: 5, cost: 1, opening: 9 });
  assert.deepEqual(errors, {});
  assert.deepEqual(state.edits, { 'P-101': { price: 5 } });
  assert.equal(editProductInState(emptyState(), 'P-101', { cost: 1 }).state.edits['P-101'], undefined);
});
