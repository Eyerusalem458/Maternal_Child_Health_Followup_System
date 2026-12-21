import DataTable from "../common/DataTable";
import ReferralStatus, { UrgencyBadge } from "./ReferralStatus";
import { formatDate } from "../../utils/dateFormatter";
import { getPatientName } from "../../api/referral.api";

// selectedId: pass a value (or null) to show the selection column. onView: shows a View button.
export default function ReferralTable({ referrals, onRowClick, onView, selectedId }) {
  const columns = [];

  if (selectedId !== undefined) {
    columns.push({
      key: "sel",
      label: "",
      render: (r) => <span className={`ref-radio ${selectedId === r.id ? "on" : ""}`} aria-hidden="true" />,
    });
  }

  columns.push(
    { key: "id", label: "Ref ID" },
    {
      key: "patient",
      label: "Mother / Child",
      render: (r) => (
        <>
          <strong>{getPatientName(r)}</strong>
          <br />
          <small className="muted">{r.patientType === "child" ? "Child" : "Mother"}</small>
        </>
      ),
    },
    {
      key: "referredBy",
      label: "Referred by",
      render: (r) => (r.referredBy ? `${r.referredBy.name} (${r.referredBy.kebele})` : "-"),
    },
    { key: "toFacility", label: "To facility" },
    { key: "urgency", label: "Urgency", render: (r) => <UrgencyBadge urgency={r.urgency} /> },
    { key: "status", label: "Status", render: (r) => <ReferralStatus status={r.status} /> },
    { key: "createdAt", label: "Date", render: (r) => formatDate(r.createdAt) }
  );

  if (onView) {
    columns.push({
      key: "action",
      label: "Action",
      render: (r) => (
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={(e) => {
            e.stopPropagation();
            onView(r);
          }}
        >
          View
        </button>
      ),
    });
  }

  return (
    <DataTable
      columns={columns}
      data={referrals}
      onRowClick={onRowClick}
      emptyText="No referrals found"
    />
  );
}
