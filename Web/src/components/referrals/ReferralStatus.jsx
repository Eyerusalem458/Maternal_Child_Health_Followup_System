import { STATUS_LABELS } from "../../api/referral.api";

export default function ReferralStatus({ status }) {
  return <span className={`badge badge-${status}`}>{STATUS_LABELS[status] || status}</span>;
}
