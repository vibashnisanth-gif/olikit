import type { Metadata } from "next"
import Link from "next/link"
import { Shell } from "@/components/shell"
import { HeaderNew } from "@/components/homepage/header-new"
import { FooterNew } from "@/components/homepage/footer-new"
import { TransferSavingsCalculator } from "@/components/transfer-savings-calculator"
import { SITE_URL } from "@/lib/seo/constants"

const PAGE_URL = `${SITE_URL}/uk/guides/send-money-uk-to-india`
const GBP_TO_INR_ECB = 118.65 // Derived from ECB 2026-12-22 (92.8 / 0.78212)

export const metadata: Metadata = {
  title: "Send Money from UK to India (2026): Fees, Rates & £1,000 Example",
  description:
    "Compare the cheapest ways to send GBP from the UK to India (INR) in 2026. Worked £1,000 and £5,000 examples, Wise vs Remitly vs Revolut vs UK banks, Faster Payments, IMPS/UPI, and NRE/NRO rules.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Send Money from UK to India (2026): Fees, Rates & £1,000 Example",
    description:
      "Real GBP → INR cost breakdown using ECB 2026-12-22 reference rates, corridor-specific payout rails (IMPS/UPI/NEFT), and FCA/FEMA notes.",
    url: PAGE_URL,
    siteName: "Olikit",
    type: "article",
  },
  robots: { index: true, follow: true },
}

const PROVIDERS = [
  {
    name: "Wise",
    feeModel: "~0.50%–0.65% transparent fee",
    fxRate: "Mid-market (0% markup)",
    speed: "Minutes to 1 business day (IMPS/NEFT)",
    bestFor: "Best overall transparency for £200–£10,000",
    cost1000Gbp: 6,
    cost5000Gbp: 29,
  },
  {
    name: "Remitly",
    feeModel: "£0–£1.99 promotional / low fee",
    fxRate: "~0.3%–1.0% spread (varies by promo)",
    speed: "Minutes (Express) or 3–5 days (Economy)",
    bestFor: "First-time senders & UPI/cash pickup options",
    cost1000Gbp: 9,
    cost5000Gbp: 42,
  },
  {
    name: "Revolut",
    feeModel: "£0 weekday within plan limit; 1% weekend",
    fxRate: "Interbank weekdays; 1% markup weekends",
    speed: "1–3 business days",
    bestFor: "Weekday transfers if you already use Revolut",
    cost1000Gbp: 5,
    cost5000Gbp: 25,
  },
  {
    name: "OFX",
    feeModel: "£0 transfer fee",
    fxRate: "~0.4%–0.9% spread (tighter above £10k)",
    speed: "1–3 business days",
    bestFor: "Large property, tuition, or NRE transfers (£10k+)",
    cost1000Gbp: 9,
    cost5000Gbp: 35,
  },
  {
    name: "UK High-Street Bank",
    feeModel: "£0–£25 SWIFT fee (+ possible intermediary fees)",
    fxRate: "~3.0%–3.5% hidden markup",
    speed: "3–5 business days (SWIFT)",
    bestFor: "Avoid for everyday transfers unless rate is negotiated",
    cost1000Gbp: 45,
    cost5000Gbp: 185,
  },
]

