"use client";

import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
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
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== "admin") {
        router.replace(user ? "/" : "/admin/login");
      } else {
        setIsChecking(false);
      }
    }
  }, [user, loading, router]);

  if (isChecking || loading) {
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
