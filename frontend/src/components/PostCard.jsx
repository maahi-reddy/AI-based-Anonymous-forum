import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MaskSvg } from "../utils/mask";
import { IconHeart, IconMessage, IconTrash } from "./Icons";
import { likePost, unlikePost, deletePost } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { timeAgo } from "../utils/time";

export default function PostCard({ post, categories = [], onDeleted, clamp = true, commentCount }) {
  const { user } = useAuth();
  const { push } = useToast();
  const navigate = useNavigate();
  const likedKey = `cc_liked_${post.id}`;
  const [liked, setLiked] = useState(() => localStorage.getItem(likedKey) === "1");
  const [likes, setLikes] = useState(post.likes_count || 0);
  const [busy, setBusy] = useState(false);

  const category = categories.find((c) => c.id === post.category_id);
  const isOwner = user && user.id === post.author_id;

  async function toggleLike(e) {
    e.stopPropagation();
    if (!user) {
      push("Log in to react to posts");
      return;
    }
    if (busy) return;
    setBusy(true);
    try {
      if (liked) {
        await unlikePost(post.id);
        setLiked(false);
        setLikes((n) => Math.max(0, n - 1));
        localStorage.removeItem(likedKey);
      } else {
        await likePost(post.id);
        setLiked(true);
        setLikes((n) => n + 1);
        localStorage.setItem(likedKey, "1");
      }
    } catch (err) {
      push(err?.response?.data?.detail || "Couldn't update your like", "error");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(e) {
    e.stopPropagation();
    if (!window.confirm("Take this post down for good?")) return;
    try {
      await deletePost(post.id);
      push("Post removed", "success");
      onDeleted?.(post.id);
    } catch (err) {
      push(err?.response?.data?.detail || "Couldn't remove that post", "error");
    }
  }

  return (
    <article className="post-card" onClick={() => navigate(`/posts/${post.id}`)} role="button" tabIndex={0}>
      <div className="post-card-head">
        <MaskSvg seed={post.is_anonymous ? `anon-${post.id}` : post.author} size={34} anonymous={post.is_anonymous} />
        <div className="post-author">
          <span className={`post-author-name ${post.is_anonymous ? "anon" : ""}`}>
            {post.is_anonymous ? "Anonymous" : post.author}
          </span>
          <span className="post-meta">{timeAgo(post.created_at)}</span>
        </div>
        {category && <span className="post-cat-pill">{category.name}</span>}
      </div>

      <h3 className="post-title">{post.title}</h3>
      <p className={`post-content ${clamp ? "clamp" : ""}`}>{post.content}</p>

      <div className="post-actions">
        <button className={`pill-btn ${liked ? "liked" : ""}`} onClick={toggleLike} disabled={busy}>
          <IconHeart size={14} /> {likes}
        </button>
        <button className="pill-btn" onClick={(e) => { e.stopPropagation(); navigate(`/posts/${post.id}`); }}>
          <IconMessage size={14} /> {commentCount !== undefined ? commentCount : "Reply"}
        </button>
        {isOwner && (
          <button className="pill-btn owner-danger" onClick={handleDelete} style={{ marginLeft: "auto" }}>
            <IconTrash size={14} /> Delete
          </button>
        )}
      </div>
    </article>
  );
}
