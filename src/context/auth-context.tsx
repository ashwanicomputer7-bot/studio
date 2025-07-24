"use client";

import type { User } from "@/lib/types";
import { auth } from "@/lib/firebase";
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  signOut,
  User as FirebaseUser,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { useRouter } from "next/navigation";
import { createContext, useContext, useState, ReactNode, useCallback, useEffect } from "react";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (name: string, password: string) => Promise<void>;
  logout: () => void;
  register: (name: string, email: string, password: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const handleUserAuth = useCallback((firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        const isAdmin = firebaseUser.email?.toLowerCase() === 'ashwani@shopwave.com';
        const displayName = firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User';
        
        const currentUser: User = {
          name: displayName,
          email: firebaseUser.email!,
          role: isAdmin ? 'admin' : 'user',
        };
        setUser(currentUser);
        if (isAdmin) {
            router.push('/admin');
        } else {
            router.push('/');
        }
      } else {
        setUser(null);
      }
      setLoading(false);
  },[router]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser) {
            const isAdmin = firebaseUser.email?.toLowerCase() === 'ashwani@shopwave.com';
            const displayName = firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User';

            const currentUser: User = {
            name: displayName,
            email: firebaseUser.email!,
            role: isAdmin ? 'admin' : 'user',
            };
            setUser(currentUser);
        } else {
            setUser(null);
        }
        setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = useCallback(async (name: string, password: string) => {
    const email = `${name.toLowerCase()}@shopwave.com`;
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    handleUserAuth(userCredential.user);
  }, [handleUserAuth]);

  const register = useCallback(async (name: string, email: string, password: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName: name });
    // After registration, manually create user object and navigate
    const isAdmin = userCredential.user.email?.toLowerCase() === 'ashwani@shopwave.com';
    const displayName = userCredential.user.displayName || userCredential.user.email?.split('@')[0] || 'User';
    const newUser: User = {
      name: displayName,
      email: userCredential.user.email!,
      role: isAdmin ? 'admin' : 'user',
    };
    setUser(newUser);
    if (isAdmin) {
        router.push('/admin');
    } else {
        router.push('/');
    }
    setLoading(false);
  }, [router]);


  const logout = useCallback(async () => {
    await signOut(auth);
    setUser(null);
    router.push('/login');
  }, [router]);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register }}>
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
