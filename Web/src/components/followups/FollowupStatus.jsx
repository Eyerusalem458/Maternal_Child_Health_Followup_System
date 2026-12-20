import { FOLLOWUP_LABELS } from "../../api/followup.api";

export default function FollowupStatus({ status }) {
  return <span className={`badge badge-${status}`}>{FOLLOWUP_LABELS[status] || status}</span>;
}
