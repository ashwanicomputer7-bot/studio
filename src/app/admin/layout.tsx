
"use client";

import { AuthProvider, useAuth } from "@/context/auth-context";
import { OrderProvider } from "@/context/order-context";
import { ProductProvider } from "@/context/product-context";
import { UserProvider } from "@/context/user-context";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Loader2, Package, ShoppingCart, Users } from "lucide-react";

function AdminAppLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-muted">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    // This should be handled by the AuthProvider redirect, but as a fallback
    return (
        <div className="flex h-screen items-center justify-center bg-muted">
            <div className="text-center">
                <p className="text-lg mb-4">Access Denied. You must be an admin to view this page.</p>
                <Button asChild>
                    <Link href="/admin/login">Go to Admin Login</Link>
                </Button>
            </div>
        </div>
    )
  }

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/admin" className="flex items-center gap-2 font-semibold">
              <Package className="h-6 w-6" />
              <span className="">ShopWave Admin</span>
            </Link>
          </div>
          <div className="flex-1">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              <Link
                href="/admin"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <Package className="h-4 w-4" />
                Products
              </Link>
              <Link
                href="/admin/orders"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <ShoppingCart className="h-4 w-4" />
                Orders
              </Link>
              <Link
                href="/admin/users"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <Users className="h-4 w-4" />
                Users
              </Link>
            </nav>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
            {/* Can add mobile nav toggle here later */}
            <div className="w-full flex-1">
                {/* Can add a search bar here later */}
            </div>
            <p className="text-sm text-muted-foreground">Welcome, {user.name}</p>
        </header>
        <main className="flex-1 p-4 sm:px-6">{children}</main>
      </div>
    </div>
  );
}


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
    return (
        <UserProvider>
            <AuthProvider>
                <ProductProvider>
                    <OrderProvider>
                        <AdminAppLayout>{children}</AdminAppLayout>
                    </OrderProvider>
                </ProductProvider>
            </AuthProvider>
        </UserProvider>
    )
}
