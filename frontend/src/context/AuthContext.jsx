import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { loginUser, registerUser, fetchMyProfile, setUnauthorizedHandler } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  const loadProfile = useCallback(async () => {
    try {
      const profile = await fetchMyProfile();
      setUser(profile);
      return profile;
    } catch {
      localStorage.removeItem("cc_token");
      setUser(null);
      return null;
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("cc_token");
    if (!token) {
      setInitializing(false);
      return;
    }
    loadProfile().finally(() => setInitializing(false));
  }, [loadProfile]);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      localStorage.removeItem("cc_token");
      setUser(null);
    });
  }, []);

  async function login({ email, password }) {
    const { access_token } = await loginUser({ email, password });
    localStorage.setItem("cc_token", access_token);
    const profile = await loadProfile();
    return profile;
  }

  async function register({ username, email, password }) {
    await registerUser({ username, email, password });
    return login({ email, password });
  }

  function logout() {
    localStorage.removeItem("cc_token");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, setUser, initializing, login, register, logout, refresh: loadProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
