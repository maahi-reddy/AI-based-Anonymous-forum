import { useState } from "react";
import { createPost } from "../api/client";
import { useToast } from "../context/ToastContext";
import { IconX } from "./Icons";

export default function ComposerModal({ categories, onClose, onCreated }) {
  const { push } = useToast();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError("Give it a title and a few words before posting.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const post = await createPost({
        title: title.trim(),
        content: content.trim(),
        is_anonymous: isAnonymous,
        category_id: categoryId ? Number(categoryId) : null,
      });
      push("Posted to the board", "success");
      onCreated?.(post);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>Pin something up</h3>
          <button className="btn-icon modal-close" onClick={onClose}><IconX size={16} /></button>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="p-title">Title</label>
            <input
              id="p-title"
              placeholder="What's on your mind?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={120}
              autoFocus
            />
          </div>
          <div className="field">
            <label htmlFor="p-content">Details</label>
            <textarea
              id="p-content"
              placeholder="Say as much as you want — nobody has to know it's you."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
            />
          </div>
          <div className="field">
            <label htmlFor="p-cat">Category</label>
            <select id="p-cat" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
              <option value="">No category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <label className="checkbox-row" style={{ marginBottom: 18 }}>
            <input type="checkbox" checked={isAnonymous} onChange={(e) => setIsAnonymous(e.target.checked)} />
            Post anonymously — your mask, not your name
          </label>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? "Pinning…" : "Pin to board"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
