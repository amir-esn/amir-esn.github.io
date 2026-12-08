import test from 'node:test';
import assert from 'node:assert/strict';
import { generate, priceInMonth } from '../../src/features/arya-demo/data.js';
import { inventory, isActive } from '../../src/features/arya-demo/logic.js';

const data = generate();

test('generation is deterministic', () => assert.deepEqual(generate(), data));

test('ids are unique and every order references known customers and products', () => {
  const productIds = new Set(data.products.map((p) => p.id));
  const customerIds = new Set(data.customers.map((c) => c.id));
  assert.equal(new Set(data.orders.map((o) => o.id)).size, data.orders.length);
  for (const o of data.orders) {
    assert.ok(customerIds.has(o.customerId));
    for (const l of o.lines) assert.ok(productIds.has(l.productId));
  }
});

test('amounts are whole toman and orders are internally consistent', () => {
  for (const o of data.orders) {
    assert.equal(o.total, o.lines.reduce((s, l) => s + l.qty * l.unitPrice, 0));
    assert.ok(Number.isSafeInteger(o.total) && Number.isSafeInteger(o.paid));
    assert.ok(o.paid >= 0 && o.paid <= o.total);
    for (const l of o.lines) assert.ok(l.qty > 0 && l.unitPrice > 0 && l.unitCost > 0 && l.unitCost < l.unitPrice);
    if (!isActive(o)) assert.equal(o.paid, 0);
  }
});

test('the dataset covers the cases the demo needs to show', () => {
  const active = data.orders.filter(isActive);
  assert.ok(data.orders.some((o) => !isActive(o)), 'cancelled orders');
  assert.ok(active.some((o) => o.paid === o.total), 'fully paid');
  assert.ok(active.some((o) => o.paid > 0 && o.paid < o.total), 'partly paid');
  assert.ok(active.some((o) => o.paid === 0), 'unpaid');
  assert.equal(new Set(active.map((o) => o.month)).size, 12, 'every month has sales');
  const statuses = new Set(inventory(data.products, data.orders, data.receipts).map((p) => p.status));
  for (const s of ['ok', 'low', 'out']) assert.ok(statuses.has(s), `stock status ${s}`);
});

test('stock never goes negative', () => {
  assert.ok(inventory(data.products, data.orders, data.receipts).every((p) => p.onHand >= 0));
});

test('earlier orders carry the lower historical price', () => {
  assert.ok(priceInMonth(1_000_000, 1) < priceInMonth(1_000_000, 12));
  assert.equal(priceInMonth(48_500_000, 12), 48_500_000);
  const early = data.orders.find((o) => o.month === 1).lines[0];
  const product = data.products.find((p) => p.id === early.productId);
  assert.ok(early.unitPrice < product.price);
});
