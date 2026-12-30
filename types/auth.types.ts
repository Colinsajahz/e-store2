export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface AuthUser {
  id: string | number;
  first_name?: string;
  last_name?: string;
  name?: string;
  email: string;
  phone?: string;
}

export interface AuthResponse {
  success?: boolean;
  message?: string;
  error?: string;

  token?: string;
  access_token?: string;

  data?: {
    message?: string;
    token?: string;
    access_token?: string;
    user?: AuthUser;
  };
}