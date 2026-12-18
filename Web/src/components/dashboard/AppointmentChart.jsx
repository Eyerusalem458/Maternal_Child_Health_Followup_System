import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { APPOINTMENT_LABELS } from '../../api/appointment.api'

const COLORS = { scheduled: '#2563eb', completed: '#16a34a', missed: '#dc2626', cancelled: '#94a3b8' }

// data: [{ name: "scheduled", value: 5 }, ...]
function AppointmentChart({ data }) {
  const rows = data.map((d) => ({ ...d, label: APPOINTMENT_LABELS[d.name] || d.name }))
  return (
    <div className="panel chart-card">
      <h3 className="chart-title">Appointments by status</h3>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={rows} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e3ecfa" vertical={false} />
          <XAxis dataKey="label" interval={0} tick={{ fontSize: 12 }} />
          <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
          <Tooltip />
          <Bar dataKey="value" name="Appointments" radius={[8, 8, 0, 0]}>
            {rows.map((r) => (
              <Cell key={r.name} fill={COLORS[r.name] || '#2563eb'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default AppointmentChart
