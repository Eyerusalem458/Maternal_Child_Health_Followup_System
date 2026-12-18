import ReportTable from "./ReportTable";
import ExportReport from "./ExportReport";

const facilityColumns = [
  { key: "facility", label: "Facility" },
  { key: "mothers", label: "Mothers", sum: true },
  { key: "children", label: "Children", sum: true },
  { key: "appointments", label: "Appointments", sum: true },
  { key: "missedAppointments", label: "Missed appts", sum: true },
  { key: "followups", label: "Follow-ups", sum: true },
  { key: "overdueFollowups", label: "Overdue follow-ups", sum: true },
  { key: "homeVisits", label: "Home visits done", sum: true },
  { key: "referrals", label: "Referrals sent", sum: true },
];

export default function FacilityReport({ rows }) {
  return (
    <div>
      <div className="panel-head">
        <h3 className="section-title" style={{ margin: 0 }}>Facility performance</h3>
        <ExportReport filename="facility-report" columns={facilityColumns} rows={rows} />
      </div>
      <ReportTable columns={facilityColumns} rows={rows} />
    </div>
  );
}
