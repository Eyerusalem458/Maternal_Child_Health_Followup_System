import { useState } from "react";
import { useSMS } from "../../hooks/useSMS";
import { usePagination } from "../../hooks/usePagination";
import Loader from "../../components/common/Loader";
import Modal from "../../components/common/Modal";
import Pagination from "../../components/common/Pagination";
import SMSFilter from "../../components/sms/SMSFilter";
import SMSHistoryTable from "../../components/sms/SMSHistoryTable";
import SMSDetails from "../../components/sms/SMSDetails";

export default function SMSHistory() {
  const { records, loading, error, filters, setFilters, resetFilters, retry, retryingId } = useSMS();
  const { pageItems, page, setPage, totalPages, reset } = usePagination(records, 8);
  const [selectedId, setSelectedId] = useState(null);
  const [actionError, setActionError] = useState("");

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
        <h1>SMS history</h1>
        <span className="muted">{records.length} message{records.length === 1 ? "" : "s"}</span>
      </div>

      <SMSFilter
        filters={filters}
        onChange={(next) => { setFilters(next); reset(); }}
        onReset={() => { resetFilters(); reset(); }}
      />

      {actionError && <p className="form-error">{actionError}</p>}

      {loading && records.length === 0 ? (
        <Loader />
      ) : error ? (
        <p className="form-error">{error}</p>
      ) : (
        <>
          <SMSHistoryTable
            records={pageItems}
            onRowClick={(r) => setSelectedId(r.id)}
            onRetry={handleRetry}
            retryingId={retryingId}
          />
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      <Modal open={!!selected} title="SMS details" onClose={() => setSelectedId(null)}>
        {selected && <SMSDetails sms={selected} onRetry={handleRetry} retrying={retryingId === selected.id} />}
      </Modal>
    </div>
  );
}
