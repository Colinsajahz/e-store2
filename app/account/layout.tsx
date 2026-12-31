import type { ReactNode } from "react";

import ProtectedRoute from "@/components/auth/ProtectedRoute";

interface AccountLayoutProps {
  children: ReactNode;
}

export default function AccountLayout({
  children,
}: AccountLayoutProps) {
  return (
    <ProtectedRoute>
      {children}
    </ProtectedRoute>
  );
}