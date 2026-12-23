"use client"

import { useEffect } from "react"
import Script from "next/script"

declare global {
  interface Window {
    GA_MEASUREMENT_ID?: string
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

const CONSENT_KEY = "olikit_consent"

function getStoredConsent(): boolean | null {
  if (typeof window === "undefined") return null
  try {
    const stored = localStorage.getItem(CONSENT_KEY)
    if (stored === "accepted") return true
    if (stored === "rejected") return false
  } catch {}
  return null
}

export function SiteScripts() {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

  useEffect(() => {
    const applyConsent = (accepted: boolean | null) => {
      if (typeof window === "undefined" || typeof window.gtag !== "function") return
      if (accepted === true) {
        window.gtag("consent", "update", {
          ad_storage: "granted",
          ad_user_data: "granted",
          ad_personalization: "granted",
          analytics_storage: "granted",
        })
      } else if (accepted === false) {
        window.gtag("consent", "update", {
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
          analytics_storage: "denied",
        })
      }
    }

    applyConsent(getStoredConsent())

    const onConsent = () => {
      applyConsent(getStoredConsent())
    }
    window.addEventListener("consent-updated", onConsent)
    return () => window.removeEventListener("consent-updated", onConsent)
  }, [])

  if (!measurementId) return null

  return (
    <>
      <Script id="google-consent-default" strategy="beforeInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('consent', 'default', {
            'ad_storage': 'denied',
            'ad_user_data': 'denied',
            'ad_personalization': 'denied',
            'analytics_storage': 'denied',
            'wait_for_update': 500
          });
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${measurementId}', {
            page_path: window.location.pathname,
            page_title: document.title,
            send_page_view: true,
            anonymize_ip: true
          });
        `}
      </Script>
    </>
  )
}
