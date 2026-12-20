export default function LaptopsBanner() {
  return (
    <section className="relative flex min-h-[230px] items-center overflow-hidden rounded-xl bg-gradient-to-r from-slate-950 via-blue-950 to-slate-800 px-6 py-8 text-white sm:px-10">
      <div className="relative z-10 max-w-lg">
        <span className="inline-flex rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-200">
          Power your productivity
        </span>

        <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
          Laptops & Computers
        </h2>

        <p className="mt-3 max-w-md text-sm leading-6 text-gray-300">
          Find powerful laptops, desktop computers and essential accessories
          for work, school and entertainment.
        </p>

        <a
          href="/shop/laptops"
          className="mt-5 inline-flex items-center rounded-md bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
        >
          Explore computers
          <span className="ml-2" aria-hidden="true">
            →
          </span>
        </a>
      </div>

      <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border-[35px] border-white/5 sm:right-16" />

      <div className="pointer-events-none absolute -bottom-28 right-32 h-64 w-64 rounded-full border-[30px] border-blue-400/10" />
    </section>
  );
}