import type { Metadata } from "next"
import Link from "next/link"
import { Shell } from "@/components/shell"
import { HeaderNew } from "@/components/homepage/header-new"
import { FooterNew } from "@/components/homepage/footer-new"
import { SITE_URL } from "@/lib/seo/constants"

const PAGE_URL = `${SITE_URL}/comparisons/singapore-vs-bengaluru-software-engineer`

export const metadata: Metadata = {
  title: "Singapore vs Bengaluru Software Engineer Salary (2026): After Tax & Rent",
  description:
    "Side-by-side 2026 comparison of Software Engineer pay in Singapore vs Bengaluru: gross base salary, low IRAS income tax vs India New Regime, 1BR rent, and net savings.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Singapore vs Bengaluru Software Engineer Salary (2026): After Tax & Rent",
    description:
      "Compare realistic Singapore vs Bengaluru Software Engineer take-home pay, taxes, and central 1-bedroom rent.",
    url: PAGE_URL,
    siteName: "Olikit",
    type: "article",
  },
  robots: { index: true, follow: true },
}

const ROWS = [
  { metric: "Indicative Gross Base", sg: "S$96,000 (~$73,784)", blr: "₹22,00,000 (~$23,707)" },
  { metric: "National Income Tax", sg: "~S$5,190 (~$3,989)", blr: "~₹3,45,000 (~$3,718)" },
  { metric: "Mandatory Contribution (CPF / Cess)", sg: "S$0 (EP holders) / S$19,200 (SC/PR)", blr: "~₹13,800 (~$149)" },
  { metric: "Est. Annual Take-Home (EP / cash)", sg: "~S$90,810 (~$69,795)", blr: "~₹18,41,200 (~$19,840)" },
  { metric: "Est. 1BR Rent (Annual, central/tech hub)", sg: "~S$36,000 (S$3,000/mo)", blr: "~₹4,20,000 (₹35,000/mo)" },
  { metric: "Est. Left After Tax & Rent", sg: "~$42,126", blr: "~$15,314" },
]

export default function SingaporeVsBengaluruPage() {
  return (
    <Shell bare customHeader={<HeaderNew />} customFooter={<FooterNew />}>
      <main className="mx-auto max-w-4xl px-6 py-12 text-zinc-900">
        <nav className="mb-6 text-xs text-zinc-500">
          <Link href="/" className="hover:underline">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/comparisons" className="hover:underline">Comparisons</Link>
          <span className="mx-2">/</span>
          <span className="text-zinc-800">Singapore vs Bengaluru</span>
        </nav>

        <header className="border-b border-zinc-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            City Comparison · Updated Dec 2026
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Singapore vs Bengaluru: Software Engineer Salary After Tax &amp; Rent (2026)
          </h1>
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm leading-relaxed text-zinc-800">
            <strong>Key takeaway:</strong> Singapore&apos;s low income tax and higher USD-equivalent
            pay leave roughly <strong>$42,100/year after tax and rent</strong> for an Employment
            Pass holder — nearly <strong>2.7×</strong> Bengaluru&apos;s raw USD surplus (~$15,300),
            though Bengaluru remains far stronger for domestic purchasing power and family proximity.
          </div>
        </header>

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Side-by-Side Breakdown</h2>
          <p className="mt-2 text-xs text-zinc-500">
            Converted using ECB 2026-12-22 reference rates (1 USD = 1.3011 SGD; 1 USD = 92.8 INR).
            Note: Singapore Employment Pass (EP) holders are exempt from employee CPF (20%).
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Metric</th>
                  <th className="px-4 py-3 font-semibold">Singapore (SGD / USD)</th>
                  <th className="px-4 py-3 font-semibold">Bengaluru (INR / USD)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {ROWS.map((r) => (
                  <tr key={r.metric} className="hover:bg-zinc-50">
                    <td className="px-4 py-3 font-medium text-zinc-900">{r.metric}</td>
                    <td className="px-4 py-3 tabular-nums text-zinc-800">{r.sg}</td>
                    <td className="px-4 py-3 tabular-nums text-zinc-800">{r.blr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-5 text-sm leading-relaxed text-zinc-700">
            <h3 className="font-semibold text-zinc-900">When Singapore Wins</h3>
            <p className="mt-2">
              Saving in a strong currency (SGD), ultra-low effective income tax rates, global travel
              connectivity, and strong APAC headquarters presence.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 text-sm leading-relaxed text-zinc-700">
            <h3 className="font-semibold text-zinc-900">When Bengaluru Wins</h3>
            <p className="mt-2">
              Much lower rent and everyday services, massive startup/GCC engineering scale, and
              higher domestic savings rate for senior/staff engineers on top-tier packages.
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
            <Link href="/comparisons/software-engineer-india-vs-singapore" className="underline">
              India vs Singapore country view
            </Link>{" "}
            ·{" "}
            <Link href="/comparisons/london-vs-new-york-software-engineer" className="underline">
              London vs New York
            </Link>
          </p>
        </footer>
      </main>
    </Shell>
  )
}
