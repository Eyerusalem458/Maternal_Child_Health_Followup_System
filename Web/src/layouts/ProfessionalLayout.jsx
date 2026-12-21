import { useState } from "react";
import MainLayout from "./MainLayout";
import { NotificationProvider } from "../context/NotificationContext";
import { useNotifications } from "../hooks/useNotifications";
import NotificationBadge from "../components/notifications/NotificationBadge";
import NotificationList from "../components/notifications/NotificationList";
import "../assets/styles/sms.css";

// small inline icons for the sidebar (same style as the admin layout)
const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const icons = {
  dashboard: <Icon><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /></Icon>,
  referrals: <Icon><polyline points="22 12 16 12 14 15 10 15 8 12 2 12" /><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" /></Icon>,
  account: <Icon><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></Icon>,
};

const links = [
  { to: "/professional", label: "Dashboard", icon: icons.dashboard, end: true },
  { to: "/professional/referrals", label: "Referrals", icon: icons.referrals },
  { to: "/professional/account", label: "My Account", icon: icons.account },
];

// floating bell (bottom-right), same as the admin layout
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

export default function ProfessionalLayout() {
  return (
    <NotificationProvider>
      <MainLayout links={links} />
      <NotificationMenu />
    </NotificationProvider>
  );
}
