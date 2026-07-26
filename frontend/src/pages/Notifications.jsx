import { useEffect, useState } from "react";
import { fetchNotifications, markNotificationRead } from "../api/client";
import { timeAgo } from "../utils/time";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import { IconBell } from "../components/Icons";

export default function Notifications() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchNotifications()
      .then(setItems)
      .catch(() => setError("Log in to see your notifications."));
  }, []);

  async function handleClick(n) {
    if (n.is_read) return;
    setItems((prev) => prev.map((i) => (i.id === n.id ? { ...i, is_read: true } : i)));
    try {
      await markNotificationRead(n.id);
    } catch {
      /* revert silently isn't critical */
    }
  }

  return (
    <div className="page">
      <div className="page-head">
        <h1>Notifications</h1>
        <p>Likes and replies on your posts land here.</p>
      </div>
      {error && <EmptyState title="Not logged in" subtitle={error} />}
      {!error && items === null && <Loader label="Checking your notifications" />}
      {items && items.length === 0 && (
        <EmptyState title="All caught up" subtitle="Nothing new since you last checked." />
      )}
      {items && items.map((n) => (
        <div key={n.id} className={`notif-item ${n.is_read ? "" : "unread"}`} onClick={() => handleClick(n)}>
          {!n.is_read ? <span className="notif-dot" /> : <IconBell size={16} color="var(--text-3)" />}
          <div>
            <p className="notif-text">{n.message}</p>
            <p className="notif-time">{timeAgo(n.created_at)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
