import ReportTable from "./ReportTable";
import ExportReport from "./ExportReport";

const hewColumns = [
  { key: "hew", label: "Health extension worker" },
  { key: "facility", label: "Facility" },
  { key: "mothers", label: "Mothers", sum: true },
  { key: "homeVisitsDone", label: "Visits done", sum: true },
  { key: "homeVisitsMissed", label: "Visits missed", sum: true },
  { key: "appointments", label: "Appointments", sum: true },
  { key: "followupsCompleted", label: "Follow-ups done", sum: true },
  { key: "followupsOverdue", label: "Overdue", sum: true },
  {
    key: "completionRate",
    label: "Visit completion",
    render: (r) => <span className={r.completionRate >= 75 ? "rate-good" : "rate-low"}>{r.completionRate}%</span>,
  },
];

export default function HEWActivityReport({ rows }) {
  return (
    <div>
      <div className="panel-head">
        <h3 className="section-title" style={{ margin: 0 }}>Health extension worker activity</h3>
        <ExportReport filename="hew-activity-report" columns={hewColumns} rows={rows} />
      </div>
      <ReportTable columns={hewColumns} rows={rows} />
    </div>
  );
}
