import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchDashboard } from "../api/client";
import { MaskSvg } from "../utils/mask";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboard()
      .then(setData)
      .catch(() => setError("Log in to see your dashboard."));
  }, []);

  if (error) return <div className="page"><EmptyState title="Not logged in" subtitle={error} /></div>;
  if (!data) return <div className="page"><Loader label="Pulling your stats" /></div>;

  return (
    <div className="page">
      <div className="profile-hero">
        <MaskSvg seed={data.username} size={64} />
        <div>
          <h1 style={{ fontSize: 22 }}>Welcome back, {data.username}</h1>
          <p style={{ color: "var(--text-3)", fontSize: 13 }} className="mono">Here's how your corner of the board is doing</p>
          <div className="profile-stats">
            <div className="profile-stat"><b>{data.posts_count}</b><span>Posts</span></div>
            <div className="profile-stat"><b>{data.comments_count}</b><span>Replies</span></div>
            <div className="profile-stat"><b>{data.likes_received}</b><span>Likes received</span></div>
          </div>
        </div>
      </div>

      <div className="page-head" style={{ marginBottom: 14 }}>
        <h2 style={{ fontSize: 18 }}>Your recent posts</h2>
        <p>The last few things you've pinned up.</p>
      </div>

      {data.recent_posts.length === 0 ? (
        <EmptyState title="Nothing posted yet" subtitle="Pin something up and it'll show here." />
      ) : (
        data.recent_posts.map((p) => (
          <Link key={p.id} to={`/posts/${p.id}`} className="post-card" style={{ display: "block" }}>
            <div className="post-card-head">
              <MaskSvg seed={data.username} size={32} />
              <div className="post-author">
                <span className="post-author-name">{data.username}</span>
                <span className="post-meta mono">post #{p.id}</span>
              </div>
            </div>
            <h3 className="post-title" style={{ marginBottom: 0 }}>{p.title}</h3>
          </Link>
        ))
      )}
    </div>
  );
}