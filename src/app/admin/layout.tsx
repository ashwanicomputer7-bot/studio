"use client";

import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        // Not logged in, redirect
        router.push("/login");
      } else if (user.role !== "admin") {
        // Logged in but not an admin, redirect
        router.push("/");
      }
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== "admin") {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div>
      <div className="container mx-auto px-4 py-4">
        <nav className="flex gap-4 border-b pb-4">
          <Button asChild variant="ghost">
            <Link href="/admin">Dashboard</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/admin/orders">Orders</Link>
          </Button>
        </nav>
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}
