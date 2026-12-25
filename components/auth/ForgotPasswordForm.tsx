
"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface PasswordFieldProps {
  id: string;
  label: string;
  autoComplete?: string;
  onValueChange: (value: string) => void;
}

export default function PasswordField({
  id,
  label,
  autoComplete = "current-password",
  onValueChange,
}: PasswordFieldProps) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleChange(value: string) {
    setPassword(value);
    onValueChange(value);
  }

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-3 block text-sm font-medium text-gray-800"
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          name={id}
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(event) => handleChange(event.target.value)}
          placeholder="Enter your password"
          autoComplete={autoComplete}
          required
          className="h-[46px] w-full rounded-lg border border-gray-300 px-3 pr-12 text-sm outline-none transition placeholder:text-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-100"
        />

        <button
          type="button"
          onClick={() => setShowPassword((previous) => !previous)}
          aria-label={showPassword ? "Hide password" : "Show password"}
          aria-pressed={showPassword}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-green-600"
        >
          {showPassword ? (
            <EyeOff size={19} />
          ) : (
            <Eye size={19} />
          )}
        </button>
      </div>
    </div>
  );
}
