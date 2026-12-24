import { timeAgo } from "../../utils/dateTime";

export default function NotificationList({ notifications, loading, onRead, onReadAll }) {
  const hasUnread = notifications.some((n) => !n.read);

  return (
    <div className="notif-list">
      <div className="notif-head">
        <strong>Notifications</strong>
        <button type="button" className="link-btn" onClick={onReadAll} disabled={!hasUnread}>
          Mark all as read
        </button>
      </div>

      {loading ? (
        <p className="muted notif-empty">Loading...</p>
      ) : notifications.length === 0 ? (
        <p className="muted notif-empty">No notifications</p>
      ) : (
        notifications.map((n) => (
          <button
            key={n.id}
            type="button"
            className={`notif-item notif-${n.type} ${n.read ? "" : "unread"}`}
            onClick={() => !n.read && onRead(n.id)}
          >
            <span className="notif-title">{n.title}</span>
            <span className="notif-msg">{n.message}</span>
            <small className="muted">{timeAgo(n.createdAt)}</small>
          </button>
        ))
      )}
    </div>
  );
}
