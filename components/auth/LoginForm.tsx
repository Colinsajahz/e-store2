// "use client";

// import Link from "next/link";
// import {
//   useRouter,
//   useSearchParams,
// } from "next/navigation";
// import { useState } from "react";
// import axios from "axios";
// import { useMutation } from "@tanstack/react-query";
// import api from "../../app/api/axios";

// interface LoginResponse {
//   success?: boolean;
//   message?: string;
//   error?: string;
//   errors?: Record<string, string | string[]>;
//   data?: {
//     message?: string;
//     token?: string;
//     access_token?: string;
//     user?: unknown;
//   };
// }

// interface LoginPayload {
//   email: string;
//   password: string;
// }

// export default function LoginForm() {
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [successMessage, setSuccessMessage] = useState("");
//   const [showPassword, setShowPassword] = useState(false);

//   const registrationSuccessful =
//     searchParams.get("registered") === "1";

//   const inputClass =
//     "w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-green-500 focus:ring-1 focus:ring-green-500";

//     // TanStack loging mutation

//   const loginMutation = useMutation<
//     LoginResponse,
//     unknown,
//     LoginPayload
//   >({

//     mutationFn: async (payload) => {
//       const response = await api.post<LoginResponse>(
//         "/auth/login",
//         payload
//       );

//       const result = response.data;
//       return result;
//     },

// //success message

//     onSuccess: (user) => {
//       setError("");
//       alert(`Welcome back ${user?.user?.first_name}.`)
//       setSuccessMessage(
//         `Login Successful! `
//       );
//       const params = new URLSearchParams(
//         window.location.search
//       );

//       const requestedRedirect = params.get("redirect");
//       const destination =
//         requestedRedirect &&
//         requestedRedirect.startsWith("/") &&
//         !requestedRedirect.startsWith("//")
//           ? requestedRedirect
//           : "/account";

//       // Allow the success message to display before redirecting.
//       window.setTimeout(() => {
//         router.replace(destination);
//         router.refresh();
//       }, 5500);
//     },

//     onError: (err) => {
//       console.error("Login error:", err);
//       setSuccessMessage("");
//     },
//   });

//   const loading = loginMutation.isPending;

//   function handleSubmit(
//     event: React.FormEvent<HTMLFormElement>
//   ) {
//     event.preventDefault();

//     setError("");
//     setSuccessMessage("");
//     loginMutation.reset();

//     if (!email.trim() || !password) {
//       setError("Please enter your email and password.");
//       return;
//     }

//     loginMutation.mutate({
//       email: email.trim(),
//       password,
//     });
//   }

//   function getServerError(): string {
//     const err = loginMutation.error;

//     if (axios.isAxiosError<LoginResponse>(err)) {
//       const data = err.response?.data;

//       const validationError = data?.errors
//         ? Object.values(data.errors).flat().join(" ")
//         : "";

//       return (
//         validationError ||
//         data?.message ||
//         data?.error ||
//         err.message ||
//         "Login failed. Please check your email and password."
//       );
//     }

//     if (err instanceof Error) {
//       return err.message;
//     }

//     return "Something went wrong. Please try again.";
//   }

//   return (
//     <form onSubmit={handleSubmit} className="space-y-6">

//       {/* Registration Success Message */}

//       {registrationSuccessful && (
//         <div
//           role="status"
//           aria-live="polite"
//           className="rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
//         >
//           <p className="font-semibold">
//             Registration Successful!
//           </p>

//           <p className="mt-1">
//             Your account has been created successfully.
//             Please log in to continue.
//           </p>
//         </div>
//       )}

//       {/* Login Success Message */}
//       {successMessage && (
//         <div
//           role="status"
//           aria-live="polite"
//           className="rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
//         >
//           <p className="font-semibold">
//             {successMessage}
//           </p>

//           <p className="mt-1">
//             Redirecting you to your account...
//           </p>
//         </div>
//       )}

//       {/* Email Address */}
//       <div>
//         <label
//           htmlFor="email"
//           className="mb-3 block text-sm font-medium text-gray-800"
//         >
//           Email Address
//         </label>

//         <input
//           id="email"
//           name="email"
//           type="email"
//           value={email}
//           onChange={(event) => setEmail(event.target.value)}
//           placeholder="Example@gmail.com"
//           autoComplete="email"
//           required
//           className={inputClass}
//         />
//       </div>

//       {/* Password */}

//       <div>
//         <label
//           htmlFor="password"
//           className="mb-3 block text-sm font-medium text-gray-800"
//         >
//           Password
//         </label>

//         <div className="relative">
//           <input
//             id="password"
//             name="password"
//             type={showPassword ? "text" : "password"}
//             value={password}
//             onChange={(event) =>
//               setPassword(event.target.value)
//             }
//             placeholder="Enter your password"
//             autoComplete="current-password"
//             required
//             className={inputClass}
//           />

//           <button
//             type="button"
//             onClick={() =>
//               setShowPassword((previous) => !previous)
//             }
//             className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-500 hover:text-green-600"
//           >
//             {showPassword ? "HIDE" : "SHOW"}
//           </button>
//         </div>

//         <div className="mt-2 text-right">
//           <Link
//             href="/forgot-password"
//             className="text-sm text-gray-400 underline transition hover:text-green-600"
//           >
//             Forget Password ?
//           </Link>
//         </div>
//       </div>

//       {/* Error Message */}
//       {(error || loginMutation.isError) && (
//         <p
//           role="alert"
//           aria-live="polite"
//           className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600"
//         >
//           {error || getServerError()}
//         </p>
//       )}

//       {/* Login Button */}
//       <button
//         type="submit"
//         disabled={loading || !!successMessage}
//         className="w-full rounded-md bg-green-600 py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
//       >
//         {loading
//           ? "PLEASE WAIT..."
//           : successMessage
//             ? "LOGIN SUCCESSFUL"
//             : "LOGIN"}
//       </button>

//       {/* Registration Link */}
//       <p className="text-sm text-gray-400">
//         NEW USER ?{" "}
//         <Link
//           href="/register"
//           className="font-medium text-green-600 hover:text-green-700"
//         >
//           SIGN UP
//         </Link>
//       </p>

//     </form>
//   );
// }

"use client";

import Link from "next/link";
import { useRouter, useSearchParams, } from "next/navigation";
import { useState } from "react";

import { useLogin } from "@/hooks/useAuth";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const redirect = searchParams.get("redirect");

  const safeRedirect =
  redirect?.startsWith("/") &&
  !redirect.startsWith("//")
    ? redirect
    : "/account";

  const loginMutation = useLogin();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    loginMutation.mutate(
      {
        email,
        password,
      },
      {
        onSuccess: () => {
          router.replace(safeRedirect);

          router.refresh();
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium">Email Address</label>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-green-500 focus:ring-1 focus:ring-green-500"
          required
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">Password</label>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className="w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-green-500 focus:ring-1 focus:ring-green-500"
          required
        />
      </div>

      {loginMutation.isError && (
        <p className="text-sm text-red-500">{loginMutation.error.message}</p>
      )}

      <button
        type="submit"
        disabled={loginMutation.isPending}
        className="w-full rounded-md bg-green-600 px-4 py-3 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loginMutation.isPending ? "Logging in..." : "Login"}
      </button>

      <p className="text-center text-sm text-gray-500">
        Don't have an account?{" "}
        <Link href="/register" className="font-semibold text-green-600">
          Register
        </Link>
      </p>
    </form>
  );
}
