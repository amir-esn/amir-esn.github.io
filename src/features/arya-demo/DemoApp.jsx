import { useEffect, useMemo, useState } from 'react';
import { generate } from './data.js';
import { selectOrders, inventory } from './logic.js';
import { useDemoStore } from './useDemoStore.js';
import { T } from './i18n.js';
import { formatters } from './format.js';
import Filters, { NO_FILTERS } from './components/Filters.jsx';
import DashboardTab from './tabs/DashboardTab.jsx';
import OrdersTab from './tabs/OrdersTab.jsx';
import CustomersTab from './tabs/CustomersTab.jsx';
import ProductsTab from './tabs/ProductsTab.jsx';
import InventoryTab from './tabs/InventoryTab.jsx';
import ThemeToggle from '../../components/ThemeToggle.jsx';
import Brand from '../../components/Brand.jsx';
import { EMAIL } from '../../content/site.js';
import { mailto, applyDocumentLang } from '../../lib/route.js';

const DATA = generate();
const VIEWS = { dashboard: DashboardTab, orders: OrdersTab, customers: CustomersTab, products: ProductsTab, inventory: InventoryTab };

export default function DemoApp() {
  const [lang, setLang] = useState(() => (new URLSearchParams(window.location.search).get('lang') === 'fa' ? 'fa' : 'en'));
  const [view, setView] = useState('dashboard');
  const [filters, setFilters] = useState(NO_FILTERS);
  const store = useDemoStore(DATA.products);
  const t = T[lang];
  const fmt = useMemo(() => formatters(lang), [lang]);

  useEffect(() => { applyDocumentLang(lang); }, [lang]);
  const switchLang = () => {
    const next = lang === 'fa' ? 'en' : 'fa';
    setLang(next);
    window.history.replaceState(null, '', `?lang=${next}`);
  };

  const orders = useMemo(() => selectOrders(DATA.orders, filters), [filters]);
  const stock = useMemo(() => inventory(store.products, DATA.orders, DATA.receipts)
    .filter((p) => !filters.category || p.category === filters.category), [store.products, filters.category]);
  const View = VIEWS[view];

  return (
    <div className="demo">
      <a className="skip" href="#main">{lang === 'fa' ? 'رفتن به محتوا' : 'Skip to content'}</a>
      <header className="site-header">
        <div className="bar">
          <Brand href={lang === 'fa' ? '/fa/' : '/'}><span aria-hidden="true">←</span> Portfolio</Brand>
          <span className="demo-title">{t.title} <span className="badge accent">{t.badge}</span></span>
          <div className="tools">
            <button type="button" className="lang" onClick={switchLang} lang={lang === 'fa' ? 'en' : 'fa'}>{t.other}</button>
            <ThemeToggle label={t.theme} />
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <p className="banner" role="note">{t.banner}</p>
        {store.notice && (
          <p className="notice" role="status">{t.notices[store.notice]} <button type="button" className="link-btn" onClick={store.dismissNotice}>{t.dismiss}</button></p>
        )}
        <Filters t={t} lang={lang} value={filters} onChange={setFilters} />
        <div className="segmented views" role="group" aria-label={t.viewsLabel}>
          {Object.keys(VIEWS).map((k) => <button key={k} type="button" data-view={k} aria-pressed={view === k} onClick={() => setView(k)}>{t.views[k]}</button>)}
        </div>
        <section aria-label={t.views[view]}>
          <View t={t} lang={lang} fmt={fmt} view={orders} stock={stock} customers={DATA.customers} filters={filters}
            products={store.products} editProduct={store.editProduct} addProduct={store.addProduct} />
        </section>
        <div className="actions demo-actions">
          <button type="button" className="btn ghost" onClick={() => { store.reset(); setFilters(NO_FILTERS); }}>{t.reset}</button>
          <a className="btn" href={mailto(EMAIL, t.request)}>{t.request}</a>
        </div>
      </main>
    </div>
  );
}
