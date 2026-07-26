import { useEffect, useState, useCallback } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  fetchPost,
  fetchComments,
  createComment,
  deleteComment,
  fetchCategories,
  fetchUserProfile,
  likePost,
  unlikePost,
  deletePost,
  summarizePost,
} from "../api/client";

import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

import { MaskSvg } from "../utils/mask";
import { timeAgo } from "../utils/time";

import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";

import {
  IconChevronLeft,
  IconHeart,
  IconTrash,
} from "../components/Icons";

export default function PostDetail() {
  const { postId } = useParams();
  const { user } = useAuth();
  const { push } = useToast();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [categories, setCategories] = useState([]);
  const [comments, setComments] = useState(null);
  const [authorNames, setAuthorNames] = useState({});
  const [newComment, setNewComment] = useState("");
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState("");

  // AI Summary
  const [summary, setSummary] = useState("");
  const [loadingSummary, setLoadingSummary] = useState(false);

  const likedKey = `cc_liked_${postId}`;

  const [liked, setLiked] = useState(
    () => localStorage.getItem(likedKey) === "1"
  );

  const [likeBusy, setLikeBusy] = useState(false);

  const loadComments = useCallback(async () => {
    const list = await fetchComments(postId);

    setComments(list);

    const uniqueIds = [...new Set(list.map((c) => c.user_id))];

    const missing = uniqueIds.filter(
      (id) => !(id in authorNames)
    );

    if (missing.length) {
      const results = await Promise.all(
        missing.map((id) =>
          fetchUserProfile(id).catch(() => null)
        )
      );

      setAuthorNames((prev) => {
        const next = { ...prev };

        missing.forEach((id, index) => {
          next[id] =
            results[index]?.username || `user #${id}`;
        });

        return next;
      });
    }
  }, [postId, authorNames]);

  useEffect(() => {
    setPost(null);
    setComments(null);

    fetchCategories()
      .then(setCategories)
      .catch(() => {});

    fetchPost(postId)
      .then(setPost)
      .catch(() =>
        setError("This post isn't here anymore.")
      );

    loadComments().catch(() => {});
  }, [postId]);

  async function submitComment(e) {
    e.preventDefault();

    if (!newComment.trim()) return;

    setPosting(true);

    try {
      await createComment(postId, newComment.trim());

      setNewComment("");

      await loadComments();
    } catch (err) {
      push(
        err?.response?.data?.detail ||
          "Couldn't post that comment",
        "error"
      );
    } finally {
      setPosting(false);
    }
  }

  async function handleDeleteComment(id) {
    if (!window.confirm("Delete this comment?")) return;

    try {
      await deleteComment(id);

      setComments((prev) =>
        prev.filter((c) => c.id !== id)
      );
    } catch (err) {
      push(
        err?.response?.data?.detail ||
          "Couldn't delete that comment",
        "error"
      );
    }
  }

  async function toggleLike() {
    if (!user) {
      push("Log in to react to posts");
      return;
    }

    if (likeBusy) return;

    setLikeBusy(true);

    try {
      if (liked) {
        await unlikePost(postId);

        setLiked(false);

        setPost((p) => ({
          ...p,
          likes_count: Math.max(
            0,
            p.likes_count - 1
          ),
        }));

        localStorage.removeItem(likedKey);
      } else {
        await likePost(postId);

        setLiked(true);

        setPost((p) => ({
          ...p,
          likes_count: p.likes_count + 1,
        }));

        localStorage.setItem(likedKey, "1");
      }
    } catch (err) {
      push(
        err?.response?.data?.detail ||
          "Couldn't update your like",
        "error"
      );
    } finally {
      setLikeBusy(false);
    }
  }

  async function handleDeletePost() {
    if (
      !window.confirm(
        "Take this post down permanently?"
      )
    )
      return;

    try {
      await deletePost(postId);

      push("Post removed", "success");

      navigate("/");
    } catch (err) {
      push(
        err?.response?.data?.detail ||
          "Couldn't remove that post",
        "error"
      );
    }
  }

  async function handleSummarize() {
    if (loadingSummary) return;

    setLoadingSummary(true);

    try {
      const result = await summarizePost(post.id);

      setSummary(result.summary);
    } catch (err) {
      push(
        err?.response?.data?.detail ||
          "Couldn't generate summary",
        "error"
      );
    } finally {
      setLoadingSummary(false);
    }
  }

  if (error) {
    return (
      <div className="page">
        <EmptyState
          title="Not found"
          subtitle={error}
        />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="page">
        <Loader label="Opening post" />
      </div>
    );
  }

  const category = categories.find(
    (c) => c.id === post.category_id
  );

  const isOwner =
    user && user.id === post.author_id;

  // JSX return starts here...
  return (
  <div className="page">
    <button
      className="btn btn-ghost btn-sm"
      onClick={() => navigate(-1)}
      style={{ marginBottom: 18 }}
    >
      <IconChevronLeft size={15} /> Back
    </button>

    <article className="post-card" style={{ cursor: "default" }}>
      <div className="post-card-head">
        <MaskSvg
          seed={post.is_anonymous ? `anon-${post.id}` : post.author}
          size={38}
          anonymous={post.is_anonymous}
        />

        <div className="post-author">
          <span
            className={`post-author-name ${
              post.is_anonymous ? "anon" : ""
            }`}
          >
            {post.is_anonymous ? "Anonymous" : post.author}
          </span>

          <span className="post-meta">
            {timeAgo(post.created_at)}
          </span>
        </div>

        {category && (
          <span className="post-cat-pill">
            {category.name}
          </span>
        )}
      </div>

      <h1 style={{ fontSize: 24, marginBottom: 10 }}>
        {post.title}
      </h1>

      <p className="post-content">
        {post.content}
      </p>

      {/* AI Summary */}

      <button
        className="btn btn-secondary"
        onClick={handleSummarize}
        disabled={loadingSummary}
        style={{ marginTop: 16 }}
      >
        {loadingSummary
          ? "Generating Summary..."
          : "AI Summary"}
      </button>

      {summary && (
        <div
          style={{
            marginTop: 16,
            padding: 16,
            border: "1px solid #ddd",
            borderRadius: 10,
            background: "#f8f9fa",
          }}
        >
          <h3 style={{ marginBottom: 10 }}>
            AI Summary
          </h3>

          <p
            style={{
              whiteSpace: "pre-wrap",
              lineHeight: 1.6,
            }}
          >
            {summary}
          </p>
        </div>
      )}

      <div className="post-actions">
        <button
          className={`pill-btn ${liked ? "liked" : ""}`}
          onClick={toggleLike}
          disabled={likeBusy}
        >
          <IconHeart size={14} /> {post.likes_count}
        </button>

        {isOwner && (
          <button
            className="pill-btn owner-danger"
            onClick={handleDeletePost}
            style={{ marginLeft: "auto" }}
          >
            <IconTrash size={14} /> Delete Post
          </button>
        )}
      </div>
    </article>

    <div
      className="page-head"
      style={{
        marginTop: 30,
        marginBottom: 14,
      }}
    >
      <h2 style={{ fontSize: 18 }}>
        {comments ? comments.length : ""}{" "}
        {comments?.length === 1
          ? "reply"
          : "replies"}
      </h2>
    </div>

    {user ? (
      <form
        className="comment-composer"
        onSubmit={submitComment}
      >
        <MaskSvg
          seed={user.username}
          size={34}
        />

        <div className="field">
          <input
            placeholder="Add a reply..."
            value={newComment}
            onChange={(e) =>
              setNewComment(e.target.value)
            }
          />
        </div>

        <button
          className="btn btn-primary btn-sm"
          type="submit"
          disabled={
            posting || !newComment.trim()
          }
        >
          {posting ? "Sending..." : "Reply"}
        </button>
      </form>
    ) : (
      <p
        style={{
          color: "var(--text-3)",
          fontSize: 13,
          marginBottom: 20,
        }}
      >
        <Link
          to="/login"
          style={{
            color: "var(--violet-deep)",
            fontWeight: 600,
          }}
        >
          Log in
        </Link>{" "}
        to join the conversation.
      </p>
    )}

    {comments === null && (
      <Loader label="Loading replies" />
    )}

    {comments &&
      comments.length === 0 && (
        <EmptyState
          title="No replies yet"
          subtitle="Say something first."
        />
      )}

    {comments &&
      comments.length > 0 && (
        <div>
          {comments.map((c) => (
            <div
              className="comment-item"
              key={c.id}
            >
              <MaskSvg
                seed={
                  authorNames[c.user_id] ||
                  `u${c.user_id}`
                }
                size={32}
              />

              <div className="comment-bubble">
                <div className="comment-head">
                  <span className="comment-author">
                    {authorNames[c.user_id] ||
                      "..."}
                  </span>

                  <span className="comment-time">
                    {timeAgo(c.created_at)}
                  </span>

                  {user &&
                    user.id === c.user_id && (
                      <button
                        className="btn-icon comment-del"
                        style={{
                          width: 26,
                          height: 26,
                        }}
                        onClick={() =>
                          handleDeleteComment(
                            c.id
                          )
                        }
                      >
                        <IconTrash size={12} />
                      </button>
                    )}
                </div>

                <p className="comment-text">
                  {c.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
  </div>
);
}