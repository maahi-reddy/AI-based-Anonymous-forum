import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { fetchPosts, fetchCategories } from "../api/client";
import PostCard from "../components/PostCard";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";

export default function Feed() {
  const { openComposer } = useOutletContext() || {};
  const [posts, setPosts] = useState(null);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([fetchPosts(), fetchCategories()])
      .then(([p, c]) => {
        setPosts([...p].reverse());
        setCategories(c);
      })
      .catch(() => setError("Couldn't load the board. Is the API running?"));
  }, []);

  function handleDeleted(id) {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="page">
      <div className="page-head">
        <h1>The board</h1>
        <p>Everything posted across campus, newest pinned first.</p>
      </div>

      {error && <EmptyState title="Something went sideways" subtitle={error} />}
      {!error && posts === null && <Loader label="Fetching the board" />}
      {posts && posts.length === 0 && (
        <EmptyState
          title="Nothing's pinned up yet"
          subtitle="Be the first to say something."
          action={openComposer && { label: "Write a post", onClick: openComposer }}
        />
      )}
      {posts && posts.map((post) => (
        <PostCard key={post.id} post={post} categories={categories} onDeleted={handleDeleted} />
      ))}
    </div>
  );
}
