function StatisticCard({ label, value, note, icon }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div>
        <p className="stat-label">{label}</p>
        <h3 className="stat-value">{value.toLocaleString()}</h3>
        <p className="stat-note">{note}</p>
      </div>
    </div>
  )
}

export default StatisticCard