"use client";

import { createContext, useContext, useState, ReactNode, useCallback } from "react";

interface HistoryContextType {
  browsingHistory: string[];
  addToHistory: (productId: string) => void;
}

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

export function HistoryProvider({ children }: { children: ReactNode }) {
  const [browsingHistory, setBrowsingHistory] = useState<string[]>([]);
  
  const addToHistory = useCallback((productId: string) => {
    setBrowsingHistory(prevHistory => {
      const newHistory = [productId, ...prevHistory.filter(id => id !== productId)];
      // Keep history to a reasonable size
      return newHistory.slice(0, 10);
    });
  }, []);

  return (
    <HistoryContext.Provider value={{ browsingHistory, addToHistory }}>
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  const context = useContext(HistoryContext);
  if (context === undefined) {
    throw new Error('useHistory must be used within a HistoryProvider');
  }
  return context;
}
