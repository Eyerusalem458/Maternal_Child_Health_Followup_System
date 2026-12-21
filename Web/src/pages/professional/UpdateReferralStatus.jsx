import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getReferralById,
  updateReferralStatus,
  getPatientName,
  NEXT_STATUSES,
  STATUS_LABELS,
} from "../../api/referral.api";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import ReferralStatus from "../../components/referrals/ReferralStatus";
import { isNotEmpty } from "../../utils/validators";

// Accept a referral (Pending -> In Progress) or return it with a reason (-> Cancelled)
export default function UpdateReferralStatus() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [referral, setReferral] = useState(null);
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getReferralById(id)
      .then((res) => setReferral(res.data.data))
      .catch((err) => setError(err.response?.data?.message || "Could not load the referral."))
      .finally(() => setLoading(false));
  }, [id]);

  const done = (message) => navigate(`/professional/referrals/${id}`, { state: { message } });

  const run = async (status, message, why = "") => {
    try {
      setSaving(true);
      setError("");
      await updateReferralStatus(id, status, why);
      done(message);
    } catch (err) {
      setError(err.response?.data?.message || "Could not update the referral.");
    } finally {
      setSaving(false);
    }
  };

  const handleReturn = (e) => {
    e.preventDefault();
    if (!isNotEmpty(reason)) return setError("Write the reason for returning this referral");
    run("cancelled", "Referral returned and set to Cancelled. The CHW has been notified.", reason);
  };

  if (loading) return <Loader />;

  const next = referral ? NEXT_STATUSES[referral.status] : [];

  return (
    <div>
      <div className="page-head">
        <h1>Accept or return referral</h1>
        <Link className="btn btn-secondary" to={`/professional/referrals/${id}`}>Back</Link>
      </div>

      {!referral ? (
        <p className="form-error">{error}</p>
      ) : (
        <div className="panel form-stack">
          <p>
            <strong>{referral.id}</strong> · {getPatientName(referral)}
          </p>
          <p>Current status: <ReferralStatus status={referral.status} /></p>

          {next.length === 0 && (
            <p className="muted">
              This referral is {STATUS_LABELS[referral.status]}. No further changes are possible.
            </p>
          )}

          {next.includes("in_progress") && (
            <div>
              <Button
                disabled={saving}
                onClick={() => run("in_progress", "Referral accepted and set to In Progress. The CHW has been notified.")}
              >
                {saving ? "Saving..." : "Accept referral"}
              </Button>
            </div>
          )}

          {referral.status === "in_progress" && (
            <p className="muted">
              To finish this referral, <Link to={`/professional/referrals/${id}/feedback`}>record the outcome and feedback</Link>.
            </p>
          )}

          {next.includes("cancelled") && (
            <form className="form-stack" onSubmit={handleReturn}>
              <label>
                Reason for returning this referral
                <textarea
                  rows="4"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="For example: wrong facility level, patient moved, duplicate referral..."
                />
              </label>
              <div>
                <Button type="submit" variant="danger" disabled={saving}>
                  {saving ? "Saving..." : "Return referral"}
                </Button>
              </div>
            </form>
          )}

          {error && <p className="form-error">{error}</p>}
        </div>
      )}
    </div>
  );
}
