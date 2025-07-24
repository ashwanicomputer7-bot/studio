
"use client";

import type { User } from "@/lib/types";
import { createContext, useContext, useState, ReactNode, useCallback } from "react";

// Initial admin user for demonstration
const initialUsers: User[] = [
    { name: 'ashwani', email: 'ashwani@shopwave.com', role: 'admin' }
];

interface UserContextType {
  users: User[];
  addUser: (user: User) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(initialUsers);

  const addUser = useCallback((user: User) => {
    setUsers(prev => {
        // Prevent adding duplicate users
        if (prev.find(u => u.email === user.email)) {
            return prev;
        }
        return [...prev, user];
    });
  }, []);

  return (
    <UserContext.Provider value={{ users, addUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUsers() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUsers must be used within a UserProvider');
  }
  return context;
}
