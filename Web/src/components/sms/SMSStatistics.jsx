import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

// stats = { total, pending, sent, delivered, failed, deliveryRate, daily: [{ label, success, failed }] }
export default function SMSStatistics({ stats, showChart = true }) {
  if (!stats) return null;
  const cards = [
    { label: "Total messages", value: stats.total, cls: "" },
    { label: "Pending", value: stats.pending, cls: "pending" },
    { label: "Sent", value: stats.sent, cls: "sent" },
    { label: "Delivered", value: stats.delivered, cls: "delivered" },
    { label: "Failed", value: stats.failed, cls: "failed" },
    { label: "Delivery rate", value: `${stats.deliveryRate}%`, cls: "rate" },
  ];

  return (
    <>
      <div className="stat-grid">
        {cards.map((c) => (
          <div key={c.label} className={`stat-card stat-${c.cls}`}>
            <span className="stat-value">{c.value}</span>
            <span className="stat-label">{c.label}</span>
          </div>
        ))}
      </div>

      {showChart && stats.daily?.length > 0 && (
        <>
          <h3 className="section-title">Last 7 days</h3>
          <div className="panel chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.daily} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e3ecfa" />
                <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="success" name="Sent / delivered" fill="#16a34a" radius={[4, 4, 0, 0]} />
                <Bar dataKey="failed" name="Failed" fill="#dc2626" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </>
  );
}
