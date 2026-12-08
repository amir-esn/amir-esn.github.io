import DataTable from '../components/DataTable.jsx';
import { CUSTOMER_TYPES, PROVINCES } from '../data.js';
import { customerSummary } from '../logic.js';

export default function CustomersTab({ t, lang, fmt, view, customers }) {
  const byId = Object.fromEntries(customers.map((c) => [c.id, c]));
  const rows = customerSummary(view);
  if (!rows.length) return <p className="empty">{t.empty}</p>;
  return (
    <DataTable caption={t.views.customers} rows={rows} rowKey={(r) => r.customerId} columns={[
      { key: 'name', label: t.cols.customer, render: (r) => byId[r.customerId].name[lang] },
      { key: 'type', label: t.cols.type, render: (r) => CUSTOMER_TYPES.find((x) => x.id === byId[r.customerId].type)[lang] },
      { key: 'province', label: t.cols.province, render: (r) => PROVINCES.find((x) => x.id === byId[r.customerId].province)[lang] },
      { key: 'orders', label: t.cols.orders, num: true, render: (r) => fmt.n(r.orders) },
      { key: 'sales', label: t.cols.sales, num: true, render: (r) => fmt.n(r.sales) },
      { key: 'due', label: t.cols.due, num: true, render: (r) => fmt.n(r.due) },
      { key: 'overdue', label: t.cols.overdue, num: true, render: (r) => fmt.n(r.overdue) },
    ]} />
  );
}
