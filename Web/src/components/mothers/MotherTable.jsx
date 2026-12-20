import DataTable from "../common/DataTable";
import { RISK_LABELS } from "../../api/mother.api";
import { formatDate } from "../../utils/dateFormatter";

export function RiskBadge({ risk }) {
  return <span className={`badge badge-${risk}`}>{RISK_LABELS[risk] || risk}</span>;
}

const columns = [
  { key: "id", label: "ID" },
  { key: "name", label: "Mother" },
  { key: "age", label: "Age" },
  {
    key: "stage",
    label: "Stage",
    render: (m) => (m.stage === "Pregnant" ? `Pregnant (${m.weeks} wks)` : m.stage),
  },
  { key: "facility", label: "Facility" },
  { key: "hew", label: "HEW" },
  { key: "lastVisit", label: "Last visit", render: (m) => formatDate(m.lastVisit) },
  { key: "risk", label: "Risk", render: (m) => <RiskBadge risk={m.risk} /> },
];

export default function MotherTable({ mothers, onRowClick }) {
  return <DataTable columns={columns} data={mothers} onRowClick={onRowClick} emptyText="No mothers found" />;
}
