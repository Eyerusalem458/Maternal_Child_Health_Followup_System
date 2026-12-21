import { STATUS_LABELS, URGENCY_LABELS } from "../../api/referral.api";

export default function ReferralStatus({ status }) {
  return <span className={`badge badge-${status}`}>{STATUS_LABELS[status] || status}</span>;
}

export function UrgencyBadge({ urgency }) {
  return <span className={`badge urgency-${urgency}`}>{URGENCY_LABELS[urgency] || urgency}</span>;
}
