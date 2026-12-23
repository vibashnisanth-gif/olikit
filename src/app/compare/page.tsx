import type { Metadata } from "next"
import { SITE_URL } from "@/lib/seo/constants"
import { getAllCountries } from "@/lib/content/country-registry"
import { CountryFlag } from "@/components/ui/country-flag"
import { professions } from "@/lib/content/professions-data"
import { Shell } from "@/components/shell"
import { formatSalaryBySlug, formatSalary, slugToCurrency, convertSalary } from "@/lib/currency"
import { SalaryComparisonCalculator } from "@/components/salary-comparison-calculator"
import { CustomOfferComparator } from "@/components/custom-offer-comparator"
import type { CurrencyCode } from "@/lib/currency"

export const metadata: Metadata = {
  title: "Global Comparisons — Compare Countries",
  description: "Compare financial metrics, tax systems, salary benchmarks, and cost-of-living across major economies. Side-by-side analysis of salaries, tax rates, and compensation data from official government sources.",
  alternates: { canonical: `${SITE_URL}/compare` },
  openGraph: {
    title: "Global Comparisons — Compare Countries",
    description: "Compare salaries, tax systems, and cost-of-living across major economies. Side-by-side analysis from official government sources.",
    url: `${SITE_URL}/compare`,
    siteName: "Olikit",
    type: "website",
  },
}

