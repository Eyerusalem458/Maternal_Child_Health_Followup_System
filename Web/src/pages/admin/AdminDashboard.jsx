import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adminFacility, getUsers, roleLabel, USER_ROLES } from "../../api/user.api";
import { getSMSStatistics } from "../../api/sms.api";
import { useAuth } from "../../hooks/useAuth";
import { useNotifications } from "../../hooks/useNotifications";
import Loader from "../../components/common/Loader";
import NotificationList from "../../components/notifications/NotificationList";

export default function AdminDashboard() {
  const { user } = useAuth();
  const facility = adminFacility(user);
  const { notifications, loading: notifLoading, markRead, markAllRead } = useNotifications();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getUsers({ facility }), getSMSStatistics()])
      .then(([u, s]) => setData({ users: u.data.data, sms: s.data.data }))
      .catch(() => setError("Could not load the dashboard."))
      .finally(() => setLoading(false));
  }, [facility]);

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Welcome, {user?.name}</h1>
          <p className="muted">Administrator · {facility}</p>
        </div>
        <Link className="btn btn-primary" to="/admin/users/new">Create user</Link>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <p className="form-error">{error}</p>
      ) : (
        <>
          <div className="stat-grid">
            <div className="stat-card">
              <span className="stat-value">{data.users.length}</span>
              <span className="stat-label">Staff accounts</span>
            </div>
            <div className="stat-card stat-completed">
              <span className="stat-value">{data.users.filter((u) => u.status === "active").length}</span>
              <span className="stat-label">Active</span>
            </div>
            <div className="stat-card stat-rejected">
              <span className="stat-value">{data.users.filter((u) => u.status === "inactive").length}</span>
              <span className="stat-label">Inactive</span>
            </div>
            <div className="stat-card stat-sent">
              <span className="stat-value">{data.sms.total}</span>
              <span className="stat-label">SMS messages</span>
            </div>
            <div className="stat-card stat-failed">
              <span className="stat-value">{data.sms.failed}</span>
              <span className="stat-label">Failed SMS</span>
            </div>
          </div>

          <div className="two-col">
            <div>
              <h3 className="section-title">Users by role</h3>
              <div className="panel">
                <ul className="plain-list">
                  {USER_ROLES.map((r) => (
                    <li key={r.value}>
                      <span>{roleLabel(r.value)}</span>
                      <strong>{data.users.filter((u) => u.role === r.value).length}</strong>
                    </li>
                  ))}
                </ul>
                <div className="action-row">
                  <Link className="btn btn-secondary" to="/admin/users">Manage users</Link>
                  <Link className="btn btn-secondary" to="/admin/sms">SMS management</Link>
                </div>
              </div>
            </div>

            <div>
              <h3 className="section-title">Recent notifications</h3>
              <div className="panel">
                <NotificationList
                  notifications={notifications.slice(0, 5)}
                  loading={notifLoading}
                  onRead={markRead}
                  onReadAll={markAllRead}
                />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
