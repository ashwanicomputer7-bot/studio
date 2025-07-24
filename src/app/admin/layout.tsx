"use client";

import { AuthProvider, useAuth } from "@/context/auth-context";
import { OrderProvider } from "@/context/order-context";
import { ProductProvider } from "@/context/product-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

function AdminAppLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
      router.replace("/admin/login");
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== "admin") {
    return (
      <div className="flex h-screen items-center justify-center bg-muted">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
         <h1 className="font-headline text-2xl font-bold">Admin Panel</h1>
          <nav className="flex items-center gap-2 ml-auto">
            <Button asChild variant="outline">
                <Link href="/admin">Products</Link>
            </Button>
            <Button asChild variant="outline">
                <Link href="/admin/orders">Orders</Link>
            </Button>
        </nav>
      </header>
      <main className="p-4 sm:px-6 sm:py-0">{children}</main>
    </div>
  );
}


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
    return (
        <AuthProvider>
            <ProductProvider>
                <OrderProvider>
                    <AdminAppLayout>{children}</AdminAppLayout>
                </OrderProvider>
            </ProductProvider>
        </AuthProvider>
    )
}
