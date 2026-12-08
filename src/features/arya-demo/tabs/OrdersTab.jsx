import DataTable from '../components/DataTable.jsx';
import Badge from '../components/Badge.jsx';
import { CHANNELS } from '../data.js';
import { paymentStatus } from '../logic.js';

const TONE = { paid: 'ok', partial: 'warn', unpaid: 'danger' };

export default function OrdersTab({ t, lang, fmt, view, customers, filters }) {
  const names = Object.fromEntries(customers.map((c) => [c.id, c.name[lang]]));
  const rows = [...view].sort((a, b) => b.month - a.month || b.id.localeCompare(a.id));
  if (!rows.length) return <p className="empty">{t.empty}</p>;
  return (
    <>
      {filters.category && <p className="muted small">{t.categoryLines}</p>}
      <DataTable caption={t.views.orders} rows={rows} rowKey={(o) => o.id} limit={60} showing={t.showing} columns={[
        { key: 'id', label: t.cols.order, render: (o) => <bdi>{o.id}</bdi> },
        { key: 'month', label: t.cols.month, render: (o) => t.months[o.month - 1] },
        { key: 'customer', label: t.cols.customer, render: (o) => names[o.customerId] },
        { key: 'channel', label: t.cols.channel, render: (o) => CHANNELS.find((c) => c.id === o.channel)[lang] },
        { key: 'status', label: t.cols.status, render: (o) => { const s = paymentStatus(o); return <>{<Badge tone={TONE[s]}>{t.pay[s]}</Badge>}{o.overdue && <Badge tone="danger">{t.pay.overdue}</Badge>}</>; } },
        { key: 'amount', label: t.cols.amount, num: true, render: (o) => fmt.n(o.amount) },
        { key: 'received', label: t.cols.received, num: true, render: (o) => fmt.n(o.amount - o.due) },
        { key: 'due', label: t.cols.due, num: true, render: (o) => fmt.n(o.due) },
      ]} />
    </>
  );
}
