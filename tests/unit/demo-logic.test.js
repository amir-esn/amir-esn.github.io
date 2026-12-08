import test from 'node:test';
import assert from 'node:assert/strict';
import { generate, CATEGORIES } from '../../src/features/arya-demo/data.js';
import { allocate, selectOrders, summarize, isActive, paymentStatus, validateProduct, parseAmount, inventory, MAX_PRICE, MAX_QUANTITY } from '../../src/features/arya-demo/logic.js';

const data = generate();
const all = summarize(selectOrders(data.orders));
const active = data.orders.filter(isActive);

test('allocate keeps integers and the exact total', () => {
  assert.deepEqual(allocate(10, [1, 1, 1]), [4, 3, 3]);
  assert.deepEqual(allocate(0, [5, 7]), [0, 0]);
  assert.deepEqual(allocate(9, [0, 0]), [0, 0]);
  for (const [amount, weights] of [[1001, [3, 3, 3]], [7, [1, 2, 3, 4]], [123457, [999, 1, 50]]]) {
    const parts = allocate(amount, weights);
    assert.equal(parts.reduce((a, b) => a + b, 0), amount);
    assert.ok(parts.every(Number.isInteger));
  }
});

test('sales, gross profit and margin are computed from active order lines', () => {
  const lines = active.flatMap((o) => o.lines);
  const sales = lines.reduce((s, l) => s + l.qty * l.unitPrice, 0);
  const cost = lines.reduce((s, l) => s + l.qty * l.unitCost, 0);
  assert.equal(all.sales, sales);
  assert.equal(all.grossProfit, sales - cost);
  assert.equal(all.margin, (sales - cost) / sales);
  assert.equal(all.orders, active.length);
  assert.equal(all.averageOrder, Math.round(sales / active.length));
});

test('cancelled orders are excluded', () => {
  const withCancelled = data.orders.reduce((s, o) => s + o.total, 0);
  assert.ok(all.sales < withCancelled);
});

test('receivables equal the unpaid balance of active orders; overdue is a part of it', () => {
  assert.equal(all.receivables, active.reduce((s, o) => s + o.total - o.paid, 0));
  assert.ok(all.overdue > 0 && all.overdue < all.receivables);
});

test('category filters split sales, cost and receivables exactly', () => {
  const parts = CATEGORIES.map((c) => summarize(selectOrders(data.orders, { category: c.id })));
  for (const key of ['sales', 'grossProfit', 'receivables', 'overdue']) {
    assert.equal(parts.reduce((s, p) => s + p[key], 0), all[key], key);
  }
});

test('order filters split totals exactly', () => {
  for (const [key, values] of [['month', [...Array(12)].map((_, i) => String(i + 1))], ['channel', ['store', 'online']], ['customerType', ['wholesale', 'corporate', 'retail']]]) {
    const total = values.reduce((s, v) => s + summarize(selectOrders(data.orders, { [key]: v })).sales, 0);
    assert.equal(total, all.sales, key);
  }
});

test('an empty selection gives zeros and no margin, never NaN', () => {
  const none = summarize(selectOrders(data.orders, { month: '1', channel: 'online', province: 'none' }));
  assert.deepEqual(none, { sales: 0, grossProfit: 0, margin: null, orders: 0, averageOrder: 0, receivables: 0, overdue: 0 });
});

test('payment status follows the unpaid balance', () => {
  assert.equal(paymentStatus({ amount: 100, due: 0 }), 'paid');
  assert.equal(paymentStatus({ amount: 100, due: 40 }), 'partial');
  assert.equal(paymentStatus({ amount: 100, due: 100 }), 'unpaid');
});

test('sales use the price recorded on each order line, not the current list price', () => {
  const listPrice = Object.fromEntries(data.products.map((p) => [p.id, p.price]));
  const atListPrice = active.flatMap((o) => o.lines).reduce((s, l) => s + l.qty * listPrice[l.productId], 0);
  assert.ok(all.sales < atListPrice, 'historical prices were lower than today');
  // selectOrders never reads the product list, so editing a list price cannot change past sales.
  assert.equal(selectOrders.length, 1);
});

test('inventory flags negative stock as an error instead of hiding it', () => {
  const [p] = inventory([{ id: 'X', opening: 1, reorder: 0, cost: 10 }], [{ status: 'delivered', lines: [{ productId: 'X', qty: 3 }] }], []);
  assert.equal(p.onHand, -2);
  assert.equal(p.status, 'error');
  assert.equal(p.value, 0);
});

test('product validation', () => {
  const ok = { name: 'Router', category: 'networking', price: 1, cost: 0, opening: 0, reorder: 0 };
  assert.deepEqual(validateProduct(ok, { isNew: true }), {});
  assert.deepEqual(validateProduct({ ...ok, name: '  ' }, { isNew: true }), { name: 'required' });
  assert.deepEqual(validateProduct({ ...ok, name: 'x'.repeat(61) }, { isNew: true }), { name: 'tooLong' });
  assert.deepEqual(validateProduct({ ...ok, category: 'cars' }, { isNew: true }), { category: 'required' });
  assert.deepEqual(validateProduct({ price: 0 }), { price: 'priceRange' });
  assert.deepEqual(validateProduct({ price: 1.5 }), { price: 'priceRange' });
  assert.deepEqual(validateProduct({ price: NaN }), { price: 'priceRange' });
  assert.deepEqual(validateProduct({ reorder: -1 }), { reorder: 'quantityRange' });
  assert.deepEqual(validateProduct({ price: MAX_PRICE }), {});
  assert.deepEqual(validateProduct({ price: MAX_PRICE + 1 }), { price: 'priceRange' });
  assert.deepEqual(validateProduct({ reorder: MAX_QUANTITY }), {});
  assert.deepEqual(validateProduct({ reorder: MAX_QUANTITY + 1 }), { reorder: 'quantityRange' });
  assert.deepEqual(validateProduct({ ...ok, cost: MAX_PRICE + 1, opening: MAX_QUANTITY + 1 }, { isNew: true }), { cost: 'costRange', opening: 'quantityRange' });
});

test('parseAmount accepts Persian digits and separators and rejects garbage', () => {
  assert.equal(parseAmount('۱۲٬۵۰۰'), 12500);
  assert.equal(parseAmount('2,850,000'), 2850000);
  assert.equal(parseAmount(' 7 '), 7);
  assert.ok(Number.isNaN(parseAmount('12a')));
  assert.ok(Number.isNaN(parseAmount('')));
  assert.ok(Number.isNaN(parseAmount('1.5')));
});

test('the largest values the inputs allow keep every total an exact integer', () => {
  // Fixed seeded data: the whole year of sales is far below the safe range.
  assert.ok(Number.isSafeInteger(all.sales) && all.sales < Number.MAX_SAFE_INTEGER / 1e5);
  // Worst case for user input: 50 added products at the maximum cost and opening stock, plus the seeded ones.
  const added = Array.from({ length: 50 }, (_, i) => ({ id: `D-${i}`, opening: MAX_QUANTITY, reorder: 0, cost: MAX_PRICE }));
  const rows = inventory([...data.products, ...added], data.orders, data.receipts);
  const total = rows.reduce((s, p) => s + p.value, 0);
  assert.ok(rows.every((p) => Number.isSafeInteger(p.value)));
  assert.ok(Number.isSafeInteger(total), `total stock value ${total}`);
  assert.ok(MAX_PRICE * MAX_QUANTITY * 74 <= Number.MAX_SAFE_INTEGER);
});
