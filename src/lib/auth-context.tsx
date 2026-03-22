"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";

interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: string;
}

interface AuthContextValue {
  user: User | null;
  status: "loading" | "authenticated" | "unauthenticated";
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (name: string, email: string, password: string) => Promise<boolean>;
  signOut: () => void;
  updateProfile: (data: { name?: string; email?: string }) => Promise<void>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = "saaskit_user";

const DEMO_USER: User = {
  id: "demo_01",
  name: "Demo User",
  email: "demo@saaskit.dev",
  role: "admin",
};

function getStoredUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

function storeUser(user: User | null) {
  if (typeof window === "undefined") return;
  if (user) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<"loading" | "authenticated" | "unauthenticated">("loading");

  useEffect(() => {
    const stored = getStoredUser();
    if (stored) {
      setUser(stored);
      setStatus("authenticated");
    } else {
      setStatus("unauthenticated");
    }
  }, []);

  const signIn = useCallback(async (email: string, _password: string): Promise<boolean> => {
    // Demo mode: any email/password works, or use demo@saaskit.dev
    const loggedUser: User = {
      id: `user_${Date.now()}`,
      name: email.split("@")[0],
      email,
      role: "user",
    };
    setUser(loggedUser);
    storeUser(loggedUser);
    setStatus("authenticated");
    return true;
  }, []);

  const signUp = useCallback(async (name: string, email: string, _password: string): Promise<boolean> => {
    const newUser: User = {
      id: `user_${Date.now()}`,
      name,
      email,
      role: "user",
    };
    setUser(newUser);
    storeUser(newUser);
    setStatus("authenticated");
    return true;
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    storeUser(null);
    setStatus("unauthenticated");
  }, []);

  const updateProfile = useCallback(async (data: { name?: string; email?: string }) => {
    if (!user) return;
    const updated: User = { ...user, ...data };
    setUser(updated);
    storeUser(updated);
  }, [user]);

  const changePassword = useCallback(async (_currentPassword: string, _newPassword: string): Promise<boolean> => {
    // Demo mode: always succeeds
    return true;
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, status, signIn, signUp, signOut, updateProfile, changePassword }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export { DEMO_USER };
