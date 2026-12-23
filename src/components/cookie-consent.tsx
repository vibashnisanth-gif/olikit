"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { Button } from "./ui/button"

const CONSENT_KEY = "olikit_consent"

function getStoredConsent(): boolean | null {
  if (typeof window === "undefined") return null
  const stored = localStorage.getItem(CONSENT_KEY)
  if (stored === "accepted") return true
  if (stored === "rejected") return false
  return null
}

export function CookieConsent() {
  const [mounted, setMounted] = useState(false)
  const [consent, setConsent] = useState<boolean | null>(null)

  useEffect(() => {
    setConsent(getStoredConsent())
    setMounted(true)
    const onConsent = () => setConsent(getStoredConsent())
    window.addEventListener("consent-updated", onConsent)
    return () => window.removeEventListener("consent-updated", onConsent)
  }, [])

  const accept = useCallback(() => {
    localStorage.setItem(CONSENT_KEY, "accepted")
    setConsent(true)
    window.dispatchEvent(new Event("consent-updated"))
  }, [])

  const reject = useCallback(() => {
    localStorage.setItem(CONSENT_KEY, "rejected")
    setConsent(false)
    window.dispatchEvent(new Event("consent-updated"))
  }, [])

  if (!mounted || consent !== null) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border-light bg-white p-4 shadow-lg">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <p className="text-sm text-text-secondary">
          We use cookies and similar technologies to improve your experience,
          analyze traffic, and serve personalized ads. See our{" "}
          <Link
            href="/privacy-policy"
            className="underline hover:text-text-primary"
          >
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-3">
          <Button onClick={reject} variant="secondary" size="md">Reject All</Button>
          <Button onClick={accept} variant="primary" size="md">Accept All</Button>
        </div>
      </div>
    </div>
  )
}
