/** Horizontal bars with visible values, so the chart reads without colour or hover. */
export default function BarChart({ title, unit, rows, format }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <figure className="chart">
      <figcaption>{title} <span className="muted">({unit})</span></figcaption>
      <ul>
        {rows.map((r) => (
          <li key={r.key} data-highlight={r.highlight || undefined}>
            <span className="chart-label">{r.label}</span>
            <span className="chart-track" aria-hidden="true"><span style={{ inlineSize: `${(r.value / max) * 100}%` }} /></span>
            <span className="chart-value">{format(r.value)}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
