import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchPosts, fetchCategories } from "../api/client";
import PostCard from "../components/PostCard";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";

export default function SearchResults() {
  const [params] = useSearchParams();
  const q = params.get("q") || "";
  const [posts, setPosts] = useState(null);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!q) return;
    setPosts(null);
    Promise.all([searchPosts(q), fetchCategories()])
      .then(([p, c]) => {
        setPosts(p);
        setCategories(c);
      })
      .catch(() => setError("Search hit a snag."));
  }, [q]);

  function handleDeleted(id) {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="page">
      <div className="page-head">
        <h1>Search</h1>
        <p>Results for <span className="mono">"{q}"</span></p>
      </div>
      {error && <EmptyState title="Something went sideways" subtitle={error} />}
      {!error && posts === null && <Loader label="Searching" />}
      {posts && posts.length === 0 && (
        <EmptyState title="No matches" subtitle="Try a different word or check for typos." />
      )}
      {posts && posts.map((post) => (
        <PostCard key={post.id} post={post} categories={categories} onDeleted={handleDeleted} />
      ))}
    </div>
  );
}
