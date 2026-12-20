import MainLayout from "./MainLayout";
import "../styles/dashboard.css";
import "../styles/tables.css";
import "../styles/reports.css";

// Same shell as the professional module: header + collapsible sidebar + footer (MainLayout)
const links = [
  { to: "/supervisor", label: "Dashboard", end: true },
  { to: "/supervisor/mothers", label: "Mothers" },
  { to: "/supervisor/children", label: "Children" },
  { to: "/supervisor/appointments", label: "Appointments" },
  { to: "/supervisor/followups", label: "Follow-ups" },
  { to: "/supervisor/home-visits", label: "Home Visits" },
  { to: "/supervisor/referrals", label: "Referrals" },
  { to: "/supervisor/reports", label: "Reports" },
];

export default function SupervisorLayout() {
  return <MainLayout links={links} />;
}
