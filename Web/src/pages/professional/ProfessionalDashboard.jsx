import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getReferrals } from "../../api/referral.api";
import { useAuth } from "../../hooks/useAuth";
import Loader from "../../components/common/Loader";
import ReferralTable from "../../components/referrals/ReferralTable";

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
    { label: "Accepted", value: count("accepted"), cls: "accepted" },
    { label: "Completed", value: count("completed"), cls: "completed" },
    { label: "Rejected", value: count("rejected"), cls: "rejected" },
  ];

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Welcome, {user?.name}</h1>
          <p className="muted">{user?.facility || "Healthcare professional dashboard"}</p>
        </div>
        <Link className="btn btn-primary" to="/professional/referrals">View all referrals</Link>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <p className="form-error">{error}</p>
      ) : (
        <>
          <div className="stat-grid">
            {stats.map((s) => (
              <div key={s.label} className={`stat-card stat-${s.cls}`}>
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>

          <h3 className="section-title">Recent referrals</h3>
          <ReferralTable
            referrals={referrals.slice(0, 5)}
            onRowClick={(r) => navigate(`/professional/referrals/${r.id}`)}
          />
        </>
      )}
    </div>
  );
}
