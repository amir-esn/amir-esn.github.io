import DataTable from '../components/DataTable.jsx';
import Badge from '../components/Badge.jsx';
import { CATEGORIES } from '../data.js';

const TONE = { ok: 'ok', low: 'warn', out: 'danger', error: 'danger' };

export default function InventoryTab({ t, lang, fmt, stock }) {
  return (
    <DataTable caption={t.views.inventory} rows={stock} rowKey={(p) => p.id} columns={[
      { key: 'id', label: t.cols.code, render: (p) => <bdi>{p.id}</bdi> },
      { key: 'name', label: t.cols.name, render: (p) => p.name[lang] },
      { key: 'category', label: t.cols.category, render: (p) => CATEGORIES.find((c) => c.id === p.category)[lang] },
      { key: 'opening', label: t.cols.opening, num: true, render: (p) => fmt.n(p.opening) },
      { key: 'received', label: t.cols.receivedQty, num: true, render: (p) => fmt.n(p.received) },
      { key: 'sold', label: t.cols.sold, num: true, render: (p) => fmt.n(p.sold) },
      { key: 'onHand', label: t.cols.onHand, num: true, render: (p) => fmt.n(p.onHand) },
      { key: 'reorder', label: t.cols.reorder, num: true, render: (p) => fmt.n(p.reorder) },
      { key: 'value', label: t.cols.value, num: true, render: (p) => fmt.n(p.value) },
      { key: 'stock', label: t.cols.stock, render: (p) => <Badge tone={TONE[p.status]}>{t.stock[p.status]}</Badge> },
    ]} />
  );
}
