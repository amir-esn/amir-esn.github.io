import { useState } from 'react';
import DataTable from '../components/DataTable.jsx';
import { CATEGORIES } from '../data.js';
import { parseAmount } from '../logic.js';

/** Number cell that commits on blur or Enter, shows the validation message inline and reverts on Escape. */
function EditableNumber({ id, label, value, onCommit, t, fmt }) {
  const [text, setText] = useState(null);
  const [error, setError] = useState(null);
  const errorId = `${id}-error`;
  const commit = () => {
    if (text === null) return;
    const errors = onCommit(parseAmount(text));
    const code = Object.values(errors)[0];
    if (code) setError(code); else { setError(null); setText(null); }
  };
  return (
    <span className="editable">
      <input inputMode="numeric" aria-label={label} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined}
        value={text ?? fmt.n(value)} onChange={(e) => setText(e.target.value)} onBlur={commit}
        onKeyDown={(e) => { if (e.key === 'Enter') commit(); if (e.key === 'Escape') { setText(null); setError(null); } }} />
      {error && <span id={errorId} className="field-error" role="alert">{t.errors[error]}</span>}
    </span>
  );
}

const EMPTY = { name: '', category: CATEGORIES[0].id, price: '', cost: '', opening: '', reorder: '' };

function AddProductForm({ t, lang, onAdd }) {
  const [draft, setDraft] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const submit = (e) => {
    e.preventDefault();
    const numeric = Object.fromEntries(['price', 'cost', 'opening', 'reorder'].map((k) => [k, parseAmount(draft[k])]));
    const result = onAdd({ ...draft, ...numeric });
    setErrors(result);
    if (!Object.keys(result).length) setDraft(EMPTY);
  };
  const field = (key, type = 'text') => (
    <label key={key}>{t.products[key]}
      <input name={key} type="text" inputMode={type === 'number' ? 'numeric' : undefined} value={draft[key]}
        aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `add-${key}-error` : undefined}
        onChange={(e) => setDraft({ ...draft, [key]: e.target.value })} />
      {errors[key] && <span id={`add-${key}-error`} className="field-error">{t.errors[errors[key]]}</span>}
    </label>
  );
  return (
    <form className="panel add-form" onSubmit={submit} noValidate aria-labelledby="add-title">
      <h2 id="add-title">{t.products.addTitle}</h2>
      {field('name')}
      <label>{t.products.category}
        <select name="category" value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })}>
          {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c[lang]}</option>)}
        </select>
      </label>
      {['price', 'cost', 'opening', 'reorder'].map((k) => field(k, 'number'))}
      <button className="btn" type="submit">{t.products.add}</button>
      {errors.form && <p className="field-error form-error" role="alert">{t.errors[errors.form]}</p>}
    </form>
  );
}

export default function ProductsTab({ t, lang, fmt, products, editProduct, addProduct }) {
  const [q, setQ] = useState('');
  const needle = q.trim().toLowerCase();
  const rows = products.filter((p) => !needle || `${p.id} ${p.name.en} ${p.name.fa}`.toLowerCase().includes(needle));
  return (
    <>
      <p className="muted">{t.products.note}</p>
      <label className="search">{t.products.search}<input type="search" value={q} onChange={(e) => setQ(e.target.value)} /></label>
      <DataTable caption={t.views.products} rows={rows} rowKey={(p) => p.id} columns={[
        { key: 'id', label: t.cols.code, render: (p) => <bdi>{p.id}</bdi> },
        { key: 'name', label: t.cols.name, render: (p) => p.name[lang] },
        { key: 'category', label: t.cols.category, render: (p) => CATEGORIES.find((c) => c.id === p.category)[lang] },
        { key: 'price', label: t.cols.price, num: true, render: (p) => <EditableNumber key={p.price} id={`price-${p.id}`} label={`${t.cols.price} ${p.id}`} value={p.price} t={t} fmt={fmt} onCommit={(price) => editProduct(p.id, { price })} /> },
        { key: 'cost', label: t.cols.cost, num: true, render: (p) => fmt.n(p.cost) },
        { key: 'reorder', label: t.cols.reorder, num: true, render: (p) => <EditableNumber key={p.reorder} id={`reorder-${p.id}`} label={`${t.cols.reorder} ${p.id}`} value={p.reorder} t={t} fmt={fmt} onCommit={(reorder) => editProduct(p.id, { reorder })} /> },
      ]} />
      <AddProductForm t={t} lang={lang} onAdd={addProduct} />
    </>
  );
}
