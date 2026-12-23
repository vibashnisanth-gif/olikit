import type { Metadata } from "next"
import Link from "next/link"
import { Shell } from "@/components/shell"
import { HeaderNew } from "@/components/homepage/header-new"
import { FooterNew } from "@/components/homepage/footer-new"
import { TransferSavingsCalculator } from "@/components/transfer-savings-calculator"
import { SITE_URL } from "@/lib/seo/constants"

const PAGE_URL = `${SITE_URL}/us/guides/send-money-us-to-india`
const USD_TO_INR_ECB = 92.8 // ECB 2026-12-22 reference rate

export const metadata: Metadata = {
  title: "Send Money from US to India (2026): Fees, Rates & $1,000 Example",
  description:
    "Compare the cheapest ways to send USD from the United States to India (INR) in 2026. Worked $1,000 and $5,000 examples, Wise vs Remitly vs Xoom vs US banks, ACH vs wire, and IRS/FEMA rules.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Send Money from US to India (2026): Fees, Rates & $1,000 Example",
    description:
      "Real USD → INR cost breakdown using ECB 2026-12-22 reference rates, ACH vs wire funding, IMPS/UPI payouts, and IRS/FEMA notes.",
    url: PAGE_URL,
    siteName: "Olikit",
    type: "article",
  },
  robots: { index: true, follow: true },
}

const PROVIDERS = [
  {
    name: "Wise",
    feeModel: "~0.55%–0.70% transparent fee (ACH)",
    fxRate: "Mid-market (0% markup)",
    speed: "Minutes to 1–2 business days",
    bestFor: "Best overall transparency for $500–$10,000",
    cost1000Usd: 7,
    cost5000Usd: 33,
  },
  {
    name: "Remitly",
    feeModel: "$0–$3.99 (Economy ACH / Express)",
    fxRate: "~0.3%–1.0% spread (varies by promo)",
    speed: "Minutes (Express) or 3–5 days (Economy)",
    bestFor: "Fast UPI/bank deposits & first-time promos",
    cost1000Usd: 10,
    cost5000Usd: 45,
  },
  {
    name: "Xoom (PayPal)",
    feeModel: "$0 above promo threshold / small fixed fee",
    fxRate: "~1.2%–2.2% markup",
    speed: "Minutes to 1 business day",
    bestFor: "Convenience if paying directly via PayPal",
    cost1000Usd: 18,
    cost5000Usd: 80,
  },
  {
    name: "OFX",
    feeModel: "$0 transfer fee",
    fxRate: "~0.4%–0.9% spread (tighter above $10k)",
    speed: "1–3 business days",
    bestFor: "Large property, tuition, or NRE transfers ($10k+)",
    cost1000Usd: 9,
    cost5000Usd: 38,
  },
  {
    name: "US Major Bank Wire",
    feeModel: "$30–$50 outgoing wire (+ intermediary fees)",
    fxRate: "~2.5%–3.5% hidden markup",
    speed: "3–5 business days (SWIFT)",
    bestFor: "Avoid for everyday transfers unless rate is negotiated",
    cost1000Usd: 65,
    cost5000Usd: 190,
  },
]

