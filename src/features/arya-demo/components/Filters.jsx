import { CATEGORIES, PROVINCES, CHANNELS, CUSTOMER_TYPES } from '../data.js';

export const NO_FILTERS = { month: '', province: '', channel: '', customerType: '', category: '' };

export default function Filters({ t, lang, value, onChange }) {
  const options = {
    month: t.months.map((m, i) => [String(i + 1), m]),
    province: PROVINCES.map((x) => [x.id, x[lang]]),
    channel: CHANNELS.map((x) => [x.id, x[lang]]),
    customerType: CUSTOMER_TYPES.map((x) => [x.id, x[lang]]),
    category: CATEGORIES.map((x) => [x.id, x[lang]]),
  };
  const active = Object.values(value).some(Boolean);
  return (
    <fieldset className="filters">
      <legend className="visually-hidden">{Object.values(t.filters).join(', ')}</legend>
      {Object.entries(options).map(([key, list]) => (
        <label key={key}>{t.filters[key]}
          <select data-filter={key} value={value[key]} onChange={(e) => onChange({ ...value, [key]: e.target.value })}>
            <option value="">{t.all}</option>
            {list.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
          </select>
        </label>
      ))}
      <button type="button" className="btn ghost small" disabled={!active} onClick={() => onChange(NO_FILTERS)}>{t.clear}</button>
      <p className="filter-note">{t.filterNote}</p>
    </fieldset>
  );
}
