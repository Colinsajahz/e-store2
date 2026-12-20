import Link from "next/link";
import { Crown, Truck, Gift, ArrowRight } from "lucide-react";

export default function MembershipBanner() {
  return (
    <section className="py-6">
      <div className="relative overflow-hidden rounded-lg bg-green-700 px-5 py-8 text-white sm:px-10 lg:px-12">
        <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-white/10" />
        <div className="absolute -bottom-24 right-40 h-64 w-64 rounded-full bg-white/5" />

        <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <div className="mb-3 flex items-center gap-2 text-green-100">
              <Crown size={21} />
              <span className="text-xs font-bold uppercase tracking-[0.2em]">
                SWOO Membership
              </span>
            </div>

            <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
              More Benefits.
              <br />
              More Shopping Rewards.
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-green-100">
              Enjoy exclusive member offers, special promotions and
              convenient shopping benefits.
            </p>

            <Link
              href="/membership"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-bold text-green-700 transition hover:bg-green-50"
            >
              Join Now
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15">
                <Truck size={23} />
              </div>

              <div>
                <h3 className="text-sm font-bold">Free Shipping</h3>
                <p className="mt-1 text-xs text-green-100">
                  On qualifying orders
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15">
                <Gift size={23} />
              </div>

              <div>
                <h3 className="text-sm font-bold">Exclusive Rewards</h3>
                <p className="mt-1 text-xs text-green-100">
                  Special member offers
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}