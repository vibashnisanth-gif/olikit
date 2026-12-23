"use client"

import { useState } from "react"

interface TransferSavingsCalculatorProps {
  currencySymbol: string
  currencyCode: string
  targetSymbol?: string
  targetCode?: string
  midMarketRate: number
  rateAsOf: string
  defaultAmount?: number
  specialistFeePct: number
  bankMarkupPct: number
  bankFixedFee: number
}

export function TransferSavingsCalculator({
  currencySymbol,
  currencyCode,
  targetSymbol = "₹",
  targetCode = "INR",
  midMarketRate,
  rateAsOf,
  defaultAmount = 1000,
  specialistFeePct,
  bankMarkupPct,
  bankFixedFee,
}: TransferSavingsCalculatorProps) {
  const [amount, setAmount] = useState<number>(defaultAmount)

  const safeAmount = Number.isFinite(amount) && amount > 0 ? amount : 0
  const specialistFee = Math.round(safeAmount * (specialistFeePct / 100) * 100) / 100
  const specialistReceive = Math.max(0, (safeAmount - specialistFee) * midMarketRate)

  const bankEffectiveCost = safeAmount * (bankMarkupPct / 100) + bankFixedFee
  const bankReceive = Math.max(0, (safeAmount - bankEffectiveCost) * midMarketRate)

  const savingsLocal = Math.max(0, bankEffectiveCost - specialistFee)
  const savingsTarget = Math.max(0, specialistReceive - bankReceive)

  const fmtLocal = (n: number) =>
    `${currencySymbol}${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`
  const fmtTarget = (n: number) =>
    `${targetSymbol}${Math.round(n).toLocaleString("en-IN")}`

  return (
    <section
      aria-label={`${currencyCode} to ${targetCode} transfer savings calculator`}
      className="my-6 rounded-xl border border-emerald-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-base font-semibold text-zinc-900">
          {currencyCode} → {targetCode} Savings Calculator
        </h2>
        <span className="text-xs text-zinc-500">
          ECB rate ({rateAsOf}): {currencySymbol}1 ≈ {targetSymbol}
          {midMarketRate.toFixed(2)}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-end gap-3">
        <div className="w-full sm:w-56">
          <label
            htmlFor={`transfer-amount-${currencyCode}`}
            className="block text-xs font-medium text-zinc-600 mb-1"
          >
            You send ({currencyCode})
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-zinc-500">
              {currencySymbol}
            </span>
            <input
              id={`transfer-amount-${currencyCode}`}
              type="number"
              min={10}
              step={100}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full rounded-lg border border-zinc-300 bg-white pl-7 pr-3 py-2 text-sm font-medium text-zinc-900 tabular-nums focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div className="flex gap-2">
          {[500, 1000, 5000, 10000].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setAmount(preset)}
              className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                amount === preset
                  ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                  : "border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100"
              }`}
            >
              {fmtLocal(preset)}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5">
          <div className="text-xs font-medium text-emerald-800">
            Specialist (e.g. Wise ~{specialistFeePct}%)
          </div>
          <div className="mt-1 text-lg font-bold text-zinc-900 tabular-nums">
            {fmtTarget(specialistReceive)}
          </div>
          <div className="text-xs text-zinc-600">Est. fee: ~{fmtLocal(specialistFee)}</div>
        </div>

        <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3.5">
          <div className="text-xs font-medium text-zinc-600">
            Traditional Bank (~{bankMarkupPct}% + {fmtLocal(bankFixedFee)})
          </div>
          <div className="mt-1 text-lg font-bold text-zinc-700 tabular-nums">
            {fmtTarget(bankReceive)}
          </div>
          <div className="text-xs text-zinc-500">Est. cost: ~{fmtLocal(bankEffectiveCost)}</div>
        </div>

        <div className="rounded-lg border border-zinc-900 bg-zinc-900 p-3.5 text-white">
          <div className="text-xs font-medium text-emerald-300">Estimated Savings</div>
          <div className="mt-1 text-lg font-bold tabular-nums">{fmtLocal(savingsLocal)}</div>
          <div className="text-xs text-zinc-300">≈ +{fmtTarget(savingsTarget)} more received</div>
        </div>
      </div>

      {/* Visual cost comparison bar */}
      <div className="mt-4 space-y-2 rounded-lg border border-zinc-100 bg-zinc-50/70 p-3">
        <div className="flex items-center justify-between text-[11px] font-medium text-zinc-600">
          <span>Total fee + FX markup comparison</span>
          <span className="tabular-nums text-emerald-700">
            Save {bankEffectiveCost > 0 ? Math.round((savingsLocal / bankEffectiveCost) * 100) : 0}% in fees
          </span>
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[11px]">
            <span className="w-20 shrink-0 text-zinc-600">Specialist</span>
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-zinc-200">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                style={{
                  width: `${bankEffectiveCost > 0 ? Math.max(4, Math.min(100, (specialistFee / bankEffectiveCost) * 100)) : 4}%`,
                }}
              />
            </div>
            <span className="w-14 shrink-0 text-right font-medium tabular-nums text-zinc-900">
              ~{fmtLocal(specialistFee)}
            </span>
          </div>
          <div className="flex items-center gap-2 text-[11px]">
            <span className="w-20 shrink-0 text-zinc-600">Bank</span>
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-zinc-200">
              <div className="h-full w-full rounded-full bg-zinc-400 transition-all duration-300" />
            </div>
            <span className="w-14 shrink-0 text-right font-medium tabular-nums text-zinc-700">
              ~{fmtLocal(bankEffectiveCost)}
            </span>
          </div>
        </div>
      </div>

      <p className="mt-3 text-[11px] text-zinc-500">
        Directional estimate based on ECB {rateAsOf} mid-market reference rates and typical 2026
        fee ranges. Always confirm the live payout quote before sending.
      </p>
    </section>
  )
}
