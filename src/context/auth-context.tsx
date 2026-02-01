import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import Router from "next/router";
import api from "@/lib/axios";

import type { User } from "@/types/user";

interface AuthContextValue {
  token: string | null;
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (payload: { name: string; email: string; password: string }) => Promise<void>;
  hydrate: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const hydrate = useCallback(async () => {
    try {
      const res = await api.get("/api/auth/profile");
      setUser(res.data.user ?? null);
      setToken(res.data.token ?? null);
    } catch (error) {
      setUser(null);
      setToken(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  const signIn = useCallback(async (email: string, password: string) => {
    const res = await api.post("/api/auth/login", { email, password });
    setToken(res.data.token);
    setUser(res.data.user);
    Router.push("/");
  }, []);

  const signUp = useCallback(async (payload: { name: string; email: string; password: string }) => {
    const res = await api.post("/api/auth/register", payload);
    setToken(res.data.token);
    setUser(res.data.user);
    Router.push("/");
  }, []);

  const signOut = useCallback(async () => {
    await api.post("/api/auth/logout");
    setToken(null);
    setUser(null);
    Router.push("/");
  }, []);

  const value = useMemo(
    () => ({ token, user, loading, signIn, signUp, signOut, hydrate }),
    [hydrate, loading, signIn, signOut, signUp, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
