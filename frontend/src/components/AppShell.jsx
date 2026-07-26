import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { fetchCategories, fetchNotifications, searchPosts } from "../api/client";
import { MaskSvg } from "../utils/mask";
import {
  IconFeed, IconTag, IconBell, IconUser, IconSearch, IconPlus, IconLogOut, IconMask, IconSparkles, IconTrendingUp,
} from "./Icons";
import AIChatWidget from "./AIChatWidget";
import ComposerModal from "./ComposerModal";

export default function AppShell() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [unread, setUnread] = useState(0);
  const [composerOpen, setComposerOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    let alive = true;
    async function poll() {
      try {
        const list = await fetchNotifications();
        if (alive) setUnread(list.filter((n) => !n.is_read).length);
      } catch {
        /* not logged in or offline */
      }
    }
    poll();
    const id = setInterval(poll, 20000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [user]);

  function submitSearch(e) {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link to="/" className="brand">
          <span className="brand-mark"><IconMask size={18} color="#D6F14C" /></span>
          <span className="brand-name">
            CampusConnect
            <small>say it anonymously</small>
          </span>
        </Link>

        <NavLink to="/" end className="nav-link"><IconFeed /> Feed</NavLink>
        <NavLink to="/trending" className="nav-link"><IconTrendingUp /> Trending</NavLink>
        {user && (
          <NavLink to="/dashboard" className="nav-link"><IconSparkles /> Dashboard</NavLink>
        )}
        <NavLink to="/notifications" className="nav-link">
          <IconBell /> Notifications
          {unread > 0 && <span className="badge-dot">{unread > 9 ? "9+" : unread}</span>}
        </NavLink>
        {user && (
          <NavLink to={`/profile/${user.id}`} className="nav-link"><IconUser /> Profile</NavLink>
        )}

        <div className="sidebar-section">
          <div className="eyebrow" style={{ padding: "0 12px", marginBottom: 8 }}>Categories</div>
          <div className="sidebar-cats">
            <NavLink to="/" end className="cat-link">
              <span>All posts</span>
            </NavLink>
            {categories.map((c) => (
              <NavLink key={c.id} to={`/category/${c.id}`} className="cat-link">
                <span><IconTag size={13} style={{ marginRight: 6, verticalAlign: -2 }} />{c.name}</span>
              </NavLink>
            ))}
          </div>
        </div>

        <div className="sidebar-footer">
          {user ? (
            <>
              <Link to={`/profile/${user.id}`} className="mini-profile">
                <MaskSvg seed={user.username} size={36} />
                <div>
                  <div className="mini-profile-name">{user.username}</div>
                  <div className="mini-profile-sub">@{user.username.toLowerCase()}</div>
                </div>
              </Link>
              <button className="nav-link" style={{ width: "100%", marginTop: 4 }} onClick={logout}>
                <IconLogOut /> Log out
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary btn-block">Log in</Link>
          )}
        </div>
      </aside>

      <div className="main-col">
        <div className="topbar">
          <form className="search-box" onSubmit={submitSearch}>
            <IconSearch size={16} />
            <input
              placeholder="Search the board…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
          <div className="topbar-actions">
            {user ? (
              <button className="btn btn-accent" onClick={() => setComposerOpen(true)}>
                <IconPlus size={16} /> New post
              </button>
            ) : (
              <Link className="btn btn-primary" to="/login">Log in to post</Link>
            )}
          </div>
        </div>

        <Outlet context={{ openComposer: () => setComposerOpen(true) }} />
      </div>

      <MobileNav unread={unread} />

      {user && <AIChatWidget />}

      {composerOpen && (
        <ComposerModal
          categories={categories}
          onClose={() => setComposerOpen(false)}
          onCreated={() => setComposerOpen(false)}
        />
      )}
    </div>
  );
}

function MobileNav({ unread }) {
  const { user } = useAuth();
  return (
    <nav className="mobile-nav">
      <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
        <IconFeed size={19} />Feed
      </NavLink>
      <NavLink to="/trending" className={({ isActive }) => (isActive ? "active" : "")}>
        <IconTrendingUp size={19} />Trending
      </NavLink>
      {user && (
        <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active" : "")}>
          <IconSparkles size={19} />Dashboard
        </NavLink>
      )}
      <NavLink to="/notifications" className={({ isActive }) => (isActive ? "active" : "")}>
        <IconBell size={19} />Alerts{unread > 0 ? ` (${unread})` : ""}
      </NavLink>
      <NavLink to={user ? `/profile/${user.id}` : "/login"} className={({ isActive }) => (isActive ? "active" : "")}>
        <IconUser size={19} />{user ? "Profile" : "Log in"}
      </NavLink>
    </nav>
  );
}