import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchUserProfile } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { MaskSvg } from "../utils/mask";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";

export default function Profile() {
  const { userId } = useParams();
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setProfile(null);
    fetchUserProfile(userId)
      .then(setProfile)
      .catch(() => setError("Couldn't find that person."));
  }, [userId]);

  if (error) return <div className="page"><EmptyState title="Not found" subtitle={error} /></div>;
  if (!profile) return <div className="page"><Loader label="Loading profile" /></div>;

  const isMe = user && user.id === profile.id;

  return (
    <div className="page">
      <div className="profile-hero">
        <MaskSvg seed={profile.username} size={64} />
        <div>
          <h1 style={{ fontSize: 22 }}>{profile.username}{isMe && <span className="eyebrow" style={{ marginLeft: 10 }}>you</span>}</h1>
          <p style={{ color: "var(--text-3)", fontSize: 13 }} className="mono">{profile.email}</p>
          <div className="profile-stats">
            <div className="profile-stat"><b>{profile.posts_count}</b><span>Posts</span></div>
            <div className="profile-stat"><b>{profile.comments_count}</b><span>Replies</span></div>
          </div>
        </div>
      </div>
      <EmptyState
        title="Post history is private"
        subtitle="Anonymous posting means we don't surface a full activity feed here — by design."
      />
    </div>
  );
}
