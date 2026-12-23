"use client"

import { usePathname } from "next/navigation"
import { getCountry } from "@/lib/content/country-registry"
import { getSiteIntelligence } from "@/lib/site-intelligence"
import { ContextBar } from "./context-bar"
import { HeaderNew } from "./homepage/header-new"
import { FooterNew } from "./homepage/footer-new"
import { Breadcrumbs } from "./breadcrumbs"
import { CookieConsent } from "./cookie-consent"
import { PageTracker } from "@/lib/analytics/page-tracker"

type ShellProps = {
  children: React.ReactNode
  localeSlug?: string
  customHeader?: React.ReactNode
  customFooter?: React.ReactNode
  bare?: boolean
}

export function Shell({ children, localeSlug, customHeader, customFooter, bare }: ShellProps) {
  const pathname = usePathname()
  const slug = localeSlug ?? (pathname?.split("/")[1] || null)
  const country = slug ? getCountry(slug) : null

  if (slug && country && typeof window !== "undefined") {
    try {
      localStorage.setItem("olikit-last-locale", slug)
    } catch {}
  }

  if (bare) {
    return (
      <div className="flex flex-col min-h-full">
        <PageTracker />
        {customHeader}
        {children}
        {customFooter}
        <CookieConsent />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-full" style={{ background: "var(--paper)", color: "var(--ink)" }}>
      <ContextBar slug={country?.slug ?? null} name={country?.name ?? null} currencyCode={country?.currencyCode ?? ""} taxAuthority={country?.taxAuthority ?? ""} />
      <PageTracker />
      {customHeader ?? <HeaderNew />}
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:py-10 min-w-0">
        <Breadcrumbs />
        {children}
      </main>
      {customFooter ?? <FooterNew />}
      <CookieConsent />
    </div>
  )
}
