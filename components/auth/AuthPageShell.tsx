import Image from "next/image";
import type { ReactNode } from "react";

interface AuthPageShellProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export default function AuthPageShell({
  title,
  subtitle,
  children,
}: AuthPageShellProps) {
  return (
    <div className="mx-auto grid min-h-[570px] max-w-[1150px] grid-cols-1 items-center gap-10 px-5 py-12 md:grid-cols-2 md:gap-16 lg:gap-24">

      {/* Left: Authentication Illustration */}
      <div className="flex items-center justify-center">
        <Image
          src="/images/auth/auth-illustration.png"
          alt="Secure online shopping"
          width={450}
          height={450}
          priority
          className="h-auto w-full max-w-[450px] object-contain"
        />
      </div>

      {/* Right: Authentication Content */}
      <div className="mx-auto w-full max-w-[510px]">
        <h1 className="text-3xl font-bold text-green-600">
          {title}
        </h1>

        <p className="mb-8 mt-3 text-xs tracking-[0.2em] text-gray-400">
          {subtitle}
        </p>

        {children}
      </div>
    </div>
  );
}