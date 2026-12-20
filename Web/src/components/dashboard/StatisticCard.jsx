function StatisticCard({ label, value, note, icon }) {
  return (
    <div className="stat-card sup-stat">
      <div className="stat-icon">{icon}</div>
      <div>
        <p className="stat-label">{label}</p>
        <h3 className="stat-value">{Number(value).toLocaleString()}</h3>
        <p className="stat-note">{note}</p>
      </div>
    </div>
  )
}

export default StatisticCard
