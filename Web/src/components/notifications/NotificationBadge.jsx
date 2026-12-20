// Bell button with the unread counter
export default function NotificationBadge({ count = 0, onClick }) {
  return (
    <button
      type="button"
      className="notif-bell"
      onClick={onClick}
      aria-label={count ? `Notifications, ${count} unread` : "Notifications"}
    >
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.7 21a2 2 0 0 1-3.4 0" />
      </svg>
      {count > 0 && <span className="notif-count">{count > 99 ? "99+" : count}</span>}
    </button>
  );
}
