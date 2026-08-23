"use client";

import { useMemo, useState } from "react";
import { calculateShiftWorth } from "@/lib/calculations";
import type { CalculatorInputs, JobInputs } from "@/types/calculator";
import { MoneyInput } from "./money-input";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const initialInputs: CalculatorInputs = {
  currentJob: { hourlyRate: 17.75, weeklyHours: 32 },
  secondJob: { hourlyRate: 20, weeklyHours: 16 },
  taxRate: 18,
  monthlyWorkCosts: 120,
  monthlyEssentials: 1900,
};

export function ShiftWorthCalculator() {
  const [inputs, setInputs] = useState(initialInputs);
  const results = useMemo(() => calculateShiftWorth(inputs), [inputs]);

  function updateJob(job: "currentJob" | "secondJob", changes: Partial<JobInputs>) {
    setInputs((current) => ({
      ...current,
      [job]: { ...current[job], ...changes },
    }));
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(320px,0.8fr)]">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div>
          <p className="text-sm font-semibold text-emerald-700">Your numbers</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950">
            Compare two jobs
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Sample values are included so you can see how the calculator works.
          </p>
        </div>

        <div className="mt-7 grid gap-7 sm:grid-cols-2">
          <fieldset>
            <legend className="mb-4 font-semibold text-slate-950">
              Current job
            </legend>
            <div className="space-y-4">
              <MoneyInput
                id="current-rate"
                label="Hourly pay"
                value={inputs.currentJob.hourlyRate}
                prefix="$"
                step={0.25}
                onChange={(hourlyRate) => updateJob("currentJob", { hourlyRate })}
              />
              <MoneyInput
                id="current-hours"
                label="Weekly hours"
                value={inputs.currentJob.weeklyHours}
                suffix="hrs"
                onChange={(weeklyHours) => updateJob("currentJob", { weeklyHours })}
              />
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-4 font-semibold text-slate-950">
              Potential second job
            </legend>
            <div className="space-y-4">
              <MoneyInput
                id="second-rate"
                label="Hourly pay"
                value={inputs.secondJob.hourlyRate}
                prefix="$"
                step={0.25}
                onChange={(hourlyRate) => updateJob("secondJob", { hourlyRate })}
              />
              <MoneyInput
                id="second-hours"
                label="Weekly hours"
                value={inputs.secondJob.weeklyHours}
                suffix="hrs"
                onChange={(weeklyHours) => updateJob("secondJob", { weeklyHours })}
              />
            </div>
          </fieldset>
        </div>

        <div className="my-7 border-t border-slate-200" />

        <fieldset>
          <legend className="mb-4 font-semibold text-slate-950">
            Monthly assumptions
          </legend>
          <div className="grid gap-4 sm:grid-cols-3">
            <MoneyInput
              id="tax-rate"
              label="Estimated tax rate"
              value={inputs.taxRate}
              suffix="%"
              onChange={(taxRate) =>
                setInputs((current) => ({ ...current, taxRate }))
              }
            />
            <MoneyInput
              id="work-costs"
              label="Second-job costs"
              value={inputs.monthlyWorkCosts}
              prefix="$"
              onChange={(monthlyWorkCosts) =>
                setInputs((current) => ({ ...current, monthlyWorkCosts }))
              }
            />
            <MoneyInput
              id="essentials"
              label="Essential expenses"
              value={inputs.monthlyEssentials}
              prefix="$"
              onChange={(monthlyEssentials) =>
                setInputs((current) => ({ ...current, monthlyEssentials }))
              }
            />
          </div>
        </fieldset>
      </section>

      <aside className="rounded-2xl bg-slate-950 p-5 text-white shadow-lg sm:p-7 lg:sticky lg:top-6">
        <p className="text-sm font-semibold text-emerald-300">Estimated result</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight">
          Is the second job worth it?
        </h2>

        <div className="mt-7 rounded-xl bg-white/10 p-5">
          <p className="text-sm text-slate-300">Usable second-job income</p>
          <p
            className={`mt-1 text-4xl font-bold ${
              results.secondJobUsableIncome >= 0
                ? "text-emerald-300"
                : "text-rose-300"
            }`}
          >
            {currency.format(results.secondJobUsableIncome)}
          </p>
          <p className="mt-1 text-sm text-slate-400">per month after estimated costs</p>
        </div>

        <dl className="mt-6 divide-y divide-white/10 text-sm">
          <ResultRow
            label="Current-job take-home"
            value={currency.format(results.currentMonthlyNet)}
          />
          <ResultRow
            label="Combined usable income"
            value={currency.format(results.combinedMonthlyIncome)}
          />
          <ResultRow
            label="After essential expenses"
            value={currency.format(results.monthlySurplus)}
            accent={results.monthlySurplus >= 0}
          />
          <ResultRow
            label="Total weekly work time"
            value={`${results.totalWeeklyHours} hours`}
          />
        </dl>

        <p className="mt-6 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm leading-6 text-emerald-50">
          Working {inputs.secondJob.weeklyHours} additional hours per week adds
          approximately {currency.format(results.secondJobUsableIncome)} in
          usable monthly income.
        </p>
      </aside>
    </div>
  );
}

type ResultRowProps = {
  label: string;
  value: string;
  accent?: boolean;
};

function ResultRow({ label, value, accent = false }: ResultRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <dt className="text-slate-300">{label}</dt>
      <dd className={`font-semibold ${accent ? "text-emerald-300" : "text-white"}`}>
        {value}
      </dd>
    </div>
  );
}
