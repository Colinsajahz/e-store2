// import api from "@/app/api/axios";

// import type {
//   LoginPayload,
//   RegisterPayload,
//   AuthResponse,
// } from "@/types/auth.types";

// // LOGIN USER
// export const loginUser = async (
//   payload: LoginPayload
// ): Promise<AuthResponse> => {
//   const response = await api.post<AuthResponse>(
//     "/auth/login",
//     payload
//   );

//   return response.data;
// };

// // REGISTER USER
// export const registerUser = async (
//   payload: RegisterPayload
// ): Promise<AuthResponse> => {
//   const response = await api.post<AuthResponse>(
//     "/auth/register",
//     payload
//   );

//   return response.data;
// };


import api from "@/app/api/axios";
import { normalizeApiError } from "@/lib/api-error";

import type {
  LoginPayload,
  RegisterPayload,
  AuthResponse,
} from "@/types/auth.types";

export const loginUser = async (
  payload: LoginPayload
): Promise<AuthResponse> => {
  try {
    const response = await api.post<AuthResponse>(
      "/auth/login",
      payload
    );

    return response.data;
  } catch (error: unknown) {
    throw normalizeApiError(error);
  }
};

export const registerUser = async (
  payload: RegisterPayload
): Promise<AuthResponse> => {
  try {
    const response = await api.post<AuthResponse>(
      "/auth/register",
      payload
    );

    return response.data;
  } catch (error: unknown) {
    throw normalizeApiError(error);
  }
};