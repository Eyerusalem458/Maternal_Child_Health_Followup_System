import DataTable from "../common/DataTable";
import ReferralStatus from "./ReferralStatus";
import { formatDate } from "../../utils/dateFormatter";

const columns = [
  { key: "id", label: "Referral" },
  { key: "motherName", label: "Mother" },
  { key: "childName", label: "Child" },
  { key: "fromFacility", label: "From" },
  { key: "reason", label: "Reason" },
  {
    key: "priority",
    label: "Priority",
    render: (r) => <span className={`priority priority-${r.priority}`}>{r.priority}</span>,
  },
  { key: "createdAt", label: "Date", render: (r) => formatDate(r.createdAt) },
  { key: "status", label: "Status", render: (r) => <ReferralStatus status={r.status} /> },
];

export default function ReferralTable({ referrals, onRowClick }) {
  return (
    <DataTable
      columns={columns}
      data={referrals}
      onRowClick={onRowClick}
      emptyText="No referrals found"
    />
  );
}
