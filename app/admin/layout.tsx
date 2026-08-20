"use client";

import { useConvexAuth, useQuery } from "convex/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { api } from "@/convex/_generated/api";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const user = useQuery(api.patients.getUser);
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.push("/");
      return;
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    if (user === undefined) return;
    if (user === null || user.role !== "admin") {
      router.push("/");
    }
  }, [user, router]);

  if (isLoading || user === undefined)
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );

  return <>{children}</>;
}
