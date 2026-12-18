import StatisticCard from '../../components/dashboard/StatisticCard'
import { sampleStats } from '../../data/sampleData'

function SupervisorDashboard() {
  return (
    <>
      <p className="sample-banner">Showing sample data (backend not connected yet)</p>

      <section className="stats-grid">
        {sampleStats.map((s) => (
          <StatisticCard key={s.label} {...s} />
        ))}
      </section>

      <section className="panel">
        <h2>Charts and recent activity</h2>
        <p className="muted">We will add these in a later step.</p>
      </section>
    </>
  )
}

export default SupervisorDashboard