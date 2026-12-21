import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getReferrals, getPatientName } from "../../api/referral.api";
import { useAuth } from "../../hooks/useAuth";
import Loader from "../../components/common/Loader";
import ReferralTable from "../../components/referrals/ReferralTable";
import { UrgencyBadge } from "../../components/referrals/ReferralStatus";

const RANK = { emergency: 0, urgent: 1, routine: 2 };

export default function ProfessionalDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getReferrals()
      .then((res) => setReferrals(res.data.data))
      .catch(() => setError("Could not load referrals."))
      .finally(() => setLoading(false));
  }, []);

  const count = (s) => referrals.filter((r) => r.status === s).length;
  const stats = [
    { label: "Total referrals", value: referrals.length, cls: "" },
    { label: "Pending", value: count("pending"), cls: "pending" },
    { label: "In Progress", value: count("in_progress"), cls: "in_progress" },
    { label: "Completed", value: count("completed"), cls: "completed" },
    { label: "Cancelled", value: count("cancelled"), cls: "cancelled" },
  ];

  const attention = referrals
    .filter((r) => r.status === "pending")
    .sort((a, b) => RANK[a.urgency] - RANK[b.urgency] || new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Welcome, {user?.name}</h1>
          <p className="muted">Healthcare professional dashboard</p>
        </div>
        <Link className="btn btn-primary" to="/professional/referrals">View all referrals</Link>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <p className="form-error">{error}</p>
      ) : (
        <>
          <div className="panel facility-card">
            <span className="detail-label">My facility</span>
            <strong>{user?.facility || "Not assigned"}</strong>
          </div>

          <div className="stat-grid" style={{ marginTop: 16 }}>
            {stats.map((s) => (
              <div key={s.label} className={`stat-card stat-${s.cls}`}>
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>

          <h3 className="section-title">Needs attention (pending, most urgent first)</h3>
          {attention.length === 0 ? (
            <p className="muted">No pending referrals.</p>
          ) : (
            <ul className="attention-list">
              {attention.map((r) => (
                <li key={r.id}>
                  <Link className="attention-item" to={`/professional/referrals/${r.id}`}>
                    <span>
                      <strong>{r.id}</strong> · {getPatientName(r)} · {r.reason}
                    </span>
                    <UrgencyBadge urgency={r.urgency} />
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <h3 className="section-title">Recent referrals</h3>
          <ReferralTable
            referrals={referrals.slice(0, 5)}
            onRowClick={(r) => navigate(`/professional/referrals/${r.id}`)}
            onView={(r) => navigate(`/professional/referrals/${r.id}`)}
          />
        </>
      )}
    </div>
  );
}
