import DataTable from "../common/DataTable";
import HomeVisitStatus from "./HomeVisitStatus";
import { formatDate } from "../../utils/dateFormatter";

const columns = [
  { key: "id", label: "Visit" },
  { key: "date", label: "Date", render: (v) => formatDate(v.date) },
  { key: "mother", label: "Mother" },
  { key: "purpose", label: "Purpose" },
  { key: "hew", label: "HEW" },
  { key: "facility", label: "Facility" },
  { key: "status", label: "Status", render: (v) => <HomeVisitStatus status={v.status} /> },
];

export default function HomeVisitTable({ visits, onRowClick }) {
  return <DataTable columns={columns} data={visits} onRowClick={onRowClick} emptyText="No home visits found" />;
}
