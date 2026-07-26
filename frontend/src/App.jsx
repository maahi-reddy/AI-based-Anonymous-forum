import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import AppShell from "./components/AppShell";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Feed from "./pages/Feed";
import CategoryFeed from "./pages/CategoryFeed";
import SearchResults from "./pages/SearchResults";
import PostDetail from "./pages/PostDetail";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";
import Loader from "./components/Loader";
import Dashboard from "./pages/Dashboard";
import TrendingFeed from "./pages/TrendingFeed";

function Gate({ children }) {
  const { initializing } = useAuth();
  if (initializing) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Loader label="Waking up the board" />
      </div>
    );
  }
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Gate>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route element={<AppShell />}>
                <Route path="/" element={<Feed />} />
                <Route path="/category/:categoryId" element={<CategoryFeed />} />
                <Route path="/search" element={<SearchResults />} />
                <Route path="/posts/:postId" element={<PostDetail />} />
                <Route path="/notifications" element={<Notifications />} />
                <Route path="/profile/:userId" element={<Profile />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/trending" element={<TrendingFeed />} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Gate>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}
