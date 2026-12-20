import { RiskBadge } from "./MotherTable";
import { formatDate } from "../../utils/dateFormatter";

function Item({ label, children }) {
  return (
    <div className="detail-item">
      <span className="detail-label">{label}</span>
      <span className="detail-value">{children || "-"}</span>
    </div>
  );
}

export default function MotherDetails({ mother }) {
  return (
    <div>
      <div className="panel-head">
        <h3>{mother.name}</h3>
        <RiskBadge risk={mother.risk} />
      </div>
      <div className="detail-grid">
        <Item label="Mother ID">{mother.id}</Item>
        <Item label="Age">{mother.age}</Item>
        <Item label="Phone">{mother.phone}</Item>
        <Item label="Stage">{mother.stage}</Item>
        <Item label="Gestational age">{mother.weeks ? `${mother.weeks} weeks` : ""}</Item>
        <Item label="Expected delivery">{mother.edd ? formatDate(mother.edd) : ""}</Item>
        <Item label="Facility">{mother.facility}</Item>
        <Item label="Health extension worker">{mother.hew}</Item>
        <Item label="Visits so far">{String(mother.visits)}</Item>
        <Item label="Last visit">{formatDate(mother.lastVisit)}</Item>
      </div>
      <div className="detail-item">
        <span className="detail-label">Notes</span>
        <p className="detail-value">{mother.notes || "-"}</p>
      </div>
    </div>
  );
}
