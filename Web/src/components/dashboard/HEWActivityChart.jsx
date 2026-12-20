import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

// data: [{ name: "Meseret", visits: 3, followups: 1 }, ...]
function HEWActivityChart({ data }) {
  return (
    <div className="panel chart-card">
      <h3 className="chart-title">Health extension worker activity</h3>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e3ecfa" vertical={false} />
          <XAxis dataKey="name" interval={0} tick={{ fontSize: 12 }} />
          <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="visits" name="Home visits done" fill="#1d4ed8" radius={[6, 6, 0, 0]} />
          <Bar dataKey="followups" name="Follow-ups completed" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default HEWActivityChart
