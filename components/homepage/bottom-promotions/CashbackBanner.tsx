import Link from "next/link";
import { ArrowRight, Wallet } from "lucide-react";

export default function CashbackBanner() {
  return (
    <section className="relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-green-700 via-green-600 to-emerald-500 p-6 text-white sm:p-8">
      <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full border-[25px] border-white/10" />

      <div className="relative z-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
          <Wallet size={27} />
        </div>

        <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-green-100">
          Shop more, earn more
        </p>

        <h2 className="mt-2 max-w-sm text-3xl font-bold leading-tight">
          Get Cashback on Your Purchases
        </h2>

        <p className="mt-3 max-w-sm text-sm leading-6 text-green-50">
          Enjoy exciting rewards and cashback opportunities when you shop.
        </p>
      </div>

      <Link
        href="/cashback"
        className="relative z-10 mt-6 inline-flex w-fit items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-bold text-green-700 transition hover:bg-green-50"
      >
        Discover rewards
        <ArrowRight size={16} />
      </Link>
    </section>
  );
}