const FAQS = [
  {
    question: "What is the cheapest way to send £1,000 from the UK to India?",
    answer:
      "Specialist providers like Wise, Revolut (on weekdays), or Remitly are consistently cheaper than UK high-street banks. At an indicative ECB reference rate of £1 ≈ ₹118.65, a specialist transfer typically costs £5–£9 total versus roughly £40–£50 in hidden exchange-rate markup and wire fees at a traditional bank.",
  },
  {
    question: "Do I pay TCS when sending money from the UK to India?",
    answer:
      "No. India's Tax Collected at Source (TCS) under the Liberalised Remittance Scheme (LRS) applies to outbound remittances sent from India abroad—not inbound transfers sent from the UK to India.",
  },
  {
    question: "Should I send money to an NRE, NRO, or regular Indian savings account?",
    answer:
      "Send to a resident savings account when supporting family in India. If you are an NRI transferring UK earnings to your own account in India, use an NRE account if you want interest to be tax-free in India and freely repatriable back to the UK; use NRO for India-sourced income (rent, dividends).",
  },
  {
    question: "Why do I get a worse rate on weekends?",
    answer:
      "Global FX markets close on weekends, so several apps (including Revolut on standard plans) add a ~1% weekend markup to protect against Monday price swings. Funding transfers via UK Faster Payments on Monday–Friday avoids this surcharge.",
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

export default function SendMoneyUkToIndiaPage() {
  const receive1000Mid = Math.round(1000 * GBP_TO_INR_ECB).toLocaleString("en-IN")
  const receive5000Mid = Math.round(5000 * GBP_TO_INR_ECB).toLocaleString("en-IN")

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
          <Link href="/uk" className="hover:underline">United Kingdom</Link>
          <span className="mx-2">/</span>
          <Link href="/uk/guides/best-money-transfer-services" className="hover:underline">
            Money Transfer Guides
          </Link>
          <span className="mx-2">/</span>
          <span className="text-zinc-800">UK to India</span>
        </nav>

        <header className="border-b border-zinc-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Corridor Guide · Updated Dec 2026
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Send Money from the UK to India (2026): Real Fees, Rates &amp; £1,000 Example
          </h1>
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm leading-relaxed text-zinc-800">
            <strong>Short answer:</strong> Using the ECB 2026-12-22 reference rate (
            <strong>£1 ≈ ₹{GBP_TO_INR_ECB.toFixed(2)}</strong>), sending <strong>£1,000</strong> via
            a specialist like Wise or weekday Revolut typically costs <strong>£5–£9</strong> total,
            compared with roughly <strong>£45</strong> at a UK high-street bank. Always compare the
            final <strong>INR received in India</strong>, not just whether the app advertises “£0
            fee”.
          </div>
        </header>

        <TransferSavingsCalculator
          currencySymbol="£"
          currencyCode="GBP"
          midMarketRate={GBP_TO_INR_ECB}
          rateAsOf="2026-12-22"
          defaultAmount={1000}
          specialistFeePct={0.58}
          bankMarkupPct={3.2}
          bankFixedFee={13}
        />

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Provider Comparison (GBP → INR)</h2>
          <p className="mt-2 text-sm text-zinc-600">
            Indicative 2026 cost ranges for bank-funded transfers (UK Faster Payments → Indian bank
            account). Exact quotes fluctuate with market hours, payment method, and promotions.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Provider</th>
                  <th className="px-4 py-3 font-semibold">Fee Model</th>
                  <th className="px-4 py-3 font-semibold">FX Rate</th>
                  <th className="px-4 py-3 font-semibold">Est. Cost (£1k)</th>
                  <th className="px-4 py-3 font-semibold">Est. Cost (£5k)</th>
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
                      ~£{p.cost1000Gbp}
                    </td>
                    <td className="px-4 py-3 tabular-nums font-medium text-zinc-900">
                      ~£{p.cost5000Gbp}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10 space-y-3 text-sm leading-relaxed text-zinc-700">
          <h2 className="text-xl font-semibold text-zinc-900">
            Worked Example: £1,000 and £5,000 (ECB 2026-12-22)
          </h2>
          <p>
            At the mid-market reference rate of <strong>£1 = ₹{GBP_TO_INR_ECB.toFixed(2)}</strong>{" "}
            (zero markup, zero fee):
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong>£1,000</strong> mid-market value = <strong>₹{receive1000Mid}</strong>. A
              specialist costing ~£6 leaves roughly <strong>₹{Math.round(994 * GBP_TO_INR_ECB).toLocaleString("en-IN")}</strong>{" "}
              vs. ~<strong>₹{Math.round(955 * GBP_TO_INR_ECB).toLocaleString("en-IN")}</strong> from
              a bank losing ~£45 to spread and wire fees.
            </li>
            <li>
              <strong>£5,000</strong> mid-market value = <strong>₹{receive5000Mid}</strong>. A
              specialist costing ~£29 saves roughly <strong>£156</strong> (~₹18,500) compared with a
              traditional bank losing ~£185.
            </li>
          </ul>
        </section>

        <section className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-5 text-sm leading-relaxed text-zinc-700">
            <h3 className="font-semibold text-zinc-900">UK → India Payment Rails</h3>
            <p className="mt-2">
              Fund your transfer via <strong>UK Faster Payments</strong> (usually free and instant
              from UK current accounts) instead of a debit/credit card to avoid extra card
              surcharges. In India, specialist providers typically settle through local{" "}
              <strong>IMPS, NEFT, or UPI</strong> rails rather than slow SWIFT intermediary banks.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 text-sm leading-relaxed text-zinc-700">
            <h3 className="font-semibold text-zinc-900">Regulation, NRE/NRO &amp; Purpose Codes</h3>
            <p className="mt-2">
              Always check that a UK provider is authorized by the{" "}
              <strong>Financial Conduct Authority (FCA)</strong> and safeguards client funds. Select
              the accurate <strong>FEMA purpose code</strong> (e.g., family maintenance, education,
              or transfer to own NRE account) so your Indian bank credits the funds without delays.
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
            <strong>Sources &amp; methodology:</strong> Reference exchange rate derived from
            European Central Bank (ECB) data as of <strong>2026-12-22</strong> (USD→GBP 0.78212,
            USD→INR 92.8). Cost estimates are directional benchmarks for comparison; verify the live
            INR quote before sending. See our{" "}
            <Link href="/editorial-policy" className="underline">Editorial Policy</Link> or compare{" "}
            <Link href="/uk/guides/best-money-transfer-services" className="underline">
              all UK money transfer services
            </Link>{" "}
            and <Link href="/compare" className="underline">UK vs India take-home salaries</Link>.
          </p>
        </footer>
      </main>
    </Shell>
  )
}
