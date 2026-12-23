import type { Metadata } from "next"
import Link from "next/link"
import { Shell } from "@/components/shell"
import { HeaderNew } from "@/components/homepage/header-new"
import { FooterNew } from "@/components/homepage/footer-new"
import { SITE_URL } from "@/lib/seo/constants"

const PAGE_URL = `${SITE_URL}/comparisons/london-vs-new-york-software-engineer`

export const metadata: Metadata = {
  title: "London vs New York Software Engineer Salary (2026): After Tax & Rent",
  description:
    "Side-by-side 2026 comparison of Software Engineer pay in New York vs London: gross base salary, national income tax + FICA / NI, estimated 1BR rent, and net savings.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "London vs New York Software Engineer Salary (2026): After Tax & Rent",
    description:
      "Compare realistic New York vs London Software Engineer take-home pay, payroll deductions, and 1-bedroom city-center rent.",
    url: PAGE_URL,
    siteName: "Olikit",
    type: "article",
  },
  robots: { index: true, follow: true },
}

const ROWS = [
  { metric: "Indicative Gross Base", nyc: "$165,000", london: "£82,000 (~$104,843)" },
  { metric: "National Income Tax", nyc: "~$32,684", london: "~£20,232 (~$25,868)" },
  { metric: "Payroll / Social (FICA vs NI)", nyc: "~$12,623", london: "~£3,651 (~$4,668)" },
  { metric: "Est. Annual Take-Home (pre-state tax)", nyc: "~$119,693", london: "~£58,117 (~$74,307)" },
  { metric: "Est. 1BR Rent (Annual, central/zone 1-2)", nyc: "~$45,600 ($3,800/mo)", london: "~£26,400 (~$33,754)" },
  { metric: "Est. Left After Tax & Rent", nyc: "~$74,093", london: "~$40,553" },
]

export default function LondonVsNewYorkPage() {
  return (
    <Shell bare customHeader={<HeaderNew />} customFooter={<FooterNew />}>
      <main className="mx-auto max-w-4xl px-6 py-12 text-zinc-900">
        <nav className="mb-6 text-xs text-zinc-500">
          <Link href="/" className="hover:underline">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/comparisons" className="hover:underline">Comparisons</Link>
          <span className="mx-2">/</span>
          <span className="text-zinc-800">London vs New York</span>
        </nav>

        <header className="border-b border-zinc-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            City Comparison · Updated Dec 2026
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            London vs New York: Software Engineer Salary After Tax &amp; Rent (2026)
          </h1>
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm leading-relaxed text-zinc-800">
            <strong>Key takeaway:</strong> Even though New York rent is higher (~$3,800/mo vs
            ~£2,200/mo in London), typical NYC software engineer cash pay leaves roughly{" "}
            <strong>$33,500 more per year after national tax, payroll deductions, and rent</strong>{" "}
            (before NY state/city taxes and equity).
          </div>
        </header>

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Side-by-Side Breakdown</h2>
          <p className="mt-2 text-xs text-zinc-500">
            GBP converted at ECB 2026-12-22 reference rate (1 USD = 0.78212 GBP). New York figures
            reflect federal tax + FICA only; subtract NY State + NYC local tax (~$14k–$16k) for a
            full resident net figure.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Metric</th>
                  <th className="px-4 py-3 font-semibold">New York (USD)</th>
                  <th className="px-4 py-3 font-semibold">London (GBP / USD)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {ROWS.map((r) => (
                  <tr key={r.metric} className="hover:bg-zinc-50">
                    <td className="px-4 py-3 font-medium text-zinc-900">{r.metric}</td>
                    <td className="px-4 py-3 tabular-nums text-zinc-800">{r.nyc}</td>
                    <td className="px-4 py-3 tabular-nums text-zinc-800">{r.london}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-5 text-sm leading-relaxed text-zinc-700">
            <h3 className="font-semibold text-zinc-900">When New York Wins</h3>
            <p className="mt-2">
              Higher cash ceilings, significantly larger RSU/equity grants in big tech and fintech,
              and faster long-term wealth accumulation if you keep housing costs disciplined.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 text-sm leading-relaxed text-zinc-700">
            <h3 className="font-semibold text-zinc-900">When London Wins</h3>
            <p className="mt-2">
              NHS healthcare coverage (no US deductible/premium surprises), more statutory paid
              leave (28+ days vs typical 15–20), and lower everyday out-of-pocket costs for families.
            </p>
          </div>
        </section>

        <footer className="mt-12 rounded-xl border border-zinc-200 bg-zinc-50 p-5 text-xs leading-relaxed text-zinc-600">
          <p>
            <strong>Compare more:</strong> Try our interactive{" "}
            <Link href="/compare?role=software-engineer" className="underline">
              7-country Software Engineer salary calculator
            </Link>{" "}
            or read the{" "}
            <Link href="/comparisons/software-engineer-us-vs-uk" className="underline">
              full US vs UK Software Engineer comparison
            </Link>
            .
          </p>
        </footer>
      </main>
    </Shell>
  )
}
