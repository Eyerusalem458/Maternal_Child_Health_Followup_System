import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { submitReferralFeedback } from "../../api/referral.api";
import ReferralFeedbackForm from "../../components/referrals/ReferralFeedbackForm";

export default function ReferralFeedback() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (text) => {
    try {
      setSaving(true);
      setError("");
      await submitReferralFeedback(id, text);
      navigate(`/professional/referrals/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit feedback.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="page-head">
        <h1>Referral feedback · {id}</h1>
        <Link className="btn btn-secondary" to={`/professional/referrals/${id}`}>Cancel</Link>
      </div>
      <div className="panel">
        <ReferralFeedbackForm onSubmit={handleSubmit} loading={saving} />
        {error && <p className="form-error">{error}</p>}
      </div>
    </div>
  );
}
