import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getReferralById } from "../../api/referral.api";
import Loader from "../../components/common/Loader";
import ReferralDetailsView from "../../components/referrals/ReferralDetails";

export default function ReferralDetailsPage() {
  const { id } = useParams();
  const [referral, setReferral] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getReferralById(id)
      .then((res) => setReferral(res.data.data))
      .catch((err) => setError(err.response?.data?.message || "Could not load the referral."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;

  return (
    <div>
      <div className="page-head">
        <h1>Referral details</h1>
        <Link className="btn btn-secondary" to="/professional/referrals">Back to list</Link>
      </div>

      {error ? (
        <p className="form-error">{error}</p>
      ) : (
        <>
          <ReferralDetailsView referral={referral} />
          <div className="action-row">
            <Link className="btn btn-primary" to={`/professional/referrals/${id}/status`}>Update status</Link>
            <Link className="btn btn-secondary" to={`/professional/referrals/${id}/feedback`}>Give feedback</Link>
          </div>
        </>
      )}
    </div>
  );
}
