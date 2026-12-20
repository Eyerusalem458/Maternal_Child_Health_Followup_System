import DataTable from "../common/DataTable";
import FollowupStatus from "./FollowupStatus";
import { formatDate } from "../../utils/dateFormatter";

const columns = [
  { key: "id", label: "Follow-up" },
  { key: "patient", label: "Patient" },
  { key: "type", label: "Type" },
  { key: "reason", label: "Reason" },
  { key: "dueDate", label: "Due", render: (f) => formatDate(f.dueDate) },
  { key: "hew", label: "HEW" },
  {
    key: "priority",
    label: "Priority",
    render: (f) => <span className={`priority priority-${f.priority}`}>{f.priority}</span>,
  },
  { key: "status", label: "Status", render: (f) => <FollowupStatus status={f.status} /> },
];

export default function FollowupTable({ followups, onRowClick }) {
  return <DataTable columns={columns} data={followups} onRowClick={onRowClick} emptyText="No follow-ups found" />;
}
