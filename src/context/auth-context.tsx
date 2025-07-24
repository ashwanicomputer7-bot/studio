"use client";

import type { User } from "@/lib/types";
import { useRouter } from "next/navigation";
import { createContext, useContext, useState, ReactNode, useCallback } from "react";

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  const login = useCallback((email: string) => {
    // Simulate authentication
    const isAdmin = email.toLowerCase() === 'admin@shopwave.com';
    const loggedInUser: User = {
      name: isAdmin ? 'Admin' : email.split('@')[0],
      email,
      role: isAdmin ? 'admin' : 'user',
    };
    setUser(loggedInUser);
    if (isAdmin) {
      router.push('/admin');
    } else {
      router.push('/');
    }
  }, [router]);

  const logout = useCallback(() => {
    setUser(null);
    router.push('/login');
  }, [router]);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
