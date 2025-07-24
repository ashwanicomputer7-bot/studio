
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
import { useUsers } from "./user-context";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (name: string, password: string, isAdminLogin: boolean) => Promise<void>;
  logout: () => void;
  register: (name: string, email: string, password: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { addUser } = useUsers();

  const handleUserAuth = useCallback((firebaseUser: FirebaseUser | null, justRegistered = false) => {
      if (firebaseUser) {
        const isAdmin = firebaseUser.email?.toLowerCase() === 'ashwani@shopwave.com';
        const displayName = firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User';
        
        const currentUser: User = {
          name: displayName,
          email: firebaseUser.email!,
          role: isAdmin ? 'admin' : 'user',
        };

        if (justRegistered) {
          addUser(currentUser);
        }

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
  },[router, addUser]);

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

  const login = useCallback(async (name: string, password: string, isAdminLogin: boolean) => {
    const email = `${name.toLowerCase()}@shopwave.com`;
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      handleUserAuth(userCredential.user, false);
    } catch (error: any) {
      if (isAdminLogin && name === 'ashwani' && error.code === 'auth/user-not-found') {
        // If admin login fails and admin user doesn't exist, create it.
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: name });
        handleUserAuth(userCredential.user, true);
      } else if (error.code === 'auth/user-not-found' && !isAdminLogin) {
         throw new Error("User does not exist. Please register first.");
      } else {
        throw error;
      }
    }
  }, [handleUserAuth]);

  const register = useCallback(async (name: string, email: string, password: string) => {
    const registrationEmail = email || `${name.toLowerCase()}@shopwave.com`;
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, registrationEmail, password);
        await updateProfile(userCredential.user, { displayName: name });
        handleUserAuth(userCredential.user, true);
    } catch (error: any) {
        if (error.code === 'auth/email-already-in-use') {
            throw new Error("An account with this email already exists. Please login.");
        }
        throw error;
    }
  }, [handleUserAuth]);


  const logout = useCallback(async () => {
    const isAdmin = user?.role === 'admin';
    await signOut(auth);
    setUser(null);
    if(isAdmin) {
      router.push('/admin/login');
    } else {
      router.push('/login');
    }
  }, [router, user]);

  const authContextValue = {
    user,
    loading,
    login,
    logout,
    register
  };
  
  return (
    <AuthContext.Provider value={authContextValue}>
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
