import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

// data: [{ month: "Jul", completed: 118, missed: 14 }, ...]
function HomeVisitChart({ data }) {
  return (
    <div className="panel chart-card">
      <h3 className="chart-title">Home visits per month</h3>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={data} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e3ecfa" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="completed" name="Completed" stroke="#1d4ed8" strokeWidth={3} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="missed" name="Missed" stroke="#dc2626" strokeWidth={2} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default HomeVisitChart
