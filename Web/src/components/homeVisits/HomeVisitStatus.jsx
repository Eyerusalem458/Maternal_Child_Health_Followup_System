import { HOME_VISIT_LABELS } from "../../api/homeVisit.api";

export default function HomeVisitStatus({ status }) {
  return <span className={`badge badge-${status}`}>{HOME_VISIT_LABELS[status] || status}</span>;
}
