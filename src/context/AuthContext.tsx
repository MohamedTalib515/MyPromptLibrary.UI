import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authApi, setAuthToken } from "../services/api";
import type { AuthContextValue, AuthResponse, ChildrenProps, Session } from "../types";

const STORAGE_KEY = "myPromptLibrary.auth";

const AuthContext = createContext<AuthContextValue | null>(null);

function getStoredSession(): Session | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Session) : null;

    if (parsed?.token) {
      setAuthToken(parsed.token);
    }

    return parsed;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: ChildrenProps) {
  const [session, setSession] = useState<Session | null>(getStoredSession);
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

  const login: AuthContextValue["login"] = async (credentials) => {
    setAuthLoading(true);
    try {
      const data = await authApi.login(credentials);
      const nextSession: Session = {
        token: data.token ?? "",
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

  const register: AuthContextValue["register"] = async (payload) => {
    setAuthLoading(true);
    try {
      const data = await authApi.register(payload);
      if (data?.token) {
        const nextSession: Session = {
          token: data.token,
          user: data.user ?? {
            email: payload.email,
            name: data.name ?? payload.name ?? payload.email,
          },
        };
        setSession(nextSession);
        return nextSession;
      }

      return data as AuthResponse;
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = () => {
    setSession(null);
  };

  const value = useMemo<AuthContextValue>(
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
