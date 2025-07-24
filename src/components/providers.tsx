"use client";

import { AuthProvider } from "@/context/auth-context";
import { CartProvider } from "@/context/cart-context";
import { HistoryProvider } from "@/context/history-context";
import { ProductProvider } from "@/context/product-context";
import type { ReactNode } from "react";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <ProductProvider>
        <CartProvider>
          <HistoryProvider>{children}</HistoryProvider>
        </CartProvider>
      </ProductProvider>
    </AuthProvider>
  );
}
