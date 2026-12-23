import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/seo/constants"
import { locales } from "@/lib/seo/locales"
import { tools } from "@/lib/content/templates"

/**
 * Dynamic sitemap including all curated, high-value, indexable pages:
 * hubs, interactive calculators, profession guides, research reports,
 * state hubs, and trust/policy pages.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []
  const lastModified = new Date("2026-12-23")

  const corePages = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "compare", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "comparisons", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "rankings", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "professions", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "countries", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "research", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "methodology", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "data-sources", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "editorial-policy", priority: 0.65, changeFrequency: "yearly" as const },
    { path: "contact", priority: 0.6, changeFrequency: "yearly" as const },
    { path: "privacy-policy", priority: 0.5, changeFrequency: "yearly" as const },
    { path: "terms", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "disclaimer", priority: 0.4, changeFrequency: "yearly" as const },
  ]

  for (const page of corePages) {
    entries.push({
      url: page.path ? `${SITE_URL}/${page.path}` : SITE_URL,
      lastModified,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })
  }

  // Country hubs, interactive calculators, and regional hubs
  for (const locale of locales) {
    entries.push({
      url: `${SITE_URL}/${locale.slug}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    })

    for (const tool of tools) {
      entries.push({
        url: `${SITE_URL}/${locale.slug}/tools/${tool.slug}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.85,
      })
    }

    if (locale.states && locale.states.length > 0) {
      entries.push({
        url: `${SITE_URL}/${locale.slug}/states`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.75,
      })
    }

    entries.push({
      url: `${SITE_URL}/${locale.slug}/guides`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.75,
    })

    entries.push({
      url: `${SITE_URL}/${locale.slug}/guides/best-money-transfer-services`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    })

    if (locale.slug === "uk") {
      entries.push({
        url: `${SITE_URL}/uk/guides/send-money-uk-to-india`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.85,
      })
    }

    if (locale.slug === "us") {
      entries.push({
        url: `${SITE_URL}/us/guides/send-money-us-to-india`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.85,
      })
    }

    if (locale.slug === "au") {
      entries.push({
        url: `${SITE_URL}/au/guides/send-money-au-to-india`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.85,
      })
      entries.push({
        url: `${SITE_URL}/comparisons/london-vs-new-york-software-engineer`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.85,
      })
      entries.push({
        url: `${SITE_URL}/comparisons/toronto-vs-sydney-software-engineer`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.85,
      })
      entries.push({
        url: `${SITE_URL}/comparisons/singapore-vs-bengaluru-software-engineer`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.85,
      })
      entries.push({
        url: `${SITE_URL}/updates`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.75,
      })
    }
  }

  // Research reports (flagship editorial assets)
  const researchPages = [
    "research/global-salary-index-2026",
    "research/software-engineer-salary-index-2026",
    "research/data-scientist-salary-index-2026",
    "research/product-manager-salary-index-2026",
  ]

  for (const page of researchPages) {
    entries.push({
      url: `${SITE_URL}/${page}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    })
  }

  // Profession intelligence hubs
  const professionHubs = [
    "software-engineer",
    "data-scientist",
    "product-manager",
    "ai-engineer",
    "financial-analyst",
    "cloud-engineer",
    "devops-engineer",
    "cybersecurity-analyst",
    "data-engineer",
    "machine-learning-engineer",
    "solutions-architect",
    "business-analyst",
    "project-manager",
  ]

  for (const profession of professionHubs) {
    entries.push({
      url: `${SITE_URL}/${profession}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  }

  // Key ranking pages (indexable only)
  const rankingPages = [
    "rankings/best-countries-for-software-engineers",
    "rankings/highest-paying-cities-software-engineers",
    "rankings/highest-paying-countries-software-engineers",
    "rankings/best-countries-for-data-scientists",
    "rankings/highest-paying-cities-data-scientists",
    "rankings/highest-paying-countries-data-scientists",
    "rankings/highest-paying-cities-product-managers",
    "rankings/best-countries-for-product-managers",
  ]

  for (const page of rankingPages) {
    entries.push({
      url: `${SITE_URL}/${page}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.75,
    })
  }

  return entries
}
