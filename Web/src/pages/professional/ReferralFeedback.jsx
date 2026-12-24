import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getReferralById, submitReferralFeedback, getPatientName } from "../../api/referral.api";
import Loader from "../../components/common/Loader";
import ReferralStatus from "../../components/referrals/ReferralStatus";
import ReferralFeedbackForm from "../../components/referrals/ReferralFeedbackForm";

// Record the outcome and feedback. Saving completes the referral.
export default function ReferralFeedback() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [referral, setReferral] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getReferralById(id)
      .then((res) => setReferral(res.data.data))
      .catch((err) => setError(err.response?.data?.message || "Could not load the referral."))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (values) => {
    try {
      setSaving(true);
      setError("");
      await submitReferralFeedback(id, values);
      navigate(`/professional/referrals/${id}`, {
        state: { message: "Outcome and feedback saved. The referral is Completed and the CHW has been notified." },
      });
    } catch (err) {
      setError(err.response?.data?.message || "Could not save the feedback.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="page-head">
        <h1>Outcome and feedback · {id}</h1>
        <Link className="btn btn-secondary" to={`/professional/referrals/${id}`}>Cancel</Link>
      </div>

      {!referral ? (
        <p className="form-error">{error}</p>
      ) : referral.status !== "in_progress" ? (
        <div className="panel">
          <p>
            {getPatientName(referral)} · <ReferralStatus status={referral.status} />
          </p>
          <p className="muted" style={{ marginTop: 8 }}>
            {referral.status === "pending"
              ? "Accept this referral first. Outcome and feedback can be recorded only while it is In Progress."
              : "This referral is closed, so outcome and feedback can no longer be recorded."}
          </p>
        </div>
      ) : (
        <div className="panel">
          <ReferralFeedbackForm onSubmit={handleSubmit} loading={saving} />
          {error && <p className="form-error">{error}</p>}
        </div>
      )}
    </div>
  );
}
