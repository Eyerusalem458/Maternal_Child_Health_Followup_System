import { SMS_STATUS_LABELS } from "../../api/sms.api";

export default function SMSStatusBadge({ status }) {
  return <span className={`badge badge-${status}`}>{SMS_STATUS_LABELS[status] || status}</span>;
}
