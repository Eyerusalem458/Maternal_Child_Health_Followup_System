import { useAuth } from '../../hooks/useAuth'

// Simple placeholder: replace with the team's shared AccountSettings page if there is one.
export default function AccountSettings() {
  const { user } = useAuth()
  return (
    <div>
      <div className="page-head"><h1>My Account</h1></div>
      <div className="panel">
        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Role:</strong> {user?.role}</p>
        <p className="muted">Editing details and changing the password need the backend.</p>
      </div>
    </div>
  )
}
