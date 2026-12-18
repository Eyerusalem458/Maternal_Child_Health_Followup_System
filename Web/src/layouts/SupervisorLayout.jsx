import { NavLink, Outlet } from 'react-router-dom'
import '../styles/dashboard.css'

const links = [
  { to: '/supervisor', label: 'Dashboard', end: true },
  { to: '/supervisor/mothers', label: 'Mothers' },
  { to: '/supervisor/children', label: 'Children' },
  { to: '/supervisor/appointments', label: 'Appointments' },
  { to: '/supervisor/followups', label: 'Follow-ups' },
  { to: '/supervisor/home-visits', label: 'Home Visits' },
  { to: '/supervisor/referrals', label: 'Referrals' },
  { to: '/supervisor/reports', label: 'Reports' },
]

function SupervisorLayout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">+</span>
          <span>MCH Follow-up</span>
        </div>
        <nav>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <h1>Supervisor Dashboard</h1>
          <div className="user-chip">Supervisor</div>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default SupervisorLayout