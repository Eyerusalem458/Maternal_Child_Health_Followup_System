// columns: [{ key, label, sum?: true, render?: (row) => node }]
// Columns marked sum: true get a total in the last row.
export default function ReportTable({ columns, rows, emptyText = "No data for the selected filters" }) {
  const hasTotals = columns.some((c) => c.sum) && rows.length > 0;
  return (
    <div className="table-wrap">
      <table className="data-table report-table">
        <thead>
          <tr>{columns.map((c) => <th key={c.key}>{c.label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr><td colSpan={columns.length} className="table-empty">{emptyText}</td></tr>
          ) : (
            rows.map((r, i) => (
              <tr key={r.id ?? i}>
                {columns.map((c) => <td key={c.key}>{c.render ? c.render(r) : r[c.key]}</td>)}
              </tr>
            ))
          )}
        </tbody>
        {hasTotals && (
          <tfoot>
            <tr>
              {columns.map((c, i) => (
                <td key={c.key}>{c.sum ? rows.reduce((t, r) => t + (Number(r[c.key]) || 0), 0) : i === 0 ? "Total" : ""}</td>
              ))}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
