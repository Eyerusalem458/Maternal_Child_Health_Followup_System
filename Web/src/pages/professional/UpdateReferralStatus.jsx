import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getReferralById, updateReferralStatus, REFERRAL_STATUSES, STATUS_LABELS } from "../../api/referral.api";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import ReferralStatus from "../../components/referrals/ReferralStatus";

export default function UpdateReferralStatus() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [referral, setReferral] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getReferralById(id)
      .then((res) => {
        setReferral(res.data.data);
        setStatus(res.data.data.status);
      })
      .catch((err) => setError(err.response?.data?.message || "Could not load the referral."))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError("");
      await updateReferralStatus(id, status);
      navigate(`/professional/referrals/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not update the status.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="page-head">
        <h1>Update referral status</h1>
        <Link className="btn btn-secondary" to={`/professional/referrals/${id}`}>Cancel</Link>
      </div>

      {referral && (
        <form className="panel form-stack" onSubmit={handleSubmit}>
          <p>
            <strong>{referral.id}</strong> · {referral.motherName}
          </p>
          <p>Current status: <ReferralStatus status={referral.status} /></p>
          <label>
            New status
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              {REFERRAL_STATUSES.map((s) => (
                <option key={s} value={s}>{STATUS_LABELS[s]}</option>
              ))}
            </select>
          </label>
          {error && <p className="form-error">{error}</p>}
          <Button type="submit" disabled={saving || status === referral.status}>
            {saving ? "Saving..." : "Save status"}
          </Button>
        </form>
      )}
      {!referral && error && <p className="form-error">{error}</p>}
    </div>
  );
}
