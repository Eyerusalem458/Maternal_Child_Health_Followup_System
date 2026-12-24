import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { getReferralById, updateReferralStatus } from "../../api/referral.api";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import ReferralDetailsView from "../../components/referrals/ReferralDetails";

export default function ReferralDetailsPage() {
  const { id } = useParams();
  const location = useLocation();
  const [referral, setReferral] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [flash, setFlash] = useState(location.state?.message || "");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    getReferralById(id)
      .then((res) => {
        setReferral(res.data.data);
        setError("");
      })
      .catch((err) => setError(err.response?.data?.message || "Could not load the referral."))
      .finally(() => setLoading(false));
  }, [id, reloadKey]);

  const handleAccept = async () => {
    try {
      setBusy(true);
      setError("");
      await updateReferralStatus(id, "in_progress");
      setFlash("Referral accepted and set to In Progress. The CHW has been notified.");
      setReloadKey((k) => k + 1);
    } catch (err) {
      setError(err.response?.data?.message || "Could not accept the referral.");
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="page-head">
        <h1>Referral details</h1>
        <Link className="btn btn-secondary" to="/professional/referrals">Back to list</Link>
      </div>

      {flash && (
        <div className="flash flash-success">
          <span>{flash}</span>
          <button type="button" className="modal-close" onClick={() => setFlash("")} aria-label="Dismiss">×</button>
        </div>
      )}
      {error && <p className="form-error">{error}</p>}

      {referral && (
        <>
          <ReferralDetailsView referral={referral} />
          <div className="action-row">
            {referral.status === "pending" && (
              <Button onClick={handleAccept} disabled={busy}>
                {busy ? "Accepting..." : "Accept referral"}
              </Button>
            )}
            {referral.status === "in_progress" && (
              <Link className="btn btn-primary" to={`/professional/referrals/${id}/feedback`}>
                Give outcome and feedback
              </Link>
            )}
            {(referral.status === "pending" || referral.status === "in_progress") && (
              <Link className="btn btn-secondary" to={`/professional/referrals/${id}/status`}>
                Return referral
              </Link>
            )}
          </div>
        </>
      )}
    </div>
  );
}
