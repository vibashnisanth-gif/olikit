import type { Metadata } from "next"
import { SITE_URL } from "@/lib/seo/constants"
import { getAllCountries, COUNTRY_FLAGS, COUNTRY_NAMES } from "@/lib/content/country-registry"
import { Shell } from "@/components/shell"

export const metadata: Metadata = {
  title: "Data Sources — Where Olikit Gets Its Data",
  description: "Official data sources used by Olikit including IRS, HMRC, ATO, CRA, IRD, Indian Income Tax Department, IRAS, and government labor statistics.",
  alternates: { canonical: `${SITE_URL}/data-sources` },
}

const sources = [
  { slug: "us", tax: "IRS — Internal Revenue Service", taxUrl: "https://www.irs.gov/pub/irs-drop/n-25-26.pdf", labor: "Bureau of Labor Statistics", laborUrl: "https://www.bls.gov/oes/" },
  { slug: "uk", tax: "HMRC — HM Revenue & Customs", taxUrl: "https://www.gov.uk/government/publications/rates-and-allowances-income-tax/rates-and-allowances-income-tax", labor: "Office for National Statistics", laborUrl: "https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/earnings" },
  { slug: "au", tax: "ATO — Australian Taxation Office", taxUrl: "https://www.ato.gov.au/tax-rates-and-codes/tax-rates", labor: "Australian Bureau of Statistics", laborUrl: "https://www.abs.gov.au/statistics/labour/earnings-and-work-hours" },
  { slug: "ca", tax: "CRA — Canada Revenue Agency", taxUrl: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/federal-income-tax-rates.html", labor: "Statistics Canada", laborUrl: "https://www.statcan.gc.ca/en/subjects-start/employment_and_unemployment" },
  { slug: "nz", tax: "IRD — Inland Revenue Department", taxUrl: "https://www.ird.govt.nz/income-tax/income-tax-for-individuals", labor: "Stats NZ", laborUrl: "https://www.stats.govt.nz/topics/income/" },
  { slug: "in", tax: "Income Tax Department", taxUrl: "https://www.incometax.gov.in/iec/foportal/help/individual-itr", labor: "Ministry of Statistics and Programme Implementation", laborUrl: "https://www.mospi.gov.in/statistical-year-book-india" },
  { slug: "sg", tax: "IRAS — Inland Revenue Authority of Singapore", taxUrl: "https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-rates", labor: "Department of Statistics Singapore", laborUrl: "https://www.singstat.gov.sg/find-data/search-by-theme/labour" },
]

export default function DataSourcesPage() {
  return (
    <Shell>
      <div className="space-y-8 max-w-3xl">
      <section className="rounded-lg border border-zinc-200 bg-white px-5 py-8 shadow-sm sm:px-8 sm:py-10">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">Data Sources</h1>
        <p className="mt-3 text-lg leading-8 text-zinc-600">
          Olikit uses official government data and publications for all tax and salary calculations.
        </p>
      </section>

      <div className="divide-y divide-zinc-100 rounded-lg border border-zinc-200 bg-white">
        {sources.map((s) => (
          <div key={s.slug} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center gap-3">
              <span className="text-xl">{COUNTRY_FLAGS[s.slug]}</span>
              <div>
                <p className="text-sm font-semibold text-zinc-950">{COUNTRY_NAMES[s.slug]}</p>
                <p className="text-xs text-zinc-500">Tax: <a href={s.taxUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">{s.tax}</a></p>
                <p className="text-xs text-zinc-500">Labor: <a href={s.laborUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">{s.labor}</a></p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <section className="rounded-lg border border-zinc-200 bg-zinc-50 px-5 py-6 sm:px-8 space-y-3">
        <h2 className="text-xl font-semibold text-zinc-950">Cost of Living &amp; Purchasing Power Reference</h2>
        <p className="text-sm leading-6 text-zinc-600">
          For cross-country purchasing power parity (PPP) estimates on our{" "}
          <a href="/compare" className="font-medium text-emerald-700 hover:underline">comparison tool</a>,
          Olikit normalizes consumer price index snapshots (excluding rent) from{" "}
          <a href="https://www.numbeo.com/cost-of-living/rankings_by_country.jsp" target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">Numbeo Cost of Living Index</a>{" "}
          relative to a United States baseline of 100 (Mid-Year 2026: Singapore 130, Australia 102, United States 100, United Kingdom 98, Canada 88, New Zealand 86, India 27).
        </p>
      </section>

      <section className="rounded-lg border border-zinc-200 bg-white px-5 py-6 sm:px-8 space-y-3">
        <h2 className="text-xl font-semibold text-zinc-950">How We Verify &amp; Update Data</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm leading-6 text-zinc-600">
          <li><strong>Annual tax-year alignment:</strong> Income tax brackets, standard deductions, and statutory contributions are reviewed following each country&apos;s annual budget announcement.</li>
          <li><strong>Official primary sources first:</strong> Tax rates and thresholds link directly to national revenue authorities rather than unverified third-party summaries.</li>
          <li><strong>Transparent limitations:</strong> National tax models exclude optional local/municipal surcharges, individualized credits, and equity vesting schedules unless explicitly stated.</li>
          <li><strong>Automated sanity checks:</strong> Every production build runs validation scripts to catch out-of-range salary figures and stale year references.</li>
        </ul>
        <p className="pt-2 text-xs text-zinc-500">
          Last reviewed: December 2026. Read our full{" "}
          <a href="/methodology" className="text-emerald-700 hover:underline">methodology</a>{" "}
          and{" "}
          <a href="/editorial-policy" className="text-emerald-700 hover:underline">editorial policy</a>, or report a data correction at{" "}
          <a href="mailto:support@olikit.com" className="text-emerald-700 hover:underline">support@olikit.com</a>.
        </p>
      </section>
    </div>
    </Shell>
  )
}
