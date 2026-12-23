import type { Locale, Tool, InternalLink, BreadcrumbItem } from "@/types/seo"
import { stateSeoToolSlugs, tools } from "@/lib/content/templates"
import { getPrimaryLocales, getExpansionLocales, locales } from "@/lib/seo/locales"
import { professions } from "@/lib/content/professions-data"

export function getRelatedTools(
  tool: Tool,
  locale: Locale
): InternalLink[] {
  return tool.relatedTools
    .map((relatedId) => {
      const related = tools.find((t) => t.id === relatedId)
      if (!related) return null
      return {
        label: `${related.name}`,
        href: `/${locale.slug}/tools/${related.slug}`,
        type: "related" as const,
      }
    })
    .filter((link): link is NonNullable<typeof link> => link !== null)
}

export function getLocaleLinks(
  currentLocale: Locale,
  toolSlug?: string
): InternalLink[] {
  const path = toolSlug ? `/${currentLocale.slug}/tools/${toolSlug}` : `/${currentLocale.slug}`
  const allLocales = [...getPrimaryLocales(), ...getExpansionLocales()]

  return allLocales
    .filter((l) => l.slug !== currentLocale.slug)
    .map((locale) => ({
      label: `${locale.name}`,
      href: path.replace(`/${currentLocale.slug}`, `/${locale.slug}`),
      type: "locale" as const,
    }))
}

export function getComparisonLinks(
  tool: Tool,
  currentLocale: Locale
): InternalLink[] {
  const others = locales.filter((l) => l.slug !== currentLocale.slug)
  return others.map((locale) => ({
    label: `${locale.name}`,
    href: `/${currentLocale.slug}/tools/${tool.slug}/compare?with=${locale.slug}`,
    type: "comparison" as const,
  }))
}

export function getSubRegionLinks(
  locale: Locale,
  tool: Tool
): InternalLink[] {
  if (!locale.states || !stateSeoToolSlugs.includes(tool.slug)) return []
  return locale.states.map((state) => ({
    label: `${tool.name} - ${state.name}`,
    href: `/${locale.slug}/state/${state.slug}/${tool.slug}`,
    type: "subregion" as const,
  }))
}

export function buildBreadcrumbs(
  locale: Locale,
  tool?: Tool,
  subRegion?: string
): BreadcrumbItem[] {
  const crumbs: BreadcrumbItem[] = [
    { label: "Home", href: `/${locale.slug}` },
  ]

  if (subRegion && locale.states) {
    const state = locale.states.find((s) => s.slug === subRegion)
    if (state) {
      crumbs.push({
        label: state.name,
        href: `/${locale.slug}/state/${state.slug}`,
      })
    }
  }

  if (tool) {
    crumbs.push({
      label: tool.name,
      href: `/${locale.slug}${subRegion ? `/state/${subRegion}` : "/tools"}/${tool.slug}`,
    })
  }

  return crumbs
}

export function getContentLinks(
  tool: Tool,
  locale: Locale
): InternalLink[] {
  const links: InternalLink[] = []
  if (tool.slug === "salary-calculator" || tool.slug === "tax-calculator") {
    links.push({
      label: `Salary Hub`,
      href: `/${locale.slug}/salary`,
      type: "content",
    })
    for (const profession of professions.slice(0, 3)) {
      links.push({
        label: `${profession.name} Salary`,
        href: `/${locale.slug}/salary/${profession.slug}`,
        type: "content",
      })
    }
    if (locale.states) {
      links.push({
        label: `Average Salary by State`,
        href: `/${locale.slug}/average-salary/${locale.states[0].slug}`,
        type: "content",
      })
      links.push({
        label: `Cost of Living by State`,
        href: `/${locale.slug}/cost-of-living/${locale.states[0].slug}`,
        type: "content",
      })
    }
  }
  return links
}

export function getAllInternalLinks(
  tool: Tool,
  locale: Locale
): InternalLink[] {
  return [
    ...getRelatedTools(tool, locale),
    ...getLocaleLinks(locale, tool.slug),
    ...getComparisonLinks(tool, locale),
    ...getSubRegionLinks(locale, tool),
    ...getContentLinks(tool, locale),
  ]
}

