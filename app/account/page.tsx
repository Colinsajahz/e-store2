import LogoutButton from "@/components/auth/LogoutButton";
import Link from "next/link";


export default function AccountPage() {
  return (
    <main className="mx-auto min-h-[500px] max-w-[1200px] px-5 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-green-600">
        SWOO Tech Mart
      </p>

      <h1 className="mt-3 text-3xl font-bold text-gray-900">
        My Account
      </h1>

      <p className="mt-3 text-gray-500">
        You are signed in. Your customer dashboard will be built here next.
      </p>

      <Link
        href="/"
        className="mt-8 inline-flex rounded-lg bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-green-700"
      >
        Continue Shopping
      </Link>



      <LogoutButton/>
    </main>
  );
}