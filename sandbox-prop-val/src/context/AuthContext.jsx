import { createContext, useContext, useState, useCallback, useMemo } from "react";
import * as api from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthed, setIsAuthed] = useState(api.isAuthenticated());
  const [admin, setAdmin] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const signIn = useCallback(async (email, password) => {
    setLoading(true);
    setError("");
    try {
      const data = await api.login(email, password);
      setAdmin(data?.admin || { email });
      setIsAuthed(true);
      return true;
    } catch (err) {
      setError(err.message || "Sign in failed. Check your credentials and try again.");
      setIsAuthed(false);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const signOut = useCallback(() => {
    api.logout();
    setIsAuthed(false);
    setAdmin(null);
  }, []);

  const value = useMemo(
    () => ({ isAuthed, admin, error, loading, signIn, signOut }),
    [isAuthed, admin, error, loading, signIn, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
