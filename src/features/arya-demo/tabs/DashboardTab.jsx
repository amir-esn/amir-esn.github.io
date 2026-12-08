import BarChart from '../components/BarChart.jsx';
import { CATEGORIES } from '../data.js';
import { summarize, monthlySales, salesByCategory, customerSummary } from '../logic.js';

function KpiGroup({ title, note, items }) {
  return (
    <section className="kpi-group" aria-label={title}>
      <h2>{title}{note && <span className="muted"> · {note}</span>}</h2>
      <dl>{items.map(([id, name, value]) => <div key={id} data-kpi={id}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
    </section>
  );
}

export default function DashboardTab({ t, lang, fmt, view, stock, customers, filters }) {
  const k = summarize(view);
  const names = Object.fromEntries(customers.map((c) => [c.id, c.name[lang]]));
  const byCategory = salesByCategory(view);
  return (
    <>
      <div className="kpi-row">
        <KpiGroup title={t.groups.sales} items={[
          ['sales', t.kpi.sales, fmt.n(k.sales)], ['grossProfit', t.kpi.grossProfit, fmt.n(k.grossProfit)],
          ['margin', t.kpi.margin, fmt.pct(k.margin)], ['orders', t.kpi.orders, fmt.n(k.orders)], ['averageOrder', t.kpi.averageOrder, fmt.n(k.averageOrder)],
        ]} />
        <KpiGroup title={t.groups.receivables} note={t.asOf} items={[
          ['receivables', t.kpi.receivables, fmt.n(k.receivables)], ['overdue', t.kpi.overdue, fmt.n(k.overdue)],
        ]} />
        <KpiGroup title={t.groups.inventory} items={[
          ['value', t.kpi.value, fmt.n(stock.reduce((s, p) => s + p.value, 0))],
          ['attention', t.kpi.attention, fmt.n(stock.filter((p) => p.status !== 'ok').length)],
        ]} />
      </div>
      <p className="muted small">{t.currency}</p>
      {!view.length ? <p className="empty">{t.empty}</p> : (
        <div className="charts">
          <BarChart title={t.charts.monthly} unit={t.millions} format={fmt.millions}
            rows={monthlySales(view).map((v, i) => ({ key: i, label: t.months[i], value: v, highlight: filters.month === String(i + 1) }))} />
          <BarChart title={t.charts.category} unit={t.millions} format={fmt.millions}
            rows={CATEGORIES.map((c) => ({ key: c.id, label: c[lang], value: byCategory[c.id] }))} />
          <BarChart title={t.charts.customers} unit={t.millions} format={fmt.millions}
            rows={customerSummary(view).slice(0, 6).map((c) => ({ key: c.customerId, label: names[c.customerId], value: c.sales }))} />
        </div>
      )}
    </>
  );
}
