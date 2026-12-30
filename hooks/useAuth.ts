"use client";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  loginUser,
  registerUser,
} from "@/services/auth.service";

import {
  setAuthToken,
  removeAuthToken,
} from "@/app/api/axios";

import type {
  LoginPayload,
  RegisterPayload,
  AuthResponse,
} from "@/types/auth.types";

import { ApiError } from "@/lib/api-error";

const extractToken = (
  response: AuthResponse
): string | null => {
  return (
    response.token ||
    response.access_token ||
    response.data?.token ||
    response.data?.access_token ||
    null
  );
};

// LOGIN
export const useLogin = () => {
  return useMutation<AuthResponse, ApiError, LoginPayload>({
    mutationFn: async (payload) => {
      const response = await loginUser(payload);

      const token = extractToken(response);

      if (!token) {
        throw new ApiError(
          "The API did not return an authentication token.",
          500
        );
      }

      return response;
    },

    onSuccess: (response) => {
      const token = extractToken(response);

      if (token) {
        setAuthToken(token);
      }
    },
  });
};

// REGISTER
export const useRegister = () => {
  return useMutation<AuthResponse, ApiError, RegisterPayload>({
    mutationFn: registerUser,
  });
};

// LOGOUT
export const useLogout = () => {
  const queryClient = useQueryClient();

  return () => {
    removeAuthToken();

    queryClient.clear();

    window.dispatchEvent(
      new Event("auth:logout")
    );
  };
};