const PROFESSION_SITEMAP: Record<string, { hub: string; salary: string; taxAdjusted: string; pppAdjusted: string; highestPaying: string; bestCountries: string; salaryByCountry: string; salaryIndex?: string; highestPayingCities?: string; comparisons: string[] }> = {
  "software-engineer": {
    hub: "/software-engineer",
    salary: "/software-engineer",
    taxAdjusted: "/software-engineer",
    pppAdjusted: "/software-engineer",
    highestPaying: "/software-engineer",
    bestCountries: "/software-engineer",
    salaryByCountry: "/software-engineer",
    comparisons: [
      "/comparisons/software-engineer-us-vs-uk",
      "/comparisons/software-engineer-us-vs-canada",
      "/comparisons/software-engineer-uk-vs-australia",
    ],
  },
  "data-scientist": {
    hub: "/data-scientist",
    salary: "/data-scientist",
    taxAdjusted: "/data-scientist",
    pppAdjusted: "/data-scientist",
    highestPaying: "/data-scientist",
    bestCountries: "/data-scientist",
    salaryByCountry: "/data-scientist",
    comparisons: [
      "/comparisons/data-scientist-us-vs-uk",
      "/comparisons/data-scientist-us-vs-canada",
      "/comparisons/data-scientist-uk-vs-australia",
    ],
  },
  "product-manager": {
    hub: "/product-manager",
    salary: "/product-manager",
    taxAdjusted: "/product-manager",
    pppAdjusted: "/product-manager",
    highestPaying: "/rankings/highest-paying-countries-for-product-managers",
    bestCountries: "/rankings/best-countries-for-product-managers",
    salaryByCountry: "/product-manager",
    salaryIndex: "/research/product-manager-salary-index-2026",
    highestPayingCities: "/rankings/highest-paying-cities-product-managers",
    comparisons: [],
  },
  "ai-engineer": {
    hub: "/ai-engineer",
    salary: "/ai-engineer",
    taxAdjusted: "/ai-engineer",
    pppAdjusted: "/ai-engineer",
    highestPaying: "/ai-engineer",
    bestCountries: "/ai-engineer",
    salaryByCountry: "/ai-engineer",
    comparisons: [],
  },
  "machine-learning-engineer": {
    hub: "/machine-learning-engineer",
    salary: "/machine-learning-engineer",
    taxAdjusted: "/machine-learning-engineer",
    pppAdjusted: "/machine-learning-engineer",
    highestPaying: "/machine-learning-engineer",
    bestCountries: "/machine-learning-engineer",
    salaryByCountry: "/machine-learning-engineer",
    comparisons: [],
  },
  "cloud-engineer": {
    hub: "/cloud-engineer",
    salary: "/cloud-engineer",
    taxAdjusted: "/cloud-engineer",
    pppAdjusted: "/cloud-engineer",
    highestPaying: "/cloud-engineer",
    bestCountries: "/cloud-engineer",
    salaryByCountry: "/cloud-engineer",
    comparisons: [],
  },
  "cybersecurity-analyst": {
    hub: "/cybersecurity-analyst",
    salary: "/cybersecurity-analyst",
    taxAdjusted: "/cybersecurity-analyst",
    pppAdjusted: "/cybersecurity-analyst",
    highestPaying: "/cybersecurity-analyst",
    bestCountries: "/cybersecurity-analyst",
    salaryByCountry: "/cybersecurity-analyst",
    comparisons: [],
  },
  "devops-engineer": {
    hub: "/devops-engineer",
    salary: "/devops-engineer",
    taxAdjusted: "/devops-engineer",
    pppAdjusted: "/devops-engineer",
    highestPaying: "/devops-engineer",
    bestCountries: "/devops-engineer",
    salaryByCountry: "/devops-engineer",
    comparisons: [],
  },
  "financial-analyst": {
    hub: "/financial-analyst",
    salary: "/financial-analyst",
    taxAdjusted: "/financial-analyst",
    pppAdjusted: "/financial-analyst",
    highestPaying: "/financial-analyst",
    bestCountries: "/financial-analyst",
    salaryByCountry: "/financial-analyst",
    comparisons: [],
  },
  "business-analyst": {
    hub: "/business-analyst",
    salary: "/business-analyst",
    taxAdjusted: "/business-analyst",
    pppAdjusted: "/business-analyst",
    highestPaying: "/business-analyst",
    bestCountries: "/business-analyst",
    salaryByCountry: "/business-analyst",
    comparisons: [],
  },
  "project-manager": {
    hub: "/project-manager",
    salary: "/project-manager",
    taxAdjusted: "/project-manager",
    pppAdjusted: "/project-manager",
    highestPaying: "/project-manager",
    bestCountries: "/project-manager",
    salaryByCountry: "/project-manager",
    comparisons: [],
  },
  "solutions-architect": {
    hub: "/solutions-architect",
    salary: "/solutions-architect",
    taxAdjusted: "/solutions-architect",
    pppAdjusted: "/solutions-architect",
    highestPaying: "/solutions-architect",
    bestCountries: "/solutions-architect",
    salaryByCountry: "/solutions-architect",
    comparisons: [],
  },
  "data-engineer": {
    hub: "/data-engineer",
    salary: "/data-engineer",
    taxAdjusted: "/data-engineer",
    pppAdjusted: "/data-engineer",
    highestPaying: "/data-engineer",
    bestCountries: "/data-engineer",
    salaryByCountry: "/data-engineer",
    comparisons: [],
  },
}

export function getProfessionLinks(slug: string): InternalLink[] {
  const info = PROFESSION_SITEMAP[slug]
  if (!info) return []

  const links: InternalLink[] = [
    { label: `${ucFirst(slug.replace("-", " "))} Hub`, href: info.hub, type: "content" as const },
    { label: `${ucFirst(slug.replace("-", " "))} Salary Overview`, href: info.salary, type: "content" as const },
  ]

  for (const url of [info.taxAdjusted, info.pppAdjusted, info.highestPaying, info.bestCountries, info.salaryByCountry, info.salaryIndex, info.highestPayingCities]) {
    if (url) {
      const label = url.split("/").pop()!.replace(/-/g, " ")
      links.push({ label: ucFirst(label), href: url, type: "content" as const })
    }
  }

  for (const url of info.comparisons) {
    const pair = url.split("/").pop()!.split("-vs-").join(" vs ")
    links.push({ label: ucFirst(pair), href: url, type: "comparison" as const })
  }

  return links
}

export function getGlobalResearchLinks(): InternalLink[] {
  return [
    { label: "Global Salary Index 2026", href: "/research/global-salary-index-2026", type: "content" },
    { label: "Software Engineer Salary Index 2026", href: "/research/software-engineer-salary-index-2026", type: "content" },
    { label: "Product Manager Salary Index 2026", href: "/research/product-manager-salary-index-2026", type: "content" },
    { label: "Research Hub", href: "/research", type: "content" },
    { label: "Professions Hub", href: "/professions", type: "content" },
  ]
}

function ucFirst(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
