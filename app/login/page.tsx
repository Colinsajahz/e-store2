
import Image from "next/image";
import LoginForm from "../../components/auth/LoginForm";
import PublicOnlyRoute from "@/components/auth/PublicOnlyRoute";

export default function LoginPage() {
  return (
        <PublicOnlyRoute>
    <main className="min-h-screen bg-white px-4 py-12 grid grid-cols-2">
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
      <div className="mx-auto w-full max-w-md">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-green-600">
            Welcome Back
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Sign in to your account to continue shopping.
          </p>
        </div>
        <LoginForm />


      </div>
    </main>
        </PublicOnlyRoute>
  );
}
