import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { FOLLOWUP_LABELS } from '../../api/followup.api'

const COLORS = { pending: '#d97706', overdue: '#dc2626', completed: '#16a34a' }

// data: [{ name: "pending", value: 5 }, ...]
function FollowupChart({ data }) {
  const rows = data.map((d) => ({ ...d, label: FOLLOWUP_LABELS[d.name] || d.name }))
  return (
    <div className="panel chart-card">
      <h3 className="chart-title">Follow-ups by status</h3>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie data={rows} dataKey="value" nameKey="label" innerRadius={55} outerRadius={85} paddingAngle={3}>
            {rows.map((r) => (
              <Cell key={r.name} fill={COLORS[r.name] || '#2563eb'} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default FollowupChart
