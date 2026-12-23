"use client"

import { useState, useMemo } from "react"
import { getAllCountries } from "@/lib/content/country-registry"
import { CountryFlag } from "@/components/ui/country-flag"
import { slugToCurrency, convertSalary, formatSalary } from "@/lib/currency"
import { TaxCalculator } from "@/calculators/tax"

const COL_INDICES: Record<string, number> = {
  us: 100,
  uk: 98,
  au: 102,
  ca: 88,
  nz: 86,
  sg: 130,
  in: 27,
}

export function CustomOfferComparator() {
  const countries = getAllCountries()
  const taxCalc = useMemo(() => new TaxCalculator(), [])

  const [countryA, setCountryA] = useState("us")
  const [salaryA, setSalaryA] = useState(165000)
  const [countryB, setCountryB] = useState("uk")
  const [salaryB, setSalaryB] = useState(88000)
  const [filingStatus, setFilingStatus] = useState<"single" | "married">("single")

  const compute = (slug: string, gross: number) => {
    const safeGross = Number.isFinite(gross) && gross > 0 ? gross : 0
    const curr = slugToCurrency(slug)
    const tax = taxCalc.calculate({
      annualIncome: safeGross,
      filingStatus,
      deductions: 0,
      taxYear: 2026,
      locale: slug,
    } as never)
    const takeHomeLocal = Math.max(0, safeGross - tax.totalTax)
    const takeHomeUsd = convertSalary(Math.round(takeHomeLocal), curr, "USD")
    const colIndex = COL_INDICES[slug] ?? 100
    const pppUsd = Math.round((takeHomeUsd / colIndex) * 100)
    const name = countries.find((c) => c.slug === slug)?.name ?? slug.toUpperCase()
    return {
      slug,
      name,
      curr,
      gross: safeGross,
      effectiveRate: tax.effectiveTaxRate,
      takeHomeLocal,
      takeHomeUsd,
      pppUsd,
      colIndex,
    }
  }

  const a = useMemo(() => compute(countryA, salaryA), [countryA, salaryA, filingStatus, countries, taxCalc])
  const b = useMemo(() => compute(countryB, salaryB), [countryB, salaryB, filingStatus, countries, taxCalc])

  const cashWinner = a.takeHomeUsd >= b.takeHomeUsd ? a : b
  const cashDiff = Math.abs(a.takeHomeUsd - b.takeHomeUsd)
  const pppWinner = a.pppUsd >= b.pppUsd ? a : b
  const pppDiff = Math.abs(a.pppUsd - b.pppUsd)

  return (
    <section
      id="custom-offer-mode"
      className="min-w-0 rounded-xl border border-zinc-200 bg-white px-4 py-6 shadow-sm sm:px-10 sm:py-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-zinc-950 sm:text-xl">
            Compare Your Own Two Job Offers
          </h2>
          <p className="mt-1 text-sm text-zinc-500">
            Enter any two base salaries to see which offer actually leaves more after national tax,
            mandatory payroll contributions, and cost of living.
          </p>
        </div>
        <select
          aria-label="Filing status"
          value={filingStatus}
          onChange={(e) => setFilingStatus(e.target.value as "single" | "married")}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
        >
          <option value="single">Single</option>
          <option value="married">Married (US)</option>
        </select>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {/* Offer A */}
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            <CountryFlag slug={countryA} size="sm" />
            Offer A
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="offer-a-country" className="block text-xs text-zinc-600 mb-1">
                Country
              </label>
              <select
                id="offer-a-country"
                value={countryA}
                onChange={(e) => setCountryA(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              >
                {countries.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name} ({c.currencyCode})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="offer-a-salary" className="block text-xs text-zinc-600 mb-1">
                Annual Gross ({a.curr})
              </label>
              <input
                id="offer-a-salary"
                type="number"
                min={0}
                step={1000}
                value={salaryA}
                onChange={(e) => setSalaryA(Number(e.target.value))}
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium text-zinc-900 tabular-nums focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>
          </div>
          <div className="mt-4 space-y-1 text-xs text-zinc-600 border-t border-zinc-200 pt-3">
            <div className="flex justify-between">
              <span>Effective tax + payroll</span>
              <span className="font-medium tabular-nums text-zinc-900">{a.effectiveRate.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span>Take-home (USD)</span>
              <span className="font-semibold tabular-nums text-zinc-950">{formatSalary(a.takeHomeUsd, "USD")}</span>
            </div>
            <div className="flex justify-between">
              <span>PPP-adjusted (USD)</span>
              <span className="font-semibold tabular-nums text-emerald-700">{formatSalary(a.pppUsd, "USD")}</span>
            </div>
          </div>
        </div>

        {/* Offer B */}
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            <CountryFlag slug={countryB} size="sm" />
            Offer B
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="offer-b-country" className="block text-xs text-zinc-600 mb-1">
                Country
              </label>
              <select
                id="offer-b-country"
                value={countryB}
                onChange={(e) => setCountryB(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              >
                {countries.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name} ({c.currencyCode})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="offer-b-salary" className="block text-xs text-zinc-600 mb-1">
                Annual Gross ({b.curr})
              </label>
              <input
                id="offer-b-salary"
                type="number"
                min={0}
                step={1000}
                value={salaryB}
                onChange={(e) => setSalaryB(Number(e.target.value))}
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium text-zinc-900 tabular-nums focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>
          </div>
          <div className="mt-4 space-y-1 text-xs text-zinc-600 border-t border-zinc-200 pt-3">
            <div className="flex justify-between">
              <span>Effective tax + payroll</span>
              <span className="font-medium tabular-nums text-zinc-900">{b.effectiveRate.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span>Take-home (USD)</span>
              <span className="font-semibold tabular-nums text-zinc-950">{formatSalary(b.takeHomeUsd, "USD")}</span>
            </div>
            <div className="flex justify-between">
              <span>PPP-adjusted (USD)</span>
              <span className="font-semibold tabular-nums text-emerald-700">{formatSalary(b.pppUsd, "USD")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Winner verdict */}
      <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-sm text-zinc-800">
        <strong>Verdict:</strong> <strong>{cashWinner.name}</strong> wins on raw cash take-home by{" "}
        <strong>{formatSalary(cashDiff, "USD")}/yr</strong>. Adjusted for cost of living (PPP),{" "}
        <strong>{pppWinner.name}</strong> comes out ahead by{" "}
        <strong>{formatSalary(pppDiff, "USD")}/yr</strong>.
      </div>
    </section>
  )
}
