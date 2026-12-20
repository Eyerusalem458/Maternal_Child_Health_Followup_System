import Button from "../common/Button";

const escapeCell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;

// Downloads the rows as a CSV file (opens in Excel). columns: [{ key, label }]
export default function ExportReport({ filename, columns, rows }) {
  const handleExport = () => {
    const head = columns.map((c) => escapeCell(c.label)).join(",");
    const body = rows.map((r) => columns.map((c) => escapeCell(r[c.key])).join(","));
    const blob = new Blob(["\ufeff" + [head, ...body].join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename}-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="action-row" style={{ marginTop: 0 }}>
      <Button onClick={handleExport} disabled={rows.length === 0}>Export CSV</Button>
      <Button variant="secondary" onClick={() => window.print()}>Print</Button>
    </div>
  );
}
