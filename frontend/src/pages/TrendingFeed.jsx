import { useEffect, useState } from "react";
import { fetchTrendingPosts, fetchCategories } from "../api/client";
import PostCard from "../components/PostCard";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";

export default function TrendingFeed() {
  const [posts, setPosts] = useState(null);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([fetchTrendingPosts(), fetchCategories()])
      .then(([p, c]) => {
        setPosts(p); // already sorted by likes on the backend
        setCategories(c);
      })
      .catch(() => setError("Couldn't load trending posts."));
  }, []);

  function handleDeleted(id) {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="page">
      <div className="page-head">
        <h1>Trending</h1>
        <p>Most-liked posts, ranked by the board itself.</p>
      </div>

      {error && <EmptyState title="Something went sideways" subtitle={error} />}
      {!error && posts === null && <Loader label="Ranking the board" />}
      {posts && posts.length === 0 && (
        <EmptyState title="Nothing trending yet" subtitle="Once posts start getting likes, they'll show up here." />
      )}
      {posts && posts.map((post) => (
        <PostCard key={post.id} post={post} categories={categories} onDeleted={handleDeleted} />
      ))}
    </div>
  );
}