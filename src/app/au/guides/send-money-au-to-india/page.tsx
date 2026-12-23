import type { Metadata } from "next"
import Link from "next/link"
import { Shell } from "@/components/shell"
import { HeaderNew } from "@/components/homepage/header-new"
import { FooterNew } from "@/components/homepage/footer-new"
import { TransferSavingsCalculator } from "@/components/transfer-savings-calculator"
import { SITE_URL } from "@/lib/seo/constants"

const PAGE_URL = `${SITE_URL}/au/guides/send-money-au-to-india`
const AUD_TO_INR_ECB = 60.28 // Derived from ECB 2026-12-22 (92.8 / 1.5396)

export const metadata: Metadata = {
  title: "Send Money from Australia to India (2026): Fees, Rates & A$1,000 Example",
  description:
    "Compare the cheapest ways to send AUD from Australia to India (INR) in 2026. Interactive savings calculator, Wise vs Remitly vs OFX vs Big Four banks, PayID/Osko, and AUSTRAC/FEMA rules.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Send Money from Australia to India (2026): Fees, Rates & A$1,000 Example",
    description:
      "Real AUD → INR cost breakdown using ECB 2026-12-22 reference rates, PayID/Osko funding, IMPS/UPI payouts, and AUSTRAC/FEMA notes.",
    url: PAGE_URL,
    siteName: "Olikit",
    type: "article",
  },
  robots: { index: true, follow: true },
}

const PROVIDERS = [
  {
    name: "Wise",
    feeModel: "~0.55%–0.70% transparent fee (PayID/bank)",
    fxRate: "Mid-market (0% markup)",
    bestFor: "Best overall transparency for A$500–A$10,000",
    cost1000Aud: 7,
    cost5000Aud: 32,
  },
  {
    name: "Remitly",
    feeModel: "A$0–A$3.99 (Economy / Express)",
    fxRate: "~0.4%–1.0% spread (varies by promo)",
    bestFor: "Fast UPI/bank deposits & first-time promos",
    cost1000Aud: 10,
    cost5000Aud: 44,
  },
  {
    name: "OFX",
    feeModel: "A$0 transfer fee",
    fxRate: "~0.4%–0.9% spread (tighter above A$10k)",
    bestFor: "Large property, tuition, or NRE transfers (A$10k+)",
    cost1000Aud: 9,
    cost5000Aud: 36,
  },
  {
    name: "Australian Big Four Bank",
    feeModel: "A$0–A$30 international transfer fee",
    fxRate: "~3.0%–4.0% hidden markup",
    bestFor: "Avoid for everyday transfers unless rate is negotiated",
    cost1000Aud: 50,
    cost5000Aud: 205,
  },
]

const FAQS = [
  {
    question: "What is the cheapest way to send A$1,000 from Australia to India?",
    answer:
      "Funding a transfer via PayID or Osko through Wise, Remitly, or OFX is consistently cheaper than Australia's Big Four banks. At the ECB 2026-12-22 reference rate (A$1 ≈ ₹60.28), a specialist transfer typically costs A$7–A$10 total compared with roughly A$50 in exchange-rate markup and fees at a traditional bank.",
  },
  {
    question: "How do I check if a money transfer service is regulated in Australia?",
    answer:
      "Confirm the provider is registered with AUSTRAC (Australian Transaction Reports and Analysis Centre) as an independent remittance dealer and holds an Australian Financial Services Licence (AFSL) where applicable.",
  },
  {
    question: "Does sending AUD to India trigger India's TCS tax?",
    answer:
      "No. India's Tax Collected at Source (TCS) under the Liberalised Remittance Scheme (LRS) only applies to outbound remittances sent from India abroad—not inbound transfers from Australia to India.",
  },
]

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
}

export default function SendMoneyAuToIndiaPage() {
  return (
    <Shell bare customHeader={<HeaderNew />} customFooter={<FooterNew />}>
      <main className="mx-auto max-w-4xl px-6 py-12 text-zinc-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />

        <nav className="mb-6 text-xs text-zinc-500">
          <Link href="/" className="hover:underline">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/au" className="hover:underline">Australia</Link>
          <span className="mx-2">/</span>
          <Link href="/au/guides/best-money-transfer-services" className="hover:underline">
            Money Transfer Guides
          </Link>
          <span className="mx-2">/</span>
          <span className="text-zinc-800">Australia to India</span>
        </nav>

        <header className="border-b border-zinc-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Corridor Guide · Updated Dec 2026
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Send Money from Australia to India (2026): Real Fees &amp; A$1,000 Example
          </h1>
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm leading-relaxed text-zinc-800">
            <strong>Short answer:</strong> Using the ECB 2026-12-22 reference rate (
            <strong>A$1 ≈ ₹{AUD_TO_INR_ECB.toFixed(2)}</strong>), sending{" "}
            <strong>A$1,000</strong> via a PayID-funded specialist like Wise or Remitly typically
            costs <strong>A$7–A$10</strong> total, compared with roughly <strong>A$50</strong> at
            an Australian Big Four bank.
          </div>
        </header>

        <TransferSavingsCalculator
          currencySymbol="A$"
          currencyCode="AUD"
          midMarketRate={AUD_TO_INR_ECB}
          rateAsOf="2026-12-22"
          defaultAmount={1000}
          specialistFeePct={0.62}
          bankMarkupPct={3.5}
          bankFixedFee={15}
        />

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Provider Comparison (AUD → INR)</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Provider</th>
                  <th className="px-4 py-3 font-semibold">Fee Model</th>
                  <th className="px-4 py-3 font-semibold">FX Rate</th>
                  <th className="px-4 py-3 font-semibold">Est. Cost (A$1k)</th>
                  <th className="px-4 py-3 font-semibold">Est. Cost (A$5k)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {PROVIDERS.map((p) => (
                  <tr key={p.name} className="hover:bg-zinc-50">
                    <td className="px-4 py-3 font-medium text-zinc-900">
                      {p.name}
                      <div className="text-xs font-normal text-zinc-500">{p.bestFor}</div>
                    </td>
                    <td className="px-4 py-3 text-zinc-700">{p.feeModel}</td>
                    <td className="px-4 py-3 text-zinc-700">{p.fxRate}</td>
                    <td className="px-4 py-3 tabular-nums font-medium text-zinc-900">
                      ~A${p.cost1000Aud}
                    </td>
                    <td className="px-4 py-3 tabular-nums font-medium text-zinc-900">
                      ~A${p.cost5000Aud}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-5 text-sm leading-relaxed text-zinc-700">
            <h3 className="font-semibold text-zinc-900">Australia → India Payment Rails</h3>
            <p className="mt-2">
              Use <strong>PayID / Osko</strong> on the Australian side for near-instant, zero-fee
              funding instead of debit/credit cards. On the Indian side, specialist providers settle
              via local <strong>IMPS, NEFT, or UPI</strong> rails.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 text-sm leading-relaxed text-zinc-700">
            <h3 className="font-semibold text-zinc-900">AUSTRAC &amp; FEMA Compliance</h3>
            <p className="mt-2">
              Verify your provider is registered with <strong>AUSTRAC</strong>. Select the correct{" "}
              <strong>FEMA purpose code</strong> (family maintenance, education, or NRE transfer) to
              ensure smooth INR settlement in India.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-zinc-900">Frequently Asked Questions</h2>
          <div className="mt-4 space-y-4">
            {FAQS.map((f) => (
              <div key={f.question} className="rounded-xl border border-zinc-200 bg-white p-5">
                <h3 className="font-semibold text-zinc-900 text-sm">{f.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-12 rounded-xl border border-zinc-200 bg-zinc-50 p-5 text-xs leading-relaxed text-zinc-600">
          <p>
            <strong>Sources:</strong> ECB <strong>2026-12-22</strong> reference rates (USD→AUD
            1.5396, USD→INR 92.8). Also see our{" "}
            <Link href="/uk/guides/send-money-uk-to-india" className="underline">UK → India</Link>{" "}
            and <Link href="/us/guides/send-money-us-to-india" className="underline">US → India</Link>{" "}
            guides, or compare{" "}
            <Link href="/compare" className="underline">Australia vs India salaries</Link>.
          </p>
        </footer>
      </main>
    </Shell>
  )
}