const FAQS = [
  {
    question: "What is the cheapest way to send $1,000 from the US to India?",
    answer:
      "Funding an ACH bank transfer through Wise, Remitly (Economy), or OFX is typically the cheapest option. At the ECB 2026-12-22 reference rate ($1 = ₹92.80), a specialist transfer usually costs $7–$10 total compared with roughly $65 in wire fees and hidden FX markup at a traditional US bank.",
  },
  {
    question: "Do I have to report money sent from the US to family in India to the IRS?",
    answer:
      "If you send gifts totaling more than the annual IRS gift tax exclusion per recipient ($19,000 in 2025/2026) in a calendar year, you must file IRS Form 709—even though you usually owe no federal gift tax unless you exceed the lifetime exemption. Transfers to your own NRE/NRO account are not gifts, but foreign accounts over $10,000 combined require annual FBAR (FinCEN 114) filing.",
  },
  {
    question: "Should I fund my transfer with ACH, debit card, or wire?",
    answer:
      "ACH bank transfer is almost always the cheapest method. Debit cards are faster for small urgent amounts but carry extra processing fees. Outgoing US bank wires typically cost $30–$50 upfront and rarely save money unless you are moving very large sums through a negotiated FX desk.",
  },
  {
    question: "Does India charge TCS on USD sent from the US to India?",
    answer:
      "No. India's Tax Collected at Source (TCS) under the Liberalised Remittance Scheme (LRS) only applies to outbound remittances sent from India abroad, not inbound transfers from the United States to India.",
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

export default function SendMoneyUsToIndiaPage() {
  const receive1000Mid = Math.round(1000 * USD_TO_INR_ECB).toLocaleString("en-IN")
  const receive5000Mid = Math.round(5000 * USD_TO_INR_ECB).toLocaleString("en-IN")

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
          <Link href="/us" className="hover:underline">United States</Link>
          <span className="mx-2">/</span>
          <Link href="/us/guides/best-money-transfer-services" className="hover:underline">
            Money Transfer Guides
          </Link>
          <span className="mx-2">/</span>
          <span className="text-zinc-800">US to India</span>
        </nav>

        <header className="border-b border-zinc-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Corridor Guide · Updated Dec 2026
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Send Money from the US to India (2026): Real Fees, Rates &amp; $1,000 Example
          </h1>
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm leading-relaxed text-zinc-800">
            <strong>Short answer:</strong> Using the ECB 2026-12-22 reference rate (
            <strong>$1 = ₹{USD_TO_INR_ECB.toFixed(2)}</strong>), sending <strong>$1,000</strong> via
            an ACH-funded specialist like Wise or Remitly typically costs <strong>$7–$10</strong>{" "}
            total, compared with roughly <strong>$65</strong> at a major US bank using SWIFT wire.
            Always compare the final <strong>INR received</strong>, not just “$0 transfer fee”
            banners.
          </div>
        </header>

        <TransferSavingsCalculator
          currencySymbol="$"
          currencyCode="USD"
          midMarketRate={USD_TO_INR_ECB}
          rateAsOf="2026-12-22"
          defaultAmount={1000}
          specialistFeePct={0.65}
          bankMarkupPct={3.0}
          bankFixedFee={35}
        />

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Provider Comparison (USD → INR)</h2>
          <p className="mt-2 text-sm text-zinc-600">
            Indicative 2026 cost ranges for ACH bank-funded transfers to an Indian bank account.
            Live quotes vary by promo eligibility, funding method, and transfer speed.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Provider</th>
                  <th className="px-4 py-3 font-semibold">Fee Model</th>
                  <th className="px-4 py-3 font-semibold">FX Rate</th>
                  <th className="px-4 py-3 font-semibold">Est. Cost ($1k)</th>
                  <th className="px-4 py-3 font-semibold">Est. Cost ($5k)</th>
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
                      ~${p.cost1000Usd}
                    </td>
                    <td className="px-4 py-3 tabular-nums font-medium text-zinc-900">
                      ~${p.cost5000Usd}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10 space-y-3 text-sm leading-relaxed text-zinc-700">
          <h2 className="text-xl font-semibold text-zinc-900">
            Worked Example: $1,000 and $5,000 (ECB 2026-12-22)
          </h2>
          <p>
            At the mid-market reference rate of <strong>$1 = ₹{USD_TO_INR_ECB.toFixed(2)}</strong>{" "}
            (zero markup, zero fee):
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong>$1,000</strong> mid-market value = <strong>₹{receive1000Mid}</strong>. A
              specialist costing ~$7 leaves roughly{" "}
              <strong>₹{Math.round(993 * USD_TO_INR_ECB).toLocaleString("en-IN")}</strong> vs. ~
              <strong>₹{Math.round(935 * USD_TO_INR_ECB).toLocaleString("en-IN")}</strong> from a
              US bank losing ~$65 to wire fees and spread.
            </li>
            <li>
              <strong>$5,000</strong> mid-market value = <strong>₹{receive5000Mid}</strong>. A
              specialist costing ~$33 saves roughly <strong>$157</strong> (~₹14,570) compared with a
              traditional bank wire losing ~$190.
            </li>
          </ul>
        </section>

        <section className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-5 text-sm leading-relaxed text-zinc-700">
            <h3 className="font-semibold text-zinc-900">US → India Payment Rails</h3>
            <p className="mt-2">
              Use <strong>ACH bank debit</strong> on the US side to keep fees low; avoid credit
              cards, which trigger cash-advance fees. In India, specialist providers settle via{" "}
              <strong>IMPS, NEFT, or UPI</strong>—avoiding slow SWIFT correspondent bank deductions.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 text-sm leading-relaxed text-zinc-700">
            <h3 className="font-semibold text-zinc-900">Regulation, IRS &amp; FEMA</h3>
            <p className="mt-2">
              Verify your provider is registered with <strong>FinCEN</strong> and holds state money
              transmitter licenses. Select the right <strong>FEMA purpose code</strong> (family
              maintenance, education, or NRE transfer) and keep track of{" "}
              <strong>FBAR (FinCEN 114)</strong> if your combined foreign accounts exceed $10,000.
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
            <strong>Sources &amp; methodology:</strong> Reference exchange rate from European
            Central Bank (ECB) data as of <strong>2026-12-22</strong> (USD→INR 92.8). Cost
            estimates are directional benchmarks; always confirm the live INR quote before sending.
            See our <Link href="/editorial-policy" className="underline">Editorial Policy</Link>,{" "}
            <Link href="/uk/guides/send-money-uk-to-india" className="underline">
              UK → India corridor guide
            </Link>
            , or <Link href="/compare" className="underline">US vs India take-home salaries</Link>.
          </p>
        </footer>
      </main>
    </Shell>
  )
}
