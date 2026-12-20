import DataTable from "../common/DataTable";
import AppointmentStatus from "./AppointmentStatus";
import { formatDate } from "../../utils/dateFormatter";

const columns = [
  { key: "id", label: "Appointment" },
  { key: "date", label: "Date", render: (a) => formatDate(a.date) },
  { key: "mother", label: "Mother" },
  { key: "child", label: "Child" },
  { key: "type", label: "Type" },
  { key: "facility", label: "Facility" },
  { key: "hew", label: "HEW" },
  { key: "status", label: "Status", render: (a) => <AppointmentStatus status={a.status} /> },
];

export default function AppointmentTable({ appointments, onRowClick }) {
  return (
    <DataTable columns={columns} data={appointments} onRowClick={onRowClick} emptyText="No appointments found" />
  );
}