export default function ComparePage() {
  const countries = getAllCountries()

  const topProfessions = ["software-engineer", "doctor", "teacher", "registered-nurse", "accountant"] as const
  const professionMap = Object.fromEntries(professions.map((p) => [p.id, p]))

  const datasetJsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Olikit Global Salary, Tax & Purchasing Power Comparison Dataset (2026)",
    description:
      "Comparative 2026 dataset of average salaries, estimated national income tax rates, take-home pay, and cost-of-living adjusted purchasing power parity (PPP) across 7 countries (US, UK, AU, CA, NZ, SG, IN) and 21 professions.",
    url: `${SITE_URL}/compare`,
    creator: { "@type": "Organization", name: "Olikit", url: SITE_URL },
    license: `${SITE_URL}/terms`,
    isAccessibleForFree: true,
    temporalCoverage: "2026",
    dateModified: "2026-12-22",
    spatialCoverage: ["United States", "United Kingdom", "Australia", "Canada", "New Zealand", "Singapore", "India"],
    variableMeasured: [
      "Average annual gross salary",
      "Estimated national effective income tax rate",
      "Estimated net take-home pay (USD)",
      "Cost-of-living adjusted purchasing power parity (USD)",
    ],
  }

  return (
    <Shell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetJsonLd) }}
      />
      <div className="space-y-8">
      <section className="rounded-xl border border-zinc-200 bg-white px-6 py-10 shadow-sm sm:px-10 sm:py-14">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">Global Comparisons</h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-zinc-500 sm:text-lg">
          Compare salaries, tax systems, and cost-of-living across major economies. Side-by-side analysis sourced from official government authorities including IRS, HMRC, ATO, CRA, IRD, and IRAS.
        </p>
      </section>

      <SalaryComparisonCalculator />

      <CustomOfferComparator />

      <section className="rounded-xl border border-amber-200 bg-amber-50 px-6 py-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
          <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
            How to Interpret
          </span>
          <p className="text-sm leading-6 text-amber-900">
            Salary figures are annual averages sourced from government labor statistics and industry surveys, converted to local currency. Tax calculations use official brackets from each country's tax authority. Direct salary comparisons do not account for purchasing power, benefits, equity compensation, or non-monetary factors. See individual country pages and <a href="/methodology" className="font-semibold text-amber-800 underline hover:text-amber-700">methodology</a> for details.
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white px-6 py-8 shadow-sm sm:px-10">
        <h2 className="mb-6 text-lg font-semibold text-zinc-950 sm:text-xl">Country-to-Country Comparisons</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((c) => {
            const pairs = countries.filter((o) => o.slug !== c.slug).slice(0, 2)
            return (
              <a
                key={c.slug}
                href={`/${c.slug}/comparisons`}
                className="group rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-zinc-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <CountryFlag slug={c.slug} size="lg" />
                  <div>
                    <h3 className="font-semibold text-zinc-950 group-hover:text-zinc-800 transition-colors">{c.name}</h3>
                    <p className="text-xs text-zinc-500">{c.currencyCode} &middot; {c.taxAuthorityAbbr}</p>
                  </div>
                </div>
                <p className="text-sm leading-6 text-zinc-500 mb-4">
                  Salary benchmarks, tax rates, and cost-of-living data for {c.name}. Compare with {pairs.map((p) => p.name).join(" and ")}.
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 group-hover:text-zinc-950 transition-colors">
                  View {c.name} comparisons →
                </span>
              </a>
            )
          })}
        </div>
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white px-6 py-8 shadow-sm sm:px-10">
        <h2 className="mb-6 text-lg font-semibold text-zinc-950 sm:text-xl">Salary Equivalent Comparisons</h2>
        <p className="mb-6 text-sm leading-6 text-zinc-500">
          See how a Software Engineer salary in one country converts to another. All figures based on average annual salaries.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { from: "us", to: "uk", href: "/comparisons/software-engineer-us-vs-uk" },
            { from: "us", to: "au", href: "/comparisons/software-engineer-us-vs-australia" },
            { from: "us", to: "ca", href: "/comparisons/software-engineer-us-vs-canada" },
            { from: "uk", to: "au", href: "/comparisons/software-engineer-uk-vs-australia" },
            { from: "ca", to: "au", href: "/ca/comparisons/salary/ca-vs-au" },
            { from: "in", to: "sg", href: "/comparisons/software-engineer-india-vs-singapore" },
          ].map((pair) => {
            const fromSlug = pair.from
            const toSlug = pair.to
            const fromCurr = slugToCurrency(fromSlug)
            const toCurr = slugToCurrency(toSlug)
            const se = professions.find((p) => p.id === "software-engineer")!
            const fromSalary = se.salaries[fromSlug]?.average ?? 0
            const converted = convertSalary(fromSalary, fromCurr, toCurr)
            const convertedEur = convertSalary(fromSalary, fromCurr, "EUR")
            return (
              <div
                key={`${fromSlug}-${toSlug}`}
                className="card-hover rounded-xl border border-zinc-200 bg-zinc-50 p-5"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1.5">
                    <CountryFlag slug={fromSlug} size="md" />
                    <CountryFlag slug={toSlug} size="md" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-950">
                      {fromSlug === "us" ? "USA" : fromSlug === "uk" ? "UK" : fromSlug === "au" ? "Australia" : fromSlug === "ca" ? "Canada" : fromSlug === "sg" ? "Singapore" : fromSlug.toUpperCase()} → {toSlug === "us" ? "USA" : toSlug === "uk" ? "UK" : toSlug === "au" ? "Australia" : toSlug === "ca" ? "Canada" : toSlug === "sg" ? "Singapore" : toSlug.toUpperCase()}
                    </p>
                    <p className="text-xs text-zinc-500">Software Engineer</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-500">Original</span>
                    <span className="font-semibold text-zinc-950">{formatSalary(fromSalary, fromCurr, { showCode: true })}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-500">Converted</span>
                    <span className="font-medium text-zinc-700">{formatSalary(converted, toCurr, { showCode: true })}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-500">EUR Equivalent</span>
                    <span className="font-medium text-zinc-700">{formatSalary(convertedEur, "EUR", { showCode: true })}</span>
                  </div>
                </div>
                <a
                  href={pair.href}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-800 transition-colors"
                >
                  Full comparison →
                </a>
              </div>
            )
          })}
        </div>
      </section>

      <section className="min-w-0 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-6 sm:px-10 sm:py-8">
        <h2 className="mb-6 text-lg font-semibold text-zinc-950 sm:text-xl">Salary Comparison by Profession</h2>
        <p className="mb-6 text-sm leading-6 text-zinc-500">Annual average salaries across major economies for key professions (in local currency).</p>
        <div className="max-w-full overflow-x-auto -mx-2 px-2">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200">
                <th className="text-left py-3 pr-4 font-semibold text-zinc-950">Profession</th>
                {countries.map((c) => (
                  <th key={c.slug} className="text-right px-3 py-3 font-semibold text-zinc-950 whitespace-nowrap">
                    <span className="inline-flex items-center justify-end gap-1.5">
                      <CountryFlag slug={c.slug} size="sm" />
                      {c.name}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {topProfessions.map((id) => {
                const p = professionMap[id]
                if (!p) return null
                return (
                  <tr key={id} className="hover:bg-white/80 transition-colors">
                    <td className="py-3 pr-4 font-medium text-zinc-950">
                      <a href={`/us/salary/${p.slug}`} className="hover:text-emerald-700 transition-colors">{p.name}</a>
                    </td>
                    {countries.map((c) => {
                      const salaryData = p.salaries[c.slug]
                      const val = salaryData?.average
                      return (
                        <td key={c.slug} className="px-3 py-3 text-right text-zinc-600 tabular-nums">
                          {val
                            ? formatSalaryBySlug(val, c.slug, { compact: val >= 100000 })
                            : "—"}
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-zinc-500">Data sourced from government labor statistics and industry surveys. All figures are annual averages.</p>
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white px-6 py-8 shadow-sm sm:px-10">
        <h2 className="mb-2 text-lg font-semibold text-zinc-950 sm:text-xl">City Comparisons &amp; Corridor Guides</h2>
        <p className="mb-6 text-sm leading-6 text-zinc-500">
          Deep-dive take-home pay after rent and real international money transfer costs.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: "London vs New York (SWE)", href: "/comparisons/london-vs-new-york-software-engineer" },
            { label: "Toronto vs Sydney (SWE)", href: "/comparisons/toronto-vs-sydney-software-engineer" },
            { label: "Singapore vs Bengaluru (SWE)", href: "/comparisons/singapore-vs-bengaluru-software-engineer" },
            { label: "Send Money: UK → India", href: "/uk/guides/send-money-uk-to-india" },
            { label: "Send Money: US → India", href: "/us/guides/send-money-us-to-india" },
            { label: "Send Money: Australia → India", href: "/au/guides/send-money-au-to-india" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium text-zinc-900 hover:border-emerald-300 hover:bg-emerald-50/50 transition-colors"
            >
              {item.label} →
            </a>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white px-6 py-8 shadow-sm sm:px-10">
        <h2 className="mb-6 text-lg font-semibold text-zinc-950 sm:text-xl">Quick Country Facts</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((c) => (
            <div key={c.slug} className="rounded-lg border border-zinc-100 bg-zinc-50 p-4">
              <div className="flex items-center gap-2 mb-2">
                <CountryFlag slug={c.slug} size="md" />
                <span className="font-semibold text-sm text-zinc-950">{c.name}</span>
              </div>
              <ul className="space-y-1 text-xs text-zinc-500">
                <li>Currency: {c.currencyCode} ({c.currencySymbol})</li>
                <li>Tax Authority: {c.taxAuthorityAbbr}</li>
              </ul>
              <a href={`/${c.slug}`} className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-zinc-600 hover:text-zinc-950 transition-colors">
                Browse {c.name} →
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
    </Shell>
  )
}
