import FollowupStatus from "./FollowupStatus";
import { formatDate } from "../../utils/dateFormatter";

function Item({ label, children }) {
  return (
    <div className="detail-item">
      <span className="detail-label">{label}</span>
      <span className="detail-value">{children || "-"}</span>
    </div>
  );
}

export default function FollowupDetails({ followup }) {
  return (
    <div>
      <div className="panel-head">
        <h3>{followup.id}</h3>
        <FollowupStatus status={followup.status} />
      </div>
      <div className="detail-grid">
        <Item label="Patient">{followup.patient}</Item>
        <Item label="Patient type">{followup.type}</Item>
        <Item label="Reason">{followup.reason}</Item>
        <Item label="Priority">{followup.priority}</Item>
        <Item label="Due date">{formatDate(followup.dueDate)}</Item>
        <Item label="Facility">{followup.facility}</Item>
        <Item label="Health extension worker">{followup.hew}</Item>
      </div>
      <div className="detail-item">
        <span className="detail-label">Notes</span>
        <p className="detail-value">{followup.notes || "-"}</p>
      </div>
    </div>
  );
}
