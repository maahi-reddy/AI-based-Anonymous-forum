import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchPostsByCategory, fetchCategories } from "../api/client";
import PostCard from "../components/PostCard";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";

export default function CategoryFeed() {
  const { categoryId } = useParams();
  const [posts, setPosts] = useState(null);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    setPosts(null);
    Promise.all([fetchPostsByCategory(categoryId), fetchCategories()])
      .then(([p, c]) => {
        setPosts([...p].reverse());
        setCategories(c);
      })
      .catch(() => setError("Couldn't load this category."));
  }, [categoryId]);

  const category = categories.find((c) => String(c.id) === String(categoryId));

  function handleDeleted(id) {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="page">
      <div className="page-head">
        <h1>{category ? category.name : "Category"}</h1>
        <p>Posts filed under this tag.</p>
      </div>
      {error && <EmptyState title="Something went sideways" subtitle={error} />}
      {!error && posts === null && <Loader label="Filtering the board" />}
      {posts && posts.length === 0 && (
        <EmptyState title="Quiet in here" subtitle="No posts in this category yet." />
      )}
      {posts && posts.map((post) => (
        <PostCard key={post.id} post={post} categories={categories} onDeleted={handleDeleted} />
      ))}
    </div>
  );
}
