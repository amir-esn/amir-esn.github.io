// Pure business rules for the demo. No React and no browser APIs, so everything here is unit-tested.
import { CATEGORIES, REPORT_MONTH } from './data.js';

const sum = (list, f) => list.reduce((s, x) => s + f(x), 0);
export const isActive = (order) => order.status !== 'cancelled';

/** Splits an integer amount in proportion to weights; the parts are integers and always add up to the amount. */
export function allocate(amount, weights) {
  const total = sum(weights, (w) => w);
  if (!total) return weights.map(() => 0);
  const raw = weights.map((w) => (amount * w) / total);
  const parts = raw.map(Math.floor);
  const order = raw.map((x, i) => [x - Math.floor(x), i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  const remainder = amount - sum(parts, (p) => p); // computed once: parts change inside the loop
  for (let k = 0; k < remainder; k++) parts[order[k][1]] += 1;
  return parts;
}

/**
 * Applies filters to active orders. Month, province, channel and customer type select whole orders;
 * category keeps only matching lines. The unpaid balance of an order is split over its lines by amount.
 */
export function selectOrders(orders, filters = {}) {
  const { month, province, channel, customerType, category } = filters;
  const out = [];
  for (const o of orders) {
    if (!isActive(o)) continue;
    if ((month && o.month !== Number(month)) || (province && o.province !== province)
      || (channel && o.channel !== channel) || (customerType && o.customerType !== customerType)) continue;
    const amounts = o.lines.map((l) => l.qty * l.unitPrice);
    const lineDue = allocate(o.total - o.paid, amounts);
    const keep = o.lines.map((l) => !category || l.category === category);
    if (!keep.some(Boolean)) continue;
    const lines = o.lines.filter((_, i) => keep[i]);
    const amount = sum(lines, (l) => l.qty * l.unitPrice);
    const due = sum(lineDue.filter((_, i) => keep[i]), (d) => d);
    out.push({ ...o, lines, amount, cost: sum(lines, (l) => l.qty * l.unitCost), due, overdue: due > 0 && o.dueMonth <= REPORT_MONTH });
  }
  return out;
}

export function summarize(view) {
  const sales = sum(view, (o) => o.amount);
  const grossProfit = sales - sum(view, (o) => o.cost);
  return {
    sales, grossProfit,
    margin: sales ? grossProfit / sales : null,
    orders: view.length,
    averageOrder: view.length ? Math.round(sales / view.length) : 0,
    receivables: sum(view, (o) => o.due),
    overdue: sum(view.filter((o) => o.overdue), (o) => o.due),
  };
}

export const paymentStatus = (o) => (o.due === 0 ? 'paid' : o.due < o.amount ? 'partial' : 'unpaid');

export function monthlySales(view) {
  const months = Array(12).fill(0);
  for (const o of view) months[o.month - 1] += o.amount;
  return months;
}

export function salesByCategory(view) {
  const totals = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0]));
  for (const o of view) for (const l of o.lines) totals[l.category] += l.qty * l.unitPrice;
  return totals;
}

export function customerSummary(view) {
  const map = new Map();
  for (const o of view) {
    const row = map.get(o.customerId) ?? { customerId: o.customerId, orders: 0, sales: 0, due: 0, overdue: 0 };
    row.orders += 1; row.sales += o.amount; row.due += o.due; if (o.overdue) row.overdue += o.due;
    map.set(o.customerId, row);
  }
  return [...map.values()].sort((a, b) => b.sales - a.sales);
}

/** Current stock per product from opening stock, received purchases and active orders. Ignores sales filters by design. */
export function inventory(products, orders, receipts) {
  const sold = {}; const received = {};
  for (const o of orders) if (isActive(o)) for (const l of o.lines) sold[l.productId] = (sold[l.productId] ?? 0) + l.qty;
  for (const r of receipts) received[r.productId] = (received[r.productId] ?? 0) + r.quantity;
  return products.map((p) => {
    const onHand = p.opening + (received[p.id] ?? 0) - (sold[p.id] ?? 0);
    return {
      ...p, received: received[p.id] ?? 0, sold: sold[p.id] ?? 0, onHand,
      value: Math.max(onHand, 0) * p.cost,
      status: onHand < 0 ? 'error' : onHand === 0 ? 'out' : onHand <= p.reorder ? 'low' : 'ok',
    };
  });
}

// Input limits. With at most 74 products (24 seeded + 50 added), the largest possible stock value is
// 74 × 10,000 × 10,000,000,000 = 7.4e15 toman, below Number.MAX_SAFE_INTEGER (about 9.0e15), so every
// sum and product in the demo stays an exact integer.
export const MAX_PRICE = 10_000_000_000;
export const MAX_QUANTITY = 10_000;
const inRange = (n, min, max) => Number.isSafeInteger(n) && n >= min && n <= max;

/** Returns { field: errorCode } for a product draft. Empty object means valid. */
export function validateProduct(p, { isNew = false } = {}) {
  const errors = {};
  if (isNew) {
    const name = typeof p.name === 'string' ? p.name.trim() : '';
    if (!name) errors.name = 'required';
    else if (name.length > 60) errors.name = 'tooLong';
    if (!CATEGORIES.some((c) => c.id === p.category)) errors.category = 'required';
    if (!inRange(p.cost, 0, MAX_PRICE)) errors.cost = 'costRange';
    if (!inRange(p.opening, 0, MAX_QUANTITY)) errors.opening = 'quantityRange';
  }
  if ('price' in p && !inRange(p.price, 1, MAX_PRICE)) errors.price = 'priceRange';
  if ('reorder' in p && !inRange(p.reorder, 0, MAX_QUANTITY)) errors.reorder = 'quantityRange';
  return errors;
}

/** Parses a user-typed number; Persian and Arabic digits and thousands separators are accepted. */
export function parseAmount(text) {
  const normalized = String(text).trim()
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[,،٬\s]/g, '');
  return /^-?\d+$/.test(normalized) ? Number(normalized) : NaN;
}
