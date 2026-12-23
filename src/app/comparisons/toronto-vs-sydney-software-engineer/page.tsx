import type { Metadata } from "next"
import Link from "next/link"
import { Shell } from "@/components/shell"
import { HeaderNew } from "@/components/homepage/header-new"
import { FooterNew } from "@/components/homepage/footer-new"
import { SITE_URL } from "@/lib/seo/constants"

const PAGE_URL = `${SITE_URL}/comparisons/toronto-vs-sydney-software-engineer`

export const metadata: Metadata = {
  title: "Toronto vs Sydney Software Engineer Salary (2026): After Tax & Rent",
  description:
    "Side-by-side 2026 comparison of Software Engineer pay in Toronto vs Sydney: gross base salary, national income tax + CPP/EI vs Medicare levy, 1BR rent, and net savings.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Toronto vs Sydney Software Engineer Salary (2026): After Tax & Rent",
    description:
      "Compare realistic Toronto vs Sydney Software Engineer take-home pay, payroll deductions, and 1-bedroom city-center rent.",
    url: PAGE_URL,
    siteName: "Olikit",
    type: "article",
  },
  robots: { index: true, follow: true },
}

const ROWS = [
  { metric: "Indicative Gross Base", toronto: "C$115,000 (~$80,111)", sydney: "A$135,000 (~$87,685)" },
  { metric: "National Income Tax", toronto: "~C$20,515 (~$14,291)", sydney: "~A$31,288 (~$20,322)" },
  { metric: "Payroll / Social (CPP+EI vs Medicare)", toronto: "~C$5,113 (~$3,562)", sydney: "~A$2,700 (~$1,754)" },
  { metric: "Est. Annual Take-Home (pre-provincial tax)", toronto: "~C$89,372 (~$62,258)", sydney: "~A$101,012 (~$65,609)" },
  { metric: "Est. 1BR Rent (Annual, central)", toronto: "~C$30,000 (C$2,500/mo)", sydney: "~A$38,400 (A$3,200/mo)" },
  { metric: "Est. Left After Tax & Rent", toronto: "~$41,359", sydney: "~$40,668" },
]

export default function TorontoVsSydneyPage() {
  return (
    <Shell bare customHeader={<HeaderNew />} customFooter={<FooterNew />}>
      <main className="mx-auto max-w-4xl px-6 py-12 text-zinc-900">
        <nav className="mb-6 text-xs text-zinc-500">
          <Link href="/" className="hover:underline">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/comparisons" className="hover:underline">Comparisons</Link>
          <span className="mx-2">/</span>
          <span className="text-zinc-800">Toronto vs Sydney</span>
        </nav>

        <header className="border-b border-zinc-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            City Comparison · Updated Dec 2026
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Toronto vs Sydney: Software Engineer Salary After Tax &amp; Rent (2026)
          </h1>
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm leading-relaxed text-zinc-800">
            <strong>Key takeaway:</strong> Sydney pays slightly higher gross USD-equivalent base
            salaries (~$87.7k vs ~$80.1k), but higher central rent (~A$3,200/mo) brings net cash
            after national tax, payroll deductions, and rent nearly neck-and-neck (~
            <strong>$40.7k–$41.4k USD</strong> before Ontario provincial tax).
          </div>
        </header>

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Side-by-Side Breakdown</h2>
          <p className="mt-2 text-xs text-zinc-500">
            Converted using ECB 2026-12-22 reference rates (1 USD = 1.4355 CAD; 1 USD = 1.5396 AUD).
            Toronto excludes Ontario provincial income tax (~C$10k–C$12k). Australia excludes
            employer-paid superannuation (12% on top of base).
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Metric</th>
                  <th className="px-4 py-3 font-semibold">Toronto (CAD / USD)</th>
                  <th className="px-4 py-3 font-semibold">Sydney (AUD / USD)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {ROWS.map((r) => (
                  <tr key={r.metric} className="hover:bg-zinc-50">
                    <td className="px-4 py-3 font-medium text-zinc-900">{r.metric}</td>
                    <td className="px-4 py-3 tabular-nums text-zinc-800">{r.toronto}</td>
                    <td className="px-4 py-3 tabular-nums text-zinc-800">{r.sydney}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-5 text-sm leading-relaxed text-zinc-700">
            <h3 className="font-semibold text-zinc-900">When Toronto Wins</h3>
            <p className="mt-2">
              Closer proximity to US tech hubs and remote US-dollar roles, plus easier travel to
              North American headquarters.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 text-sm leading-relaxed text-zinc-700">
            <h3 className="font-semibold text-zinc-900">When Sydney Wins</h3>
            <p className="mt-2">
              No provincial income tax layer, mandatory employer superannuation contributions on top
              of base salary, and milder year-round weather.
            </p>
          </div>
        </section>

        <footer className="mt-12 rounded-xl border border-zinc-200 bg-zinc-50 p-5 text-xs leading-relaxed text-zinc-600">
          <p>
            <strong>Compare more:</strong>{" "}
            <Link href="/compare?role=software-engineer" className="underline">
              7-country Software Engineer calculator
            </Link>{" "}
            ·{" "}
            <Link href="/comparisons/london-vs-new-york-software-engineer" className="underline">
              London vs New York
            </Link>{" "}
            ·{" "}
            <Link href="/au/guides/send-money-au-to-india" className="underline">
              AU → India money transfers
            </Link>
          </p>
        </footer>
      </main>
    </Shell>
  )
}
