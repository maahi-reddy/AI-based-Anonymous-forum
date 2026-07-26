import axios from "axios";

export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("cc_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let onUnauthorized = () => {};
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err?.response?.status === 401) {
      onUnauthorized();
    }
    return Promise.reject(err);
  }
);

function errMessage(err, fallback) {
  return err?.response?.data?.detail || err?.message || fallback;
}

/* ---------------- Auth ---------------- */
export async function registerUser({ username, email, password }) {
  try {
    const { data } = await api.post("/auth/register", { username, email, password });
    return data;
  } catch (err) {
    throw new Error(errMessage(err, "Registration failed"));
  }
}

export async function loginUser({ email, password }) {
  try {
    const form = new URLSearchParams();
    form.append("username", email);
    form.append("password", password);
    const { data } = await api.post("/auth/login", form, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });
    return data;
  } catch (err) {
    throw new Error(errMessage(err, "Login failed"));
  }
}

/* ---------------- Users ---------------- */
export async function fetchMyProfile() {
  const { data } = await api.get("/users/me");
  return data;
}
export async function fetchUserProfile(userId) {
  const { data } = await api.get(`/users/${userId}`);
  return data;
}
export async function fetchDashboard() {
  const { data } = await api.get("/users/dashboard");
  return data;
}

/* ---------------- Categories ---------------- */
export async function fetchCategories() {
  const { data } = await api.get("/categories/");
  return data;
}
export async function createCategory(name) {
  const { data } = await api.post("/categories/", { name });
  return data;
}

/* ---------------- Posts ---------------- */
export async function fetchPosts() {
  const { data } = await api.get("/posts/");
  return data;
}
export async function fetchPost(postId) {
  const { data } = await api.get(`/posts/${postId}`);
  return data;
}
export async function searchPosts(query) {
  const { data } = await api.get("/posts/search", { params: { query } });
  return data;
}
export async function fetchTrendingPosts() {
  const { data } = await api.get("/posts/trending");
  return data;
}
export async function fetchPostsByCategory(categoryId) {
  const { data } = await api.get(`/posts/category/${categoryId}`);
  return data;
}
export async function createPost(payload) {
  try {
    const { data } = await api.post("/posts/", payload);
    return data;
  } catch (err) {
    throw new Error(errMessage(err, "Could not publish post"));
  }
}
export async function updatePost(postId, payload) {
  const { data } = await api.put(`/posts/${postId}`, payload);
  return data;
}
export async function deletePost(postId) {
  const { data } = await api.delete(`/posts/${postId}`);
  return data;
}

/* ---------------- Comments ---------------- */
export async function fetchComments(postId) {
  const { data } = await api.get(`/comments/posts/${postId}`);
  return data;
}
export async function createComment(postId, content) {
  const { data } = await api.post(`/comments/posts/${postId}`, { content });
  return data;
}
export async function deleteComment(commentId) {
  const { data } = await api.delete(`/comments/${commentId}`);
  return data;
}

/* ---------------- Likes ---------------- */
export async function likePost(postId) {
  const { data } = await api.post(`/likes/posts/${postId}`);
  return data;
}
export async function unlikePost(postId) {
  const { data } = await api.delete(`/likes/posts/${postId}`);
  return data;
}
export async function fetchLikesCount(postId) {
  const { data } = await api.get(`/likes/posts/${postId}`);
  return data;
}

/* ---------------- Notifications ---------------- */
export async function fetchNotifications() {
  const { data } = await api.get("/notifications/");
  return data;
}
export async function markNotificationRead(notificationId) {
  const { data } = await api.put(`/notifications/${notificationId}/read`);
  return data;
}

/* ---------------- AI ---------------- */
export async function askAI(question) {
  try {
    const { data } = await api.post("/ai/chat", { question });
    return data.answer;
  } catch (err) {
    throw new Error(errMessage(err, "The AI assistant is unavailable right now"));
  }
}
export async function summarizePost(postId) {
  const { data } = await api.post(`/ai/summarize/${postId}`);
  return data.summary;
}
