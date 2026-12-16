import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getReferrals, REFERRAL_STATUSES, STATUS_LABELS } from "../../api/referral.api";
import Loader from "../../components/common/Loader";
import SearchBar from "../../components/common/SearchBar";
import Pagination from "../../components/common/Pagination";
import ReferralTable from "../../components/referrals/ReferralTable";

const PAGE_SIZE = 5;

export default function IncomingReferrals() {
  const navigate = useNavigate();
  const [referrals, setReferrals] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    getReferrals({ search, status })
      .then((res) => {
        setReferrals(res.data.data);
        setError("");
      })
      .catch(() => setError("Could not load referrals."))
      .finally(() => setLoading(false));
  }, [search, status]);

  const totalPages = Math.max(1, Math.ceil(referrals.length / PAGE_SIZE));
  const pageItems = referrals.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <div className="page-head">
        <h1>Incoming referrals</h1>
      </div>

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={(v) => { setSearch(v); setPage(1); }}
          placeholder="Search by mother, child, ID or reason..."
        />
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          {REFERRAL_STATUSES.map((s) => (
            <option key={s} value={s}>{STATUS_LABELS[s]}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <p className="form-error">{error}</p>
      ) : (
        <>
          <ReferralTable
            referrals={pageItems}
            onRowClick={(r) => navigate(`/professional/referrals/${r.id}`)}
          />
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
