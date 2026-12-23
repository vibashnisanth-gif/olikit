"use client"

import { useEffect, useRef } from "react"

type Props = {
  slot: string
  format?: "auto" | "rectangle" | "horizontal" | "vertical"
  className?: string
}

export function AdUnit({ slot, format = "auto", className }: Props) {
  const adRef = useRef<HTMLDivElement>(null)
  const initialized = useRef(false)
  const isValidSlot = /^\d+$/.test(slot)

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || !isValidSlot) return
    if (initialized.current) return
    initialized.current = true

    try {
      const adsbygoogle = (window as any).adsbygoogle || []
      adsbygoogle.push({})
    } catch {
      // AdSense not available
    }
  }, [isValidSlot])

  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID
  if (!clientId || !isValidSlot) return null

  const minHeight = format === "rectangle" ? 250 : format === "horizontal" ? 90 : 100

  return (
    <div ref={adRef} className={className} style={{ minHeight }}>
      <ins
        className="adsbygoogle"
        style={{ display: "block", minHeight }}
        data-ad-client={clientId}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  )
}
