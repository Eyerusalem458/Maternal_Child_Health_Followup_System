
import MainLayout from "./MainLayout";

import "../styles/dashboard.css";
import "../styles/tables.css";
import "../styles/reports.css";

// Reusable inline SVG icon (no additional package required)
const Icon = ({ d }) => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

// Reusable SVG path helpers
const circle = (x, y, r) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

const person =
  "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" +
  circle(12, 7, 4);

const people =
  "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" +
  circle(9, 7, 4) +
  "M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75";

const paths = {
  dashboard:
    "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",

  patients: people,

  mother: person,

  child:
    circle(12, 12, 10) +
    "M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01",

  care:
    "M22 12h-4l-3 9L9 3l-3 9H2",

  appointment:
    "M3 5h18v16H3zM16 3v4M8 3v4M3 10h18",

  followup:
    "M17 2l4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3",

  home:
    "M3 10l9-7 9 7v11H3zM9 21v-8h6v8",

  referral:
    "M5 12h14M13 6l6 6-6 6",

  team: people,

  hew:
    "M3 5h18v14H3zM7 10h4M7 14h10",

  attendance:
    circle(12, 12, 10) + "M12 6v6l4 2",

  task:
    "M9 3h6v4H9zM9 5H5v16h14V5h-4M9 14l2 2 4-4",

  report:
    "M3 3v18h18M7 15l4-4 3 3 6-7",

  notification:
    "M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0",

  account: person,
};

// Reusable sidebar item
const item = (path, label, icon) => ({
  to: `/supervisor${path}`,
  label,
  icon: <Icon d={paths[icon]} />,
});

// Supervisor sidebar navigation
const links = [
  // Main dashboard
  {
    ...item("", "Dashboard", "dashboard"),
    end: true,
  },

  // Primary responsibility: staff management
  {
    label: "HEW Monitoring",
    icon: <Icon d={paths.team} />,
    children: [
      item("/hews", "Manage HEWs", "hew"),
      item("/attendance", "Attendance", "attendance"),
      item("/tasks", "Task Assignment", "task"),
    ],
  },

  // Maternal and child health monitoring
  {
    label: "MCH Monitoringcd C:\Users\Nafkot\Desktop\Maternal_Child_Health_Followup_System",
    icon: <Icon d={paths.patients} />,
    children: [
      item("/mothers", "Mothers", "mother"),
      item("/children", "Children", "child"),
    ],
  },

  // Follow-up and healthcare activities
  {
    label: "Care Tracking",
    icon: <Icon d={paths.care} />,
    children: [
      item("/appointments", "Appointments", "appointment"),
      item("/followups", "Follow-ups", "followup"),
      item("/home-visits", "Home Visits", "home"),
      item("/referrals", "Referrals", "referral"),
    ],
  },

  // Reports and system updates
  item("/notifications", "Notifications", "notification"),
  item("/reports", "Reports", "report"),

  // Personal settings
  item("/account", "My Account", "account"),
];

export default function SupervisorLayout() {
  return <MainLayout links={links} />;
}
