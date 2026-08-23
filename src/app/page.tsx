import { ShiftWorthCalculator } from "@/components/calculator/shiftworth-calculator";

export default function Home() {
  return (
    <main>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-5 sm:px-8">
          <p className="text-lg font-bold tracking-tight text-slate-950">
            Shift<span className="text-emerald-600">Worth</span>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Second-job decision planner
          </p>
          <h1 className="text-balance text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Find out what an extra shift is really worth.
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-slate-600">
            Compare your current income with a potential second job, account for
            taxes and work costs, and see what remains after monthly essentials.
          </p>
        </div>

        <div className="mt-10">
          <ShiftWorthCalculator />
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-8 text-sm leading-6 text-slate-500 sm:px-8">
          ShiftWorth provides planning estimates, not tax or financial advice.
        </div>
      </footer>
    </main>
  );
}
