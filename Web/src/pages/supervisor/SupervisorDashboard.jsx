import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getDashboardSummary } from '../../api/report.api'
import { day, getStore, isOverdue } from '../../api/hew.api'
import { useAuth } from '../../hooks/useAuth'
import Loader from '../../components/common/Loader'
import StatisticCard from '../../components/dashboard/StatisticCard'
import AppointmentChart from '../../components/dashboard/AppointmentChart'
import FollowupChart from '../../components/dashboard/FollowupChart'
import HomeVisitChart from '../../components/dashboard/HomeVisitChart'
import ReferralChart from '../../components/dashboard/ReferralChart'
import HEWActivityChart from '../../components/dashboard/HEWActivityChart'

const quickActions = [
  { to: '/supervisor/attendance/schedule', label: 'Assign Attendance Schedule' },
  { to: '/supervisor/tasks/new', label: 'Assign Task to HEW' },
  { to: '/supervisor/hews', label: 'View HEWs' },
  { to: '/supervisor/attendance', label: 'Review Attendance' },
]

function hewFigures() {
  const { hews, attendance, schedules, tasks, requests, notifications } = getStore()
  const name = (id) => hews.find((h) => h.id === id)?.name || id
  const today = attendance.filter((a) => a.date === day())
  const n = (s) => today.filter((a) => a.status === s).length
  const done = (t) => ['Completed', 'Reviewed'].includes(t.status)
  return {
    stats: [
      { label: 'Total HEWs', value: hews.length, icon: '👥' },
      { label: 'Present Today', value: n('Present') + n('Late'), note: 'includes late', icon: '✅' },
      { label: 'Absent Today', value: n('Absent'), icon: '❌' },
      { label: 'Late Arrivals', value: n('Late'), icon: '⏰' },
      { label: 'Pending Tasks', value: tasks.filter((t) => !done(t)).length, icon: '📋' },
      { label: 'Completed Tasks', value: tasks.filter(done).length, icon: '🏁' },
    ],
    sections: [
      { title: 'HEW Attendance Overview', rows: ['Present', 'Late', 'Absent', 'On leave'].map((s) => [s, n(s)]) },
      { title: 'Upcoming HEW Schedules', rows: schedules.map((s) => [name(s.hewId), `${s.days.join(', ')} ${s.start}-${s.end}`]) },
      { title: 'Recent Activities', rows: notifications.filter((x) => x.type === 'Task' || x.type === 'Sync').map((x) => [x.text, x.date]) },
      { title: 'Pending Tasks and Alerts', rows: [
        ...tasks.filter((t) => !done(t)).map((t) => [`${t.title} (${name(t.hewId)})`, isOverdue(t) ? 'Overdue' : t.due]),
        ['Attendance requests to review', requests.filter((r) => r.status === 'Pending').length]] },
    ],
  }
}

function SupervisorDashboard() {
  const { user } = useAuth()
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [hew] = useState(hewFigures)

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

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
            {quickActions.map((a) => (
              <Link key={a.to} className="btn btn-primary" to={a.to}>{a.label}</Link>
            ))}
          </div>

          <section className="stats-grid">
            {[...hew.stats, ...summary.stats].map((s) => (
              <StatisticCard key={s.label} {...s} />
            ))}
          </section>

          <section className="chart-grid">
            {hew.sections.map((section) => (
              <div key={section.title} className="panel chart-card">
                <h3 className="chart-title">{section.title}</h3>
                {section.rows.map(([name, detail], i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '8px 0' }}>
                    <span>{name}</span>
                    <strong>{detail}</strong>
                  </div>
                ))}
              </div>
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