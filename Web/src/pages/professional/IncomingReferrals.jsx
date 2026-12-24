import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  getReferrals,
  getReferralFacilities,
  updateReferralStatus,
  getPatientName,
  REFERRAL_STATUSES,
  STATUS_LABELS,
  URGENCY_LEVELS,
  URGENCY_LABELS,
} from "../../api/referral.api";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import SearchBar from "../../components/common/SearchBar";
import Pagination from "../../components/common/Pagination";
import ReferralTable from "../../components/referrals/ReferralTable";

const PAGE_SIZE = 7;

export default function IncomingReferrals() {
  const navigate = useNavigate();
  const location = useLocation();
  const [referrals, setReferrals] = useState([]);
  const [facilities, setFacilities] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [urgency, setUrgency] = useState("");
  const [facility, setFacility] = useState("");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [flash, setFlash] = useState(location.state?.message || "");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    getReferralFacilities()
      .then((res) => setFacilities(res.data.data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    getReferrals({ search, status, urgency, facility })
      .then((res) => {
        setReferrals(res.data.data);
        setError("");
      })
      .catch(() => setError("Could not load referrals."))
      .finally(() => setLoading(false));
  }, [search, status, urgency, facility, reloadKey]);

  const resetPage = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

  const total = referrals.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const pageItems = referrals.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const from = total ? (page - 1) * PAGE_SIZE + 1 : 0;
  const to = Math.min(page * PAGE_SIZE, total);
  const selected = referrals.find((r) => r.id === selectedId) || null;

  const handleAccept = async () => {
    try {
      setBusy(true);
      setError("");
      await updateReferralStatus(selected.id, "in_progress");
      setFlash(`Referral ${selected.id} accepted and set to In Progress. The CHW has been notified.`);
      setReloadKey((k) => k + 1);
    } catch (err) {
      setError(err.response?.data?.message || "Could not accept the referral.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="page-head">
        <h1>Referral management</h1>
      </div>

      {flash && (
        <div className="flash flash-success">
          <span>{flash}</span>
          <button type="button" className="modal-close" onClick={() => setFlash("")} aria-label="Dismiss">×</button>
        </div>
      )}

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={resetPage(setSearch)}
          placeholder="Search name or referral ID..."
        />
        <select value={status} onChange={(e) => resetPage(setStatus)(e.target.value)}>
          <option value="">Status: All</option>
          {REFERRAL_STATUSES.map((s) => (
            <option key={s} value={s}>{STATUS_LABELS[s]}</option>
          ))}
        </select>
        <select value={urgency} onChange={(e) => resetPage(setUrgency)(e.target.value)}>
          <option value="">Urgency: All</option>
          {URGENCY_LEVELS.map((u) => (
            <option key={u} value={u}>{URGENCY_LABELS[u]}</option>
          ))}
        </select>
        <select value={facility} onChange={(e) => resetPage(setFacility)(e.target.value)}>
          <option value="">Facility: All</option>
          {facilities.map((f) => (
            <option key={f} value={f}>{f}</option>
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
            selectedId={selectedId}
            onRowClick={(r) => setSelectedId(r.id)}
            onView={(r) => navigate(`/professional/referrals/${r.id}`)}
          />
          <div className="result-row">
            <span className="result-count">
              Showing {from}–{to} of {total} referrals
            </span>
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </div>

          <div className="selected-bar">
            {selected ? (
              <>
                <div>
                  <strong>Selected: {selected.id} {getPatientName(selected)}</strong>
                  <span className="muted"> · reason: {selected.reason}</span>
                </div>
                <div className="action-row" style={{ marginTop: 0 }}>
                  {selected.status === "pending" && (
                    <Button onClick={handleAccept} disabled={busy}>
                      {busy ? "Accepting..." : "Accept referral"}
                    </Button>
                  )}
                  {selected.status === "in_progress" && (
                    <Button onClick={() => navigate(`/professional/referrals/${selected.id}/feedback`)}>
                      Give feedback
                    </Button>
                  )}
                  <Button variant="secondary" onClick={() => navigate(`/professional/referrals/${selected.id}`)}>
                    Open details
                  </Button>
                </div>
              </>
            ) : (
              <span className="muted">Select a referral to see its actions.</span>
            )}
          </div>
        </>
      )}
    </div>
  );
}
