import { NutritionBadge, VaccinationBadge } from "./ChildTable";
import { ageText } from "../../api/child.api";
import { formatDate } from "../../utils/dateFormatter";

function Item({ label, children }) {
  return (
    <div className="detail-item">
      <span className="detail-label">{label}</span>
      <span className="detail-value">{children || "-"}</span>
    </div>
  );
}

export default function ChildDetails({ child }) {
  return (
    <div>
      <div className="panel-head">
        <h3>{child.name}</h3>
        <VaccinationBadge status={child.vaccination} />
      </div>
      <div className="detail-grid">
        <Item label="Child ID">{child.id}</Item>
        <Item label="Sex">{child.sex}</Item>
        <Item label="Age">{ageText(child.ageMonths)}</Item>
        <Item label="Weight">{`${child.weightKg} kg`}</Item>
        <Item label="Mother">{child.motherName}</Item>
        <Item label="Nutrition status"><NutritionBadge status={child.nutrition} /></Item>
        <Item label="Facility">{child.facility}</Item>
        <Item label="Health extension worker">{child.hew}</Item>
        <Item label="Last visit">{formatDate(child.lastVisit)}</Item>
      </div>
      <div className="detail-item">
        <span className="detail-label">Notes</span>
        <p className="detail-value">{child.notes || "-"}</p>
      </div>
    </div>
  );
}
