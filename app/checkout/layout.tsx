import type { ReactNode } from "react";

import ProtectedRoute from "@/components/auth/ProtectedRoute";

interface CheckoutLayoutProps {
  children: ReactNode;
}

export default function CheckoutLayout({
  children,
}: CheckoutLayoutProps) {
  return (
    <ProtectedRoute>
      {children}
    </ProtectedRoute>
  );
}