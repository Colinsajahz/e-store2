"use client";

import { useEffect, type ReactNode } from "react";

import {
  usePathname,
  useRouter,
} from "next/navigation";

import { useAuthContext } from "@/contexts/AuthContext";

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({
  children,
}: ProtectedRouteProps) {
  const router = useRouter();

  const pathname = usePathname();

  const {
    isAuthenticated,
    isAuthReady,
  } = useAuthContext();

  useEffect(() => {
    if (isAuthReady && !isAuthenticated) {
      const redirectUrl = encodeURIComponent(pathname);

      router.replace(
        `/login?redirect=${redirectUrl}`
      );
    }
  }, [
    isAuthenticated,
    isAuthReady,
    pathname,
    router,
  ]);

  if (!isAuthReady || !isAuthenticated) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-green-600" />

          <p className="mt-4 text-sm text-gray-500">
            Checking your authentication...
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}