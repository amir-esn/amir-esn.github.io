export function formatters(lang) {
  const locale = lang === 'fa' ? 'fa-IR' : 'en-US';
  const number = new Intl.NumberFormat(locale);
  const percent = new Intl.NumberFormat(locale, { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return {
    n: (x) => number.format(x),
    pct: (x) => (x == null ? '—' : percent.format(x)),
    millions: (x) => number.format(Math.round(x / 1e6)),
  };
}
