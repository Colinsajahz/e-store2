import Link from "next/link";
import { Apple, Smartphone } from "lucide-react";

export default function AppDownloadBanner() {
  return (
    <section className="relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6 text-white sm:p-8">
      <div className="pointer-events-none absolute -bottom-20 -right-12 h-64 w-64 rounded-full border-[30px] border-indigo-400/10" />

      <div className="relative z-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
          <Smartphone size={27} />
        </div>

        <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-indigo-200">
          Shop on the go
        </p>

        <h2 className="mt-2 max-w-sm text-3xl font-bold leading-tight">
          Download the SWOO Mobile App
        </h2>

        <p className="mt-3 max-w-sm text-sm leading-6 text-gray-300">
          Browse products, discover deals and shop conveniently from your
          smartphone.
        </p>
      </div>

      <div className="relative z-10 mt-6 flex flex-wrap gap-3">
        <Link
          href="/download-app"
          className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-3 text-sm font-bold text-gray-900 transition hover:bg-gray-100"
        >
          <Apple size={18} />
          Download App
        </Link>

        <Link
          href="/download-app"
          className="inline-flex items-center gap-2 rounded-md border border-white/30 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          <Smartphone size={18} />
          Learn More
        </Link>
      </div>
    </section>
  );
}