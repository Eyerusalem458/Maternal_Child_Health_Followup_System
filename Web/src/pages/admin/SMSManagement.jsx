import { useState } from "react";
import { Link } from "react-router-dom";
import { useSMS } from "../../hooks/useSMS";
import Loader from "../../components/common/Loader";
import Modal from "../../components/common/Modal";
import SMSStatistics from "../../components/sms/SMSStatistics";
import SMSHistoryTable from "../../components/sms/SMSHistoryTable";
import SMSDetails from "../../components/sms/SMSDetails";

// Overview: statistics + failed messages with retry status + latest activity
export default function SMSManagement() {
  const { records, stats, loading, error, retry, retryingId } = useSMS();
  const [selectedId, setSelectedId] = useState(null);
  const [actionError, setActionError] = useState("");

  const failed = records.filter((r) => r.status === "failed");
  const recent = records.slice(0, 5);
  const selected = records.find((r) => r.id === selectedId) || null;

  const handleRetry = async (sms) => {
    setActionError("");
    try {
      await retry(sms.id);
    } catch (err) {
      setActionError(err.response?.data?.message || "Could not retry the message.");
    }
  };

  return (
    <div>
      <div className="page-head">
        <h1>SMS management</h1>
        <Link className="btn btn-primary" to="/admin/sms/history">View full history</Link>
      </div>

      {loading && !stats ? (
        <Loader />
      ) : error ? (
        <p className="form-error">{error}</p>
      ) : (
        <>
          <SMSStatistics stats={stats} />
          {actionError && <p className="form-error">{actionError}</p>}

          <h3 className="section-title">Failed messages ({failed.length})</h3>
          <SMSHistoryTable
            records={failed}
            onRowClick={(r) => setSelectedId(r.id)}
            onRetry={handleRetry}
            retryingId={retryingId}
            emptyText="No failed messages"
          />

          <h3 className="section-title">Latest messages</h3>
          <SMSHistoryTable records={recent} onRowClick={(r) => setSelectedId(r.id)} />
        </>
      )}

      <Modal open={!!selected} title="SMS details" onClose={() => setSelectedId(null)}>
        {selected && <SMSDetails sms={selected} onRetry={handleRetry} retrying={retryingId === selected.id} />}
      </Modal>
    </div>
  );
}
