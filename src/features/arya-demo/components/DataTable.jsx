/** Accessible, horizontally scrollable table. Columns: { key, label, num?, render(row) }. */
export default function DataTable({ caption, columns, rows, rowKey, limit, showing }) {
  const shown = limit ? rows.slice(0, limit) : rows;
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label={caption}>
      <table>
        <caption>{caption}{limit && rows.length > limit && <span className="muted"> · {showing(shown.length, rows.length)}</span>}</caption>
        <thead><tr>{columns.map((c) => <th key={c.key} scope="col" className={c.num ? 'num' : undefined}>{c.label}</th>)}</tr></thead>
        <tbody>
          {shown.map((row) => (
            <tr key={rowKey(row)}>{columns.map((c) => <td key={c.key} className={c.num ? 'num' : undefined}>{c.render(row)}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
