import axios from "axios";

export interface ApiErrorResponse {
  success?: boolean;
  message?: string;
  error?: string;
  errors?: Record<string, string | string[]>;
};

export class ApiError extends Error {
  status: number;
  errors?: Record<string, string | string[]>;

  constructor(
    message: string,
    status: number,
    errors?: Record<string, string | string[]>
  ) {
    super(message);

    this.name = "ApiError";
    this.status = status;
    this.errors = errors;

    Object.setPrototypeOf(this, ApiError.prototype);
  }
};

export const normalizeApiError = (
  error: unknown
): ApiError => {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const response = error.response;

    if (response) {
      const data = response.data;

      const message =
        data?.message ||
        data?.error ||
        "Something went wrong.";

      return new ApiError(
        message,
        response.status,
        data?.errors
      );
    }

    if (error.code === "ECONNABORTED") {
      return new ApiError(
        "Request timed out. Please try again.",
        408
      );
    }

    return new ApiError(
      error.message || "Network error. Check your connection.",
      0
    );
  }

  if (error instanceof Error) {
    return new ApiError(error.message, 0);
  }

  return new ApiError("An unexpected error occurred.", 0);
};




// export interface ApiResponse {
//   success?: boolean;
//   message?: string;
//   error?: string;
//   errors?: Record<string, string | string[]>;
//   data?: {
//     message?: string;
//     user?: unknown;
//     token?: string;
//     access_token?: string;
//   };
// }

// export class ApiError extends Error {
//   status: number;
//   fieldErrors?: Record<string, string>;

//   constructor(
//     message: string,
//     status: number,
//     fieldErrors?: Record<string, string>
//   ) {
//     super(message);
//     this.name = "ApiError";
//     this.status = status;
//     this.fieldErrors = fieldErrors;
//   }
// }

// export async function apiRequest<T>(
//   url: string,
//   options: RequestInit
// ): Promise<T> {
//   let response: Response;

//   try {
//     response = await fetch(url, options);
//   } catch {
//     throw new ApiError(
//       "Unable to connect to the server. Check your internet connection.",
//       0
//     );
//   }

//   const text = await response.text();

//   let result: ApiResponse = {};

//   try {
//     result = text ? JSON.parse(text) : {};
//   } catch {
//     throw new ApiError(
//       `The server returned an invalid response (${response.status}).`,
//       response.status
//     );
//   }

//   const fieldErrors: Record<string, string> = {};

//   if (result.errors) {
//     Object.entries(result.errors).forEach(([field, messages]) => {
//       fieldErrors[field] = Array.isArray(messages)
//         ? messages.join(" ")
//         : messages;
//     });
//   }

//   if (!response.ok || result.success === false) {
//     throw new ApiError(
//       Object.values(fieldErrors).join(" ") ||
//         result.message ||
//         result.error ||
//         result.data?.message ||
//         `Request failed (${response.status}).`,
//       response.status,
//       fieldErrors
//     );
//   }

//   return result as T;
// }






