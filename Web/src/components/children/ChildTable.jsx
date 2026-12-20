import DataTable from "../common/DataTable";
import { NUTRITION_LABELS, VACCINATION_LABELS, ageText } from "../../api/child.api";
import { formatDate } from "../../utils/dateFormatter";

export function VaccinationBadge({ status }) {
  return <span className={`badge badge-${status}`}>{VACCINATION_LABELS[status] || status}</span>;
}

export function NutritionBadge({ status }) {
  return <span className={`badge badge-${status}`}>{NUTRITION_LABELS[status] || status}</span>;
}

const columns = [
  { key: "id", label: "ID" },
  { key: "name", label: "Child" },
  { key: "motherName", label: "Mother" },
  { key: "ageMonths", label: "Age", render: (c) => ageText(c.ageMonths) },
  { key: "facility", label: "Facility" },
  { key: "vaccination", label: "Vaccination", render: (c) => <VaccinationBadge status={c.vaccination} /> },
  { key: "nutrition", label: "Nutrition", render: (c) => <NutritionBadge status={c.nutrition} /> },
  { key: "lastVisit", label: "Last visit", render: (c) => formatDate(c.lastVisit) },
];

export default function ChildTable({ childList, onRowClick }) {
  return <DataTable columns={columns} data={childList} onRowClick={onRowClick} emptyText="No children found" />;
}
