import HomeVisitStatus from "./HomeVisitStatus";
import { formatDate } from "../../utils/dateFormatter";

function Item({ label, children }) {
  return (
    <div className="detail-item">
      <span className="detail-label">{label}</span>
      <span className="detail-value">{children || "-"}</span>
    </div>
  );
}

export default function HomeVisitDetails({ visit }) {
  return (
    <div>
      <div className="panel-head">
        <h3>{visit.id}</h3>
        <HomeVisitStatus status={visit.status} />
      </div>
      <div className="detail-grid">
        <Item label="Mother">{visit.mother}</Item>
        <Item label="Purpose">{visit.purpose}</Item>
        <Item label="Date">{formatDate(visit.date)}</Item>
        <Item label="Health extension worker">{visit.hew}</Item>
        <Item label="Facility">{visit.facility}</Item>
      </div>
      <div className="detail-item">
        <span className="detail-label">Findings</span>
        <p className="detail-value">{visit.findings || "No findings recorded yet."}</p>
      </div>
    </div>
  );
}
