import DataTable from "../common/DataTable";
import Button from "../common/Button";
import SMSStatusBadge from "./SMSStatusBadge";
import { SMS_CATEGORY_LABELS, canRetry, retryLabel } from "../../api/sms.api";
import { formatDateTime } from "../../utils/dateTime";

// onRetry is optional: without it the Retry button is hidden (read-only table)
export default function SMSHistoryTable({ records, onRowClick, onRetry, retryingId, emptyText = "No SMS records found" }) {
  const columns = [
    { key: "id", label: "ID" },
    { key: "recipient", label: "Recipient", render: (r) => <>{r.recipient}<br /><small className="muted">{r.phone}</small></> },
    { key: "category", label: "Category", render: (r) => SMS_CATEGORY_LABELS[r.category] || r.category },
    { key: "message", label: "Message", render: (r) => <span className="cell-truncate" title={r.message}>{r.message}</span> },
    { key: "createdAt", label: "Created", render: (r) => formatDateTime(r.createdAt) },
    { key: "status", label: "Status", render: (r) => <SMSStatusBadge status={r.status} /> },
    { key: "retry", label: "Retry status", render: (r) => <span className="retry-note">{retryLabel(r)}</span> },
  ];

  if (onRetry) {
    columns.push({
      key: "actions",
      label: "",
      render: (r) =>
        canRetry(r) ? (
          <Button
            variant="secondary"
            disabled={retryingId === r.id}
            onClick={(e) => { e.stopPropagation(); onRetry(r); }}
          >
            {retryingId === r.id ? "Retrying..." : "Retry"}
          </Button>
        ) : null,
    });
  }

  return <DataTable columns={columns} data={records} onRowClick={onRowClick} emptyText={emptyText} />;
}
