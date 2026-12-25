
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
import api from "../../app/api/axios";

interface RegisterResponse {
  success?: boolean;
  message?: string;
  error?: string;
  errors?: Record<string, string | string[]>;
  data?: {
    message?: string;
    user?: unknown;
    token?: string;
    access_token?: string;
  };
}

interface RegisterPayload {
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export default function RegisterForm() {
  const router = useRouter();

  // Form fields states

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Form validation 

  const [error, setError] = useState("");

  const inputClass =
    "w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-green-500 focus:ring-1 focus:ring-green-500";

  // TanStack registration mutation

  const registerMutation = useMutation<
    RegisterResponse,
    unknown,
    RegisterPayload
  >({
    mutationKey: ["auth", "register"],

    mutationFn: async (payload) => {
      const response = await api.post<RegisterResponse>(
        "/auth/register",
        payload
      );

      const result = response.data;

      if (result.success === false) {
        throw new Error(
          result.message ||
            result.error ||
            "Registration failed. Please try again."
        );
      }

      return result;
    },

    onSuccess: () => {
        alert("Registration Success Login To Continue")
      router.replace("/login?registered=1");
      router.refresh();
    },

    onError: (err) => {
        alert("Registration fail")
      console.error("Registration error:", err);
    },
  });

  const loading = registerMutation.isPending;

  // Handle registration
  const handleRegister = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setError("");
    registerMutation.reset();

    // Validate required fields
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    // Validate email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    // Validate password
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    // Confirm password
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Submit registration
    registerMutation.mutate({
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      password,
      password_confirmation: confirmPassword,
    });
  };

  // Extract backend error messages
  const getServerError = (): string => {
    const err = registerMutation.error;

    if (axios.isAxiosError<RegisterResponse>(err)) {
      const data = err.response?.data;

      if (data?.errors) {
        return Object.values(data.errors)
          .flat()
          .join(" ");
      }

      return (
        data?.message ||
        data?.error ||
        err.message ||
        "Registration failed. Please try again."
      );
    }

    if (err instanceof Error) {
      return err.message;
    }

    return "Something went wrong. Please try again.";
  };

  return (
    <form onSubmit={handleRegister} className="space-y-4">

      {/* FIRST NAME */}
      <div>
        <label
          htmlFor="firstName"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          First Name
        </label>

        <input
          id="firstName"
          name="first_name"
          type="text"
          placeholder="Enter your first name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          className={inputClass}
          autoComplete="given-name"
          required
        />
      </div>

      {/* LAST NAME */}
      <div>
        <label
          htmlFor="lastName"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Last Name
        </label>

        <input
          id="lastName"
          name="last_name"
          type="text"
          placeholder="Enter your last name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          className={inputClass}
          autoComplete="family-name"
          required
        />
      </div>

      {/* PHONE NUMBER */}
      <div>
        <label
          htmlFor="phone"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Phone Number
        </label>

        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="e.g. +2348012345678"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={inputClass}
          autoComplete="tel"
          required
        />
      </div>

      {/* EMAIL */}
      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Email Address
        </label>

        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
          autoComplete="email"
          required
        />
      </div>

      {/* PASSWORD */}
      <div>
        <label
          htmlFor="password"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Password
        </label>

        <input
          id="password"
          name="password"
          type="password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={inputClass}
          autoComplete="new-password"
          required
        />
      </div>

      {/* CONFIRM PASSWORD */}
      <div>
        <label
          htmlFor="confirmPassword"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Confirm Password
        </label>

        <input
          id="confirmPassword"
          name="password_confirmation"
          type="password"
          placeholder="Confirm your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className={inputClass}
          autoComplete="new-password"
          required
        />
      </div>

      {/* ERROR MESSAGE */}
      {(error || registerMutation.isError) && (
        <div
          role="alert"
          aria-live="polite"
          className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-600"
        >
          {error || getServerError()}
        </div>
      )}

      {/* REGISTER BUTTON */}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-md bg-green-600 py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Creating Account..." : "Register"}
      </button>

      {/* LOGIN LINK */}
      <p className="pt-2 text-center text-sm text-gray-500">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-green-600 hover:text-green-700"
        >
          Login
        </Link>
      </p>

    </form>
  );
}
