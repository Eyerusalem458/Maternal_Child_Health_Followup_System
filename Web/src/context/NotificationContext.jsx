import { createContext, useEffect, useState } from "react";
import { getNotifications, markAllNotificationsRead, markNotificationRead } from "../api/notification.api";

export const NotificationContext = createContext(null);

const POLL_MS = 30000;

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const [reloadKey, setReloadKey] = useState(0);
  const refresh = () => setReloadKey((k) => k + 1);

  useEffect(() => {
    let active = true;
    const load = () =>
      getNotifications()
        .then((res) => active && setNotifications(res.data.data))
        .catch(() => {}) // keep the previous list if the server is unreachable
        .finally(() => active && setLoading(false));
    load();
    const timer = setInterval(load, POLL_MS);
    return () => { active = false; clearInterval(timer); };
  }, [reloadKey]);

  const markRead = async (id) => {
    setNotifications((list) => list.map((n) => (n.id === id ? { ...n, read: true } : n)));
    try { await markNotificationRead(id); } catch { refresh(); }
  };

  const markAllRead = async () => {
    setNotifications((list) => list.map((n) => ({ ...n, read: true })));
    try { await markAllNotificationsRead(); } catch { refresh(); }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, loading, refresh, markRead, markAllRead }}>
      {children}
    </NotificationContext.Provider>
  );
}
