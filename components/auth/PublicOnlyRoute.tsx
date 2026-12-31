"use client";

import {
  useEffect,
  type ReactNode,
} from "react";

import { useRouter } from "next/navigation";

import { useAuthContext } from "@/contexts/AuthContext";

interface PublicOnlyRouteProps {
  children: ReactNode;
}

export default function PublicOnlyRoute({
  children,
}: PublicOnlyRouteProps) {
  const router = useRouter();

  const {
    isAuthenticated,
    isAuthReady,
  } = useAuthContext();

  useEffect(() => {
    if (isAuthReady && isAuthenticated) {
      router.replace("/account");
    }
  }, [
    isAuthenticated,
    isAuthReady,
    router,
  ]);

  if (!isAuthReady || isAuthenticated) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-green-600" />
      </div>
    );
  }

  return <>{children}</>;
}