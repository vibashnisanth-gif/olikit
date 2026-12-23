import type { Metadata } from "next"
import Link from "next/link"
import { Shell } from "@/components/shell"
import { HeaderNew } from "@/components/homepage/header-new"
import { FooterNew } from "@/components/homepage/footer-new"
import { SITE_URL } from "@/lib/seo/constants"

const PAGE_URL = `${SITE_URL}/updates`

export const metadata: Metadata = {
  title: "Policy, Tax & FX Briefings (2026)",
  description:
    "Focused updates on global tax brackets, payroll contributions, ECB exchange rates, and salary benchmarks across the US, UK, Australia, Canada, New Zealand, Singapore, and India.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Policy, Tax & FX Briefings (2026)",
    description:
      "Evergreen updates covering tax/payroll changes, FX remittance snapshots, and salary benchmarks — tied directly to Olikit's interactive calculators.",
    url: PAGE_URL,
    siteName: "Olikit",
    type: "website",
  },
  robots: { index: true, follow: true },
}

const BRIEFINGS = [
  {
    date: "Dec 22, 2026",
    tag: "FX & Remittances",
    title: "December 2026 Exchange Rate Snapshot: GBP, USD & AUD → INR",
    summary:
      "ECB reference rates show £1 ≈ ₹118.65, $1 = ₹92.80, and A$1 ≈ ₹60.28. Across a £5,000 / $5,000 / A$5,000 transfer, bank FX markups (3–3.5%) still cost roughly 5×–6× more than transparent specialist providers.",
    points: [
      "USD → GBP: 0.78212 | USD → AUD: 1.5396 | USD → CAD: 1.4355",
      "USD → SGD: 1.3011 | USD → NZD: 1.8587 | USD → INR: 92.80",
      "Inbound UK/US/AU → India transfers do not trigger India's outbound LRS TCS tax.",
    ],
    ctaLabel: "Calculate your transfer savings →",
    ctaHref: "/uk/guides/send-money-uk-to-india",
  },
  {
    date: "Dec 2026",
    tag: "Tax & Payroll",
    title: "Mandatory Payroll Contributions Now Included Across All 7 Countries",
    summary:
      "Comparing headline income tax brackets alone hides major take-home differences. Olikit's calculators now model employee payroll and social contributions alongside national income tax.",
    points: [
      "US: FICA (6.2% Social Security up to $176,100 + 1.45% Medicare, +0.9% over $200k)",
      "UK: Class 1 National Insurance (8% £12,570–£50,270; 2% above) | AU: 2% Medicare Levy",
      "CA: CPP (5.95%) + EI (1.64%) | NZ: ACC (1.67%) | SG: Employee CPF (20% up to S$96k) | IN: 4% Cess",
    ],
    ctaLabel: "Compare two offers after tax & payroll →",
    ctaHref: "/compare#custom-offer-mode",
  },
  {
    date: "Dec 2026",
    tag: "Salary Data",
    title: "12 Core US Occupations Updated to Published BLS Median Annual Wages",
    summary:
      "We replaced rounded directional estimates for 12 high-volume US professions with published U.S. Bureau of Labor Statistics (BLS) median annual wages, including Software Developers ($135,980), Data Scientists ($120,230), and Registered Nurses ($97,550).",
    points: [
      "InfoSec Analysts: $129,180 | Mechanical Engineers: $104,110 | Financial Analysts: $103,570",
      "Project Mgmt Specialists: $102,320 | Accountants & Auditors: $83,680 | Electricians: $63,190",
      "All figures are clearly distinguished from directional non-US benchmarks.",
    ],
    ctaLabel: "Explore 7-country salary benchmarks →",
    ctaHref: "/compare",
  },
]

export default function UpdatesPage() {
  return (
    <Shell bare customHeader={<HeaderNew />} customFooter={<FooterNew />}>
      <main className="mx-auto max-w-4xl px-6 py-12 text-zinc-900">
        <nav className="mb-6 text-xs text-zinc-500">
          <Link href="/" className="hover:underline">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-zinc-800">Briefings &amp; Updates</span>
        </nav>

        <header className="border-b border-zinc-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Data Briefings
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Tax, Payroll, FX &amp; Salary Updates
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600">
            Focused, periodic briefings on changes that directly affect take-home pay, purchasing
            power, and international money transfers — no daily noise or rewritten headlines.
          </p>
        </header>

        <div className="mt-8 space-y-6">
          {BRIEFINGS.map((b) => (
            <article
              key={b.title}
              className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-medium text-emerald-800 ring-1 ring-emerald-200">
                  {b.tag}
                </span>
                <span className="text-zinc-500">{b.date}</span>
              </div>
              <h2 className="mt-3 text-xl font-semibold text-zinc-950">{b.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{b.summary}</p>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-zinc-700">
                {b.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <div className="mt-5">
                <Link
                  href={b.ctaHref}
                  className="text-sm font-medium text-emerald-700 hover:text-emerald-800 hover:underline"
                >
                  {b.ctaLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
    </Shell>
  )
}
