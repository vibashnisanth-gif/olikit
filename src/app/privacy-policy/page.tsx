import type { Metadata } from "next"
import { SITE_URL } from "@/lib/seo/constants"
import { Shell } from "@/components/shell"

export const metadata: Metadata = {
  title: "Privacy Policy — Olikit",
  description:
    "Olikit privacy policy explains how we handle data, cookies, Google Analytics, and AdSense. We are committed to protecting your privacy.",
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
  },
  openGraph: {
    title: "Privacy Policy — Olikit",
    description:
      "Olikit privacy policy — how we handle data, cookies, analytics, and advertising.",
    url: `${SITE_URL}/privacy-policy`,
    siteName: "Olikit",
    locale: "en-US",
    type: "website",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Privacy Policy",
  description: "Olikit privacy policy — data handling, cookies, and third-party services.",
  url: `${SITE_URL}/privacy-policy`,
  isPartOf: {
    "@type": "WebSite",
    name: "Olikit",
    url: SITE_URL,
  },
}

export default function PrivacyPolicyPage() {
  return (
    <Shell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-3xl space-y-10">
        <section>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-zinc-500 mb-4">Last updated: December 2026</p>
          <p className="text-zinc-600">
            Olikit (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is committed to protecting your privacy. This policy
            explains how we collect, use, and safeguard your information when you visit our website.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-zinc-950 mb-3">Information We Collect</h2>
          <p className="text-zinc-600 leading-relaxed mb-3">
            Olikit is a client-side calculator tool. We do not collect or store any financial
            data you enter into our calculators. All calculations happen locally in your browser.
            No salary figures, tax details, or personal financial information is sent to our servers.
          </p>
          <p className="text-zinc-600 leading-relaxed">
            We may collect standard web analytics data through third-party services as described below.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-zinc-950 mb-3">Google Analytics (GA4)</h2>
          <p className="text-zinc-600 leading-relaxed">
            We use Google Analytics 4 (GA4) to understand how visitors use our site. GA4 collects
            anonymized data including pages visited, time on site, browser type, and general geographic
            location (country level). This data helps us improve our calculators and content. Google
            Analytics uses cookies. You can opt out via the{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" className="text-emerald-600 hover:text-emerald-700" target="_blank" rel="noopener noreferrer">
              Google Analytics opt-out browser add-on
            </a>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-zinc-950 mb-3">Google AdSense</h2>
          <p className="text-zinc-600 leading-relaxed">
            We use Google AdSense to display advertisements. AdSense uses cookies to serve
            relevant ads based on your browsing history. Google may use interest-based
            advertising data. You can manage your ad personalization settings at{" "}
            <a href="https://adssettings.google.com" className="text-emerald-600 hover:text-emerald-700" target="_blank" rel="noopener noreferrer">
              adssettings.google.com
            </a>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-zinc-950 mb-3">Cookies</h2>
          <p className="text-zinc-600 leading-relaxed">
            Our site uses minimal cookies required for basic functionality and analytics:
          </p>
          <ul className="list-disc pl-6 space-y-1 mt-2 text-zinc-600">
            <li><strong>Functional cookies</strong> — Required for the site to function properly.</li>
            <li><strong>Analytics cookies</strong> — Used by Google Analytics to track page views and usage patterns.</li>
            <li><strong>Advertising cookies</strong> — Used by Google AdSense to deliver relevant advertisements.</li>
          </ul>
          <p className="text-zinc-600 mt-3">
            You can control cookies through your browser settings. Disabling certain cookies
            may affect site functionality.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-zinc-950 mb-3">Data Sharing</h2>
          <p className="text-zinc-600 leading-relaxed">
            We do not sell, trade, or transfer your personal information to third parties.
            We may share anonymized, aggregate data with analytics and advertising partners
            (Google) as described above. We may disclose information if required by law or
            to protect our rights.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-zinc-950 mb-3">European Economic Area, UK &amp; Switzerland Privacy Rights (GDPR / UK GDPR)</h2>
          <p className="text-zinc-600 leading-relaxed mb-3">
            If you visit Olikit from the European Economic Area (EEA), the United Kingdom, or Switzerland,
            we process personal data (such as cookies, IP addresses, and analytics identifiers) under the
            following legal bases: your <strong>consent</strong> (for non-essential analytics and personalized
            advertising cookies) and our <strong>legitimate interests</strong> (for site security, reliability,
            and aggregated measurement).
          </p>
          <ul className="list-disc pl-6 space-y-1 text-zinc-600">
            <li><strong>Access &amp; Portability:</strong> Request confirmation of any personal data we process and receive a copy where applicable.</li>
            <li><strong>Rectification &amp; Erasure:</strong> Request correction or deletion of personal data we hold directly.</li>
            <li><strong>Withdraw Consent:</strong> Change or withdraw your cookie and advertising consent at any time by clearing site storage or adjusting Google ad settings.</li>
            <li><strong>Lodge a Complaint:</strong> Contact your local data protection supervisory authority if you believe your rights have been infringed.</li>
          </ul>
          <p className="text-zinc-600 leading-relaxed mt-3">
            Note that Olikit does not require user accounts and stores no calculator inputs on our servers.
            Analytics and advertising partners (Google) retain data according to their own published retention schedules.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-zinc-950 mb-3">California Privacy Rights (CCPA / CPRA)</h2>
          <p className="text-zinc-600 leading-relaxed mb-3">
            If you are a California resident, you have rights under the California Consumer Privacy Act (CCPA),
            as amended by the California Privacy Rights Act (CPRA), including the right to know what categories
            of personal information are collected, the right to request deletion of personal information, the
            right to opt out of cross-context behavioral advertising (&quot;Do Not Sell or Share My Personal Information&quot;),
            and the right to non-discrimination for exercising these rights.
          </p>
          <p className="text-zinc-600 leading-relaxed">
            Olikit does not sell personal information for monetary consideration. To opt out of personalized
            advertising cookies from Google, select &quot;Reject All&quot; on our consent banner or visit{" "}
            <a href="https://adssettings.google.com" className="text-emerald-600 hover:text-emerald-700" target="_blank" rel="noopener noreferrer">
              adssettings.google.com
            </a>{" "}
            or{" "}
            <a href="https://optout.aboutads.info/" className="text-emerald-600 hover:text-emerald-700" target="_blank" rel="noopener noreferrer">
              aboutads.info
            </a>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-zinc-950 mb-3">Third-Party Links</h2>
          <p className="text-zinc-600 leading-relaxed">
            Our site may contain links to third-party websites. We are not responsible for
            the privacy practices of these sites. We encourage you to review their privacy
            policies before providing any personal information.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-zinc-950 mb-3">Children&apos;s Privacy</h2>
          <p className="text-zinc-600 leading-relaxed">
            Our services are not directed to children under 16. We do not knowingly collect
            personal information from children.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-zinc-950 mb-3">Contact</h2>
          <p className="text-zinc-600 leading-relaxed">
            For questions about this privacy policy, contact us at{" "}
            <a href="mailto:support@olikit.com" className="text-emerald-600 hover:text-emerald-700">support@olikit.com</a>.
          </p>
        </section>
      </div>
    </Shell>
  )
}
