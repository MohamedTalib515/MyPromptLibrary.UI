import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authApi, setAuthToken } from "../services/api";

const STORAGE_KEY = "myPromptLibrary.auth";

const AuthContext = createContext(null);

function getStoredSession() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;

    if (parsed?.token) {
      setAuthToken(parsed.token);
    }

    return parsed;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(getStoredSession);
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    if (session?.token) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      setAuthToken(session.token);
      return;
    }

    window.localStorage.removeItem(STORAGE_KEY);
    setAuthToken(null);
  }, [session]);

  const login = async (credentials) => {
    setAuthLoading(true);
    try {
      const data = await authApi.login(credentials);
      const nextSession = {
        token: data.token,
        user: data.user ?? {
          email: credentials.email,
          name: data.name ?? credentials.email,
        },
      };
      setSession(nextSession);
      return nextSession;
    } finally {
      setAuthLoading(false);
    }
  };

  const register = async (payload) => {
    setAuthLoading(true);
    try {
      const data = await authApi.register(payload);
      if (data?.token) {
        const nextSession = {
          token: data.token,
          user: data.user ?? {
            email: payload.email,
            name: data.name ?? payload.name ?? payload.email,
          },
        };
        setSession(nextSession);
        return nextSession;
      }

      return data;
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = () => {
    setSession(null);
  };

  const value = useMemo(
    () => ({
      authLoading,
      isAuthenticated: Boolean(session?.token),
      session,
      user: session?.user ?? null,
      login,
      register,
      logout,
    }),
    [authLoading, session],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
