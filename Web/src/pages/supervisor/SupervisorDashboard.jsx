import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getDashboardSummary } from '../../api/report.api'
import { useAuth } from '../../hooks/useAuth'
import Loader from '../../components/common/Loader'
import StatisticCard from '../../components/dashboard/StatisticCard'
import AppointmentChart from '../../components/dashboard/AppointmentChart'
import FollowupChart from '../../components/dashboard/FollowupChart'
import HomeVisitChart from '../../components/dashboard/HomeVisitChart'
import ReferralChart from '../../components/dashboard/ReferralChart'
import HEWActivityChart from '../../components/dashboard/HEWActivityChart'

function SupervisorDashboard() {
  const { user } = useAuth()
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getDashboardSummary()
      .then((res) => setSummary(res.data.data))
      .catch(() => setError('Could not load the dashboard.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Supervisor Dashboard</h1>
          <p className="muted">Welcome, {user?.name}. Overview of mothers, children and follow-up activity.</p>
        </div>
        <Link className="btn btn-primary" to="/supervisor/reports">View reports</Link>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <p className="form-error">{error}</p>
      ) : (
        <>
          <p className="sample-banner">Showing sample data (backend not connected yet)</p>

          <section className="stats-grid">
            {summary.stats.map((s) => (
              <StatisticCard key={s.label} {...s} />
            ))}
          </section>

          <section className="chart-grid">
            <AppointmentChart data={summary.appointmentsByStatus} />
            <FollowupChart data={summary.followupsByStatus} />
            <HomeVisitChart data={summary.homeVisitTrend} />
            <HEWActivityChart data={summary.hewActivity} />
            <ReferralChart data={summary.referralsByStatus} />

            <div className="panel chart-card">
              <h3 className="chart-title">Needs attention</h3>
              {summary.attention.length === 0 ? (
                <p className="muted">Nothing needs attention right now.</p>
              ) : (
                <ul className="attention-list">
                  {summary.attention.map((a) => (
                    <li key={a.id}>
                      <span className={`badge ${a.kind === 'Urgent referral' ? 'badge-rejected' : 'badge-overdue'}`}>{a.kind}</span>
                      <p>{a.text}</p>
                      <small>{a.id} · {a.where}</small>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  )
}

export default SupervisorDashboard
