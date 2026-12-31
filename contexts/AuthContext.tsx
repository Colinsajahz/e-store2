"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  getAuthToken,
  removeAuthToken,
} from "@/app/api/axios";

interface AuthContextType {
  isAuthenticated: boolean;
  isAuthReady: boolean;
}

const AuthContext = createContext<
  AuthContextType | undefined
>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({
  children,
}: AuthProviderProps) {
  const [isAuthenticated, setIsAuthenticated] =
    useState(false);

  const [isAuthReady, setIsAuthReady] =
    useState(false);

  useEffect(() => {
    // Check stored authentication token.
    const token = getAuthToken();

    setIsAuthenticated(Boolean(token));
    setIsAuthReady(true);

    // Login event.
    const handleLogin = () => {
      setIsAuthenticated(Boolean(getAuthToken()));
    };

    // Logout event.
    const handleLogout = () => {
      removeAuthToken();
      setIsAuthenticated(false);
    };

    // Unauthorized event.
    const handleUnauthorized = () => {
      removeAuthToken();
      setIsAuthenticated(false);
    };

    window.addEventListener("auth:login", handleLogin);

    window.addEventListener("auth:logout", handleLogout);

    window.addEventListener(
      "auth:unauthorized",
      handleUnauthorized
    );

    return () => {
      window.removeEventListener(
        "auth:login",
        handleLogin
      );

      window.removeEventListener(
        "auth:logout",
        handleLogout
      );

      window.removeEventListener(
        "auth:unauthorized",
        handleUnauthorized
      );
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isAuthReady,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuthContext must be used inside AuthProvider"
    );
  }

  return context;
}