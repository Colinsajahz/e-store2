export default function CellphonesBanner() {
  return (
    <section className="relative flex min-h-[220px] flex-col justify-center overflow-hidden rounded-xl bg-gradient-to-r from-slate-950 via-slate-800 to-green-900 px-6 py-8 text-white sm:px-10">
      <div className="relative z-10 max-w-md">
        <span className="mb-3 inline-block rounded-full bg-green-500 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
          Mobile technology
        </span>

        <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
          Cellphones & Tablets
        </h2>

        <p className="mt-3 max-w-sm text-sm leading-6 text-gray-200">
          Discover smartphones, tablets and accessories designed to keep you
          connected.
        </p>

        <a
          href="/shop/cellphones"
          className="mt-5 inline-flex items-center rounded-md bg-green-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-600"
        >
          Shop mobile devices
          <span className="ml-2" aria-hidden="true">
            →
          </span>
        </a>
      </div>

      <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border-[30px] border-white/5 sm:right-12" />
      <div className="pointer-events-none absolute -bottom-24 right-20 h-64 w-64 rounded-full border-[30px] border-green-400/10" />
    </section>
  );
}