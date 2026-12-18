import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { STATUS_LABELS } from '../../api/referral.api'

const COLORS = { pending: '#d97706', accepted: '#2563eb', completed: '#16a34a', rejected: '#dc2626' }

// data: [{ name: "pending", value: 3 }, ...]
function ReferralChart({ data }) {
  const rows = data.map((d) => ({ ...d, label: STATUS_LABELS[d.name] || d.name }))
  return (
    <div className="panel chart-card">
      <h3 className="chart-title">Referrals by status</h3>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie data={rows} dataKey="value" nameKey="label" outerRadius={85} paddingAngle={2}>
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

export default ReferralChart
