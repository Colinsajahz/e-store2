
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import RegisterForm from "../../components/auth/RegisterForm";
import PublicOnlyRoute from "@/components/auth/PublicOnlyRoute";

type AuthPageShellProps = {
  title: string;
  subtitle: string;
  breadcrumb: string;
  children: ReactNode;
};

export default function AuthPageShell({
  title,
  subtitle,
  breadcrumb,
  children,
}: AuthPageShellProps) {
  return (
    <PublicOnlyRoute>

    <div className="w-full bg-white">
      {/* Breadcrumb */}
      <div className="border-b border-gray-100">
        <div className="mx-auto flex max-w-[1440px] items-center gap-3 px-5 py-8 text-sm">
          <Link
            href="/"
            className="text-gray-400 transition hover:text-green-600"
          >
            Home
          </Link>

          <span className="text-gray-300">/</span>

          <span className="text-gray-400">Pages</span>

          <span className="text-gray-300">/</span>

          <span className="font-semibold capitalize text-gray-900">
            {breadcrumb}
          </span>
        </div>
      </div>

      {/* Authentication layout */}
      <section className="mx-auto grid min-h-[570px] max-w-[1150px] grid-cols-1 items-center gap-10 px-5 py-12 md:grid-cols-2 md:gap-16 lg:gap-24">

        {/* Left illustration */}
        <div className="flex items-center justify-center hidden lg:block">
          <div className="relative w-full max-w-[450px]">
            <Image
              src="/images/auth/auth-illustration.png"
              alt="Secure online shopping"
              width={440}
              height={365}
              priority
              className="h-auto w-full object-contain"
            />
          </div>
        </div>

        {/* Right authentication form */}
        {/* <div className="mx-auto w-full max-w-[510px]">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-green-600">
              {title}
            </h1>

            <p className="mt-3 text-xs tracking-[0.2em] text-gray-400">
              {subtitle}
            </p>
          </div>

          {children}
        </div> */}
        <div>
            <h1 className="text-4xl font-bold text-green-600">
            Register
          </h1>

          <p className="mt-2 text-gray-400 my-8">
            TO JOIN US
          </p>
        <RegisterForm />
        </div>

      </section>
    </div>
    </PublicOnlyRoute>
  );
}
