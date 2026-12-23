"use client"

import { useState, useMemo, useEffect } from "react"
import { professions } from "@/lib/content/professions-data"
import { getAllCountries } from "@/lib/content/country-registry"
import { CountryFlag } from "@/components/ui/country-flag"
import { formatSalaryBySlug, slugToCurrency, convertSalary, formatSalary } from "@/lib/currency"
import { TaxCalculator } from "@/calculators/tax"

// Normalized Mid-Year 2026 Cost of Living Index (excluding rent) from Numbeo (US = 100 baseline: 69.7 NYC-indexed)
const COL_INDICES: Record<string, number> = {
  us: 100, // Numbeo ~69.7
  uk: 98,  // Numbeo ~68.2
  au: 102, // Numbeo ~71.4
  ca: 88,  // Numbeo ~61.3
  nz: 86,  // Numbeo ~60.2
  sg: 130, // Numbeo ~90.8
  in: 27,  // Numbeo ~18.5
}

export function SalaryComparisonCalculator() {
  const [selectedProfession, setSelectedProfession] = useState("software-engineer")
  const [filingStatus, setFilingStatus] = useState<"single" | "married">("single")
  const [showPPP, setShowPPP] = useState(true)
  const [initialized, setInitialized] = useState(false)
  const [copied, setCopied] = useState(false)
  const countries = getAllCountries()
  const taxCalc = useMemo(() => new TaxCalculator(), [])

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  // Hydrate initial filter state from URL query params for shareable comparisons
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search)
      const roleParam = params.get("role")
      const filingParam = params.get("filing")
      const pppParam = params.get("ppp")
      if (roleParam && professions.some((p) => p.id === roleParam)) {
        setSelectedProfession(roleParam)
      }
      if (filingParam === "single" || filingParam === "married") {
        setFilingStatus(filingParam)
      }
      if (pppParam === "0" || pppParam === "false") {
        setShowPPP(false)
      }
    } catch {}
    setInitialized(true)
  }, [])

  // Sync filter state back to URL without triggering navigation
  useEffect(() => {
    if (!initialized) return
    try {
      const params = new URLSearchParams(window.location.search)
      params.set("role", selectedProfession)
      params.set("filing", filingStatus)
      params.set("ppp", showPPP ? "1" : "0")
      const nextUrl = `${window.location.pathname}?${params.toString()}${window.location.hash}`
      window.history.replaceState(null, "", nextUrl)
    } catch {}
  }, [initialized, selectedProfession, filingStatus, showPPP])

  const rows = useMemo(() => {
    const profession = professions.find((p) => p.id === selectedProfession)
    if (!profession) return []

    return countries
      .map((c) => {
        const salaryData = profession.salaries[c.slug]
        const avg = salaryData?.average ?? 0
        const curr = slugToCurrency(c.slug)

        const usdValue = convertSalary(avg, curr, "USD")

        const taxResult = taxCalc.calculate({
          annualIncome: avg,
          filingStatus,
          deductions: 0,
          taxYear: 2026,
          locale: c.slug,
        } as never)

        const takeHome = avg - taxResult.totalTax
        const takeHomeUsd = convertSalary(Math.round(takeHome), curr, "USD")

        const colIndex = COL_INDICES[c.slug] ?? 100
        const pppAdjusted = Math.round((takeHomeUsd / colIndex) * 100)

        return {
          slug: c.slug,
          name: c.name,
          flag: c.flag,
          colIndex,
          grossLocal: avg,
          grossLocalFormatted: formatSalaryBySlug(avg, c.slug),
          grossUsd: usdValue,
          grossUsdFormatted: formatSalary(usdValue, "USD"),
          effectiveRate: taxResult.effectiveTaxRate,
          totalTax: taxResult.totalTax,
          takeHomeUsd,
          takeHomeUsdFormatted: formatSalary(takeHomeUsd, "USD"),
          pppAdjusted,
          pppAdjustedFormatted: formatSalary(pppAdjusted, "USD"),
        }
      })
      .sort((a, b) => b.grossUsd - a.grossUsd)
  }, [selectedProfession, filingStatus, countries, taxCalc])

  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-zinc-200 bg-white px-4 py-6 shadow-sm sm:px-10 sm:py-8">
      <h2 className="text-lg font-semibold text-zinc-950 sm:text-xl">Salary Comparison Calculator</h2>
      <p className="mt-1 text-sm leading-6 text-zinc-500">
        Compare gross salary, estimated take-home pay, and cost-of-living adjusted purchasing power across 7 countries. Select a profession and filing status to see detailed breakdowns.
      </p>

      <div className="mt-6 flex flex-wrap items-end gap-4">
        <div>
          <label htmlFor="profession-select" className="block text-xs font-medium text-zinc-500 mb-1">
            Profession
          </label>
          <select
            id="profession-select"
            value={selectedProfession}
            onChange={(e) => setSelectedProfession(e.target.value)}
            className="block rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          >
            {professions.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filing-select" className="block text-xs font-medium text-zinc-500 mb-1">
            Filing Status
          </label>
          <select
            id="filing-select"
            value={filingStatus}
            onChange={(e) => setFilingStatus(e.target.value as "single" | "married")}
            className="block rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          >
            <option value="single">Single</option>
            <option value="married">Married (US)</option>
          </select>
        </div>

        <label className="flex items-center gap-2 text-sm text-zinc-600 cursor-pointer pb-2">
          <input
            type="checkbox"
            checked={showPPP}
            onChange={(e) => setShowPPP(e.target.checked)}
            className="rounded border-zinc-300 text-emerald-600 focus:ring-emerald-500"
          />
          Show PPP-adjusted
        </label>

        <button
          type="button"
          onClick={handleCopyLink}
          className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-700 shadow-sm hover:bg-zinc-50 hover:text-zinc-950 transition-colors cursor-pointer"
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {copied ? (
              <path d="M20 6 9 17l-5-5" />
            ) : (
              <>
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </>
            )}
          </svg>
          {copied ? "Link copied!" : "Copy share link"}
        </button>
      </div>

      {/* Shareable headline verdict */}
      {rows.length > 0 && (() => {
        const topTakeHome = [...rows].sort((a, b) => b.takeHomeUsd - a.takeHomeUsd)[0]
        const topPpp = [...rows].sort((a, b) => b.pppAdjusted - a.pppAdjusted)[0]
        const roleName = professions.find((p) => p.id === selectedProfession)?.name ?? "This role"
        return (
          <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-sm text-zinc-800">
            <span className="font-semibold text-emerald-900">Key takeaway:</span> For a{" "}
            <strong>{roleName}</strong>, <strong>{topTakeHome.name}</strong> leads in raw take-home
            pay (<strong>{topTakeHome.takeHomeUsdFormatted}</strong> USD)
            {showPPP && topPpp ? (
              <>
                , while <strong>{topPpp.name}</strong> leads in purchasing-power-adjusted income (
                <strong>{topPpp.pppAdjustedFormatted}</strong> USD PPP).
              </>
            ) : (
              "."
            )}
          </div>
        )
      })()}

      {/* Mobile card layout (<640px) to eliminate horizontal overflow */}
      <div className="mt-6 space-y-3 sm:hidden">
        {rows.map((r) => (
          <div key={r.slug} className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
            <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-zinc-200">
              <span className="flex items-center gap-2 font-semibold text-zinc-900">
                <CountryFlag slug={r.slug} size="sm" />
                {r.name}
              </span>
              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                  r.effectiveRate > 25
                    ? "bg-red-50 text-red-700 ring-1 ring-red-200"
                    : r.effectiveRate > 10
                      ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
                      : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                }`}
              >
                {r.effectiveRate.toFixed(1)}% tax
              </span>
            </div>
            <dl className="grid grid-cols-2 gap-y-1.5 text-xs">
              <dt className="text-zinc-500">Gross (Local)</dt>
              <dd className="text-right font-medium text-zinc-800 tabular-nums">{r.grossLocalFormatted}</dd>
              <dt className="text-zinc-500">Gross (USD)</dt>
              <dd className="text-right font-medium text-zinc-900 tabular-nums">{r.grossUsdFormatted}</dd>
              <dt className="text-zinc-500">Take-Home (USD)</dt>
              <dd className="text-right font-semibold text-zinc-950 tabular-nums">{r.takeHomeUsdFormatted}</dd>
              {showPPP && (
                <>
                  <dt className="text-zinc-500">PPP-Adjusted (COL {r.colIndex})</dt>
                  <dd className="text-right font-semibold text-emerald-700 tabular-nums">{r.pppAdjustedFormatted}</dd>
                </>
              )}
            </dl>
          </div>
        ))}
      </div>

      {/* Desktop / tablet table */}
      <div className="mt-6 hidden sm:block max-w-full overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-200">
              <th className="text-left py-3 pr-4 font-semibold text-zinc-950">Country</th>
              <th className="text-right px-3 py-3 font-semibold text-zinc-950 whitespace-nowrap">Gross (Local)</th>
              <th className="text-right px-3 py-3 font-semibold text-zinc-950 whitespace-nowrap">Gross (USD)</th>
              <th className="text-right px-3 py-3 font-semibold text-zinc-950 whitespace-nowrap">Effective Tax</th>
              <th className="text-right px-3 py-3 font-semibold text-zinc-950 whitespace-nowrap">Take-Home (USD)</th>
              {showPPP && (
                <th className="text-right pl-3 py-3 font-semibold text-zinc-950 whitespace-nowrap">PPP (USD)</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {rows.map((r) => (
              <tr key={r.slug} className="hover:bg-zinc-50 transition-colors">
                <td className="py-3 pr-4 whitespace-nowrap">
                  <span className="flex items-center gap-2">
                    <CountryFlag slug={r.slug} size="sm" />
                    <span className="font-medium text-zinc-900">{r.name}</span>
                    {showPPP && <span className="text-[10px] text-zinc-400">COL {r.colIndex}</span>}
                  </span>
                </td>
                <td className="px-3 py-3 text-right text-zinc-600 tabular-nums">{r.grossLocalFormatted}</td>
                <td className="px-3 py-3 text-right text-zinc-700 tabular-nums font-medium">{r.grossUsdFormatted}</td>
                <td className="px-3 py-3 text-right tabular-nums">
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                      r.effectiveRate > 25
                        ? "bg-red-50 text-red-700 ring-1 ring-red-200"
                        : r.effectiveRate > 10
                          ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
                          : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                    }`}
                  >
                    {r.effectiveRate.toFixed(1)}%
                  </span>
                </td>
                <td className="px-3 py-3 text-right text-zinc-700 tabular-nums font-medium">{r.takeHomeUsdFormatted}</td>
                {showPPP && (
                  <td className="pl-3 py-3 text-right text-emerald-700 font-medium tabular-nums">{r.pppAdjustedFormatted}</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <details className="mt-4 group">
        <summary className="text-xs text-zinc-500 cursor-pointer hover:text-zinc-700 transition-colors">
          How are these calculated?
        </summary>
        <div className="mt-2 space-y-2 text-xs text-zinc-500 leading-relaxed">
          <p><strong>Benchmark notice:</strong> Figures are directional 2026 benchmarks designed for cross-country comparison—individual offers vary by city, seniority, equity, and employer.</p>
          <p><strong>Gross (Local):</strong> Estimated average annual base salary in the country&apos;s native currency.</p>
          <p><strong>Gross (USD):</strong> Converted using European Central Bank (ECB) reference rates as of <strong>2026-12-22</strong>.</p>
          <p><strong>Effective Tax:</strong> Includes progressive <strong>national income tax plus mandatory employee payroll contributions</strong> (US FICA, UK Class 1 National Insurance, AU Medicare levy, CA CPP &amp; EI, NZ ACC Earners&apos; Levy, SG employee CPF, IN 4% cess). Excludes state/provincial taxes and individualized credits.</p>
          <p><strong>Take-Home (USD):</strong> Gross salary minus estimated national income tax and mandatory payroll contributions, converted to USD.</p>
          <p><strong>PPP (USD):</strong> Purchasing Power Parity estimate — take-home pay divided by each country&apos;s relative Cost of Living index (US = 100, excluding rent; normalized from Numbeo Mid-Year 2026 consumer price snapshots: Singapore 130, Australia 102, US 100, UK 98, Canada 88, New Zealand 86, India 27).</p>
        </div>
      </details>
    </section>
  )
}
