import Button from "../common/Button";
import SMSStatusBadge from "./SMSStatusBadge";
import { SMS_CATEGORY_LABELS, canRetry, retryLabel } from "../../api/sms.api";
import { formatDateTime } from "../../utils/dateTime";

function Item({ label, children }) {
  return (
    <div className="detail-item">
      <span className="detail-label">{label}</span>
      <span className="detail-value">{children || "-"}</span>
    </div>
  );
}

export default function SMSDetails({ sms, onRetry, retrying = false }) {
  return (
    <div className="sms-details">
      <div className="panel-head">
        <h3>{sms.id}</h3>
        <SMSStatusBadge status={sms.status} />
      </div>

      <div className="detail-grid">
        <Item label="Recipient">{sms.recipient}</Item>
        <Item label="Phone">{sms.phone}</Item>
        <Item label="Category">{SMS_CATEGORY_LABELS[sms.category] || sms.category}</Item>
        <Item label="Retry status">{retryLabel(sms)}</Item>
      </div>

      <div className="detail-item">
        <span className="detail-label">Message</span>
        <p className="detail-value sms-bubble">{sms.message}</p>
      </div>

      <h4 className="section-title">Timeline</h4>
      <ul className="timeline">
        <li><span>Created</span><strong>{formatDateTime(sms.createdAt)}</strong></li>
        <li><span>Sent</span><strong>{formatDateTime(sms.sentAt)}</strong></li>
        <li><span>Delivered</span><strong>{formatDateTime(sms.deliveredAt)}</strong></li>
        {sms.nextRetryAt && <li><span>Next automatic retry</span><strong>{formatDateTime(sms.nextRetryAt)}</strong></li>}
      </ul>

      {sms.status === "failed" && (
        <p className="form-error">Failure reason: {sms.failureReason || "Unknown"}</p>
      )}

      {onRetry && canRetry(sms) && (
        <div className="action-row">
          <Button onClick={() => onRetry(sms)} disabled={retrying}>
            {retrying ? "Retrying..." : "Retry now"}
          </Button>
        </div>
      )}
    </div>
  );
}
