
"use client";

import { AuthProvider } from "@/context/auth-context";
import { CartProvider } from "@/context/cart-context";
import { HistoryProvider } from "@/context/history-context";
import { OrderProvider } from "@/context/order-context";
import { ProductProvider } from "@/context/product-context";
import { UserProvider } from "@/context/user-context";
import type { ReactNode } from "react";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <UserProvider>
        <AuthProvider>
            <ProductProvider>
                <OrderProvider>
                <CartProvider>
                    <HistoryProvider>{children}</HistoryProvider>
                </CartProvider>
                </OrderProvider>
            </ProductProvider>
        </AuthProvider>
    </UserProvider>
  );
}
