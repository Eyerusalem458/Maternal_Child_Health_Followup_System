import { useState } from "react";
import MainLayout from "./MainLayout";
import { NotificationProvider } from "../context/NotificationContext";
import { useNotifications } from "../hooks/useNotifications";
import NotificationBadge from "../components/notifications/NotificationBadge";
import NotificationList from "../components/notifications/NotificationList";
import "../assets/styles/sms.css";

// small inline icons for the sidebar (no extra package needed)
const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const icons = {
  dashboard: <Icon><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /></Icon>,
  users: <Icon><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></Icon>,
  facilities: <Icon><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" /><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" /><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" /><path d="M10 6h4" /><path d="M10 10h4" /><path d="M10 14h4" /><path d="M10 18h4" /></Icon>,
  sms: <Icon><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /><path d="M7 8h10" /><path d="M7 12h6" /></Icon>,
  history: <Icon><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></Icon>,
  account: <Icon><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></Icon>,
  settings: <Icon><line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" /><line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" /><line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" /><line x1="1" y1="14" x2="7" y2="14" /><line x1="9" y1="8" x2="15" y2="8" /><line x1="17" y1="16" x2="23" y2="16" /></Icon>,
};

const links = [
  { to: "/admin", label: "Dashboard", icon: icons.dashboard, end: true },
  { to: "/admin/users", label: "Users", icon: icons.users },
  { to: "/admin/facilities", label: "My Facility", icon: icons.facilities },
  { to: "/admin/sms", label: "SMS Management", icon: icons.sms, end: true },
  { to: "/admin/sms/history", label: "SMS History", icon: icons.history },
  { to: "/admin/settings", label: "System Settings", icon: icons.settings },
  { to: "/admin/account", label: "My Account", icon: icons.account },
];

// floating bell (bottom-right) so the shared Header/MainLayout stay untouched
function NotificationMenu() {
  const [open, setOpen] = useState(false);
  const { notifications, unreadCount, loading, markRead, markAllRead } = useNotifications();

  return (
    <div className="notif-fab">
      {open && (
        <div className="notif-panel">
          <NotificationList
            notifications={notifications}
            loading={loading}
            onRead={markRead}
            onReadAll={markAllRead}
          />
        </div>
      )}
      <NotificationBadge count={unreadCount} onClick={() => setOpen((o) => !o)} />
    </div>
  );
}

export default function AdminLayout() {
  return (
    <NotificationProvider>
      <MainLayout links={links} />
      <NotificationMenu />
    </NotificationProvider>
  );
}
