import React from "react"

type Props = {
  slug: string
  className?: string
  size?: "sm" | "md" | "lg"
}

const SIZE_CLASSES = {
  sm: "h-3.5 w-5",
  md: "h-4 w-6",
  lg: "h-5 w-7",
}

export function CountryFlag({ slug, className = "", size = "sm" }: Props) {
  const code = slug.toLowerCase()
  const base = `inline-block shrink-0 rounded-[2px] ring-1 ring-black/10 overflow-hidden ${SIZE_CLASSES[size]} ${className}`

  switch (code) {
    case "us":
    case "usa":
      return (
        <svg viewBox="0 0 28 20" className={base} aria-label="United States flag" role="img">
          <rect width="28" height="20" fill="#B22234" />
          <g fill="#FFFFFF">
            <rect y="1.54" width="28" height="1.54" />
            <rect y="4.62" width="28" height="1.54" />
            <rect y="7.69" width="28" height="1.54" />
            <rect y="10.77" width="28" height="1.54" />
            <rect y="13.85" width="28" height="1.54" />
            <rect y="16.92" width="28" height="1.54" />
          </g>
          <rect width="12" height="10.77" fill="#3C3B6E" />
          <g fill="#FFFFFF" opacity="0.9">
            <circle cx="2.5" cy="2.2" r="0.65" />
            <circle cx="6" cy="2.2" r="0.65" />
            <circle cx="9.5" cy="2.2" r="0.65" />
            <circle cx="4.25" cy="4.2" r="0.65" />
            <circle cx="7.75" cy="4.2" r="0.65" />
            <circle cx="2.5" cy="6.2" r="0.65" />
            <circle cx="6" cy="6.2" r="0.65" />
            <circle cx="9.5" cy="6.2" r="0.65" />
            <circle cx="4.25" cy="8.2" r="0.65" />
            <circle cx="7.75" cy="8.2" r="0.65" />
          </g>
        </svg>
      )

    case "uk":
    case "gb":
      return (
        <svg viewBox="0 0 28 20" className={base} aria-label="United Kingdom flag" role="img">
          <rect width="28" height="20" fill="#012169" />
          <path d="M0 0 L28 20 M28 0 L0 20" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M0 0 L28 20 M28 0 L0 20" stroke="#C8102E" strokeWidth="1.8" />
          <path d="M14 0 V20 M0 10 H28" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M14 0 V20 M0 10 H28" stroke="#C8102E" strokeWidth="3.2" />
        </svg>
      )

    case "au":
      return (
        <svg viewBox="0 0 28 20" className={base} aria-label="Australia flag" role="img">
          <rect width="28" height="20" fill="#00008B" />
          <g transform="scale(0.5)">
            <rect width="28" height="20" fill="#012169" />
            <path d="M0 0 L28 20 M28 0 L0 20" stroke="#FFFFFF" strokeWidth="4" />
            <path d="M0 0 L28 20 M28 0 L0 20" stroke="#C8102E" strokeWidth="1.8" />
            <path d="M14 0 V20 M0 10 H28" stroke="#FFFFFF" strokeWidth="6" />
            <path d="M14 0 V20 M0 10 H28" stroke="#C8102E" strokeWidth="3.2" />
          </g>
          <g fill="#FFFFFF">
            <circle cx="7" cy="14.5" r="1.7" />
            <circle cx="21" cy="5.5" r="1.1" />
            <circle cx="23.5" cy="9.5" r="1.1" />
            <circle cx="18.5" cy="9.5" r="1.1" />
            <circle cx="21" cy="14.5" r="1.1" />
            <circle cx="22.8" cy="12" r="0.6" />
          </g>
        </svg>
      )

    case "ca":
      return (
        <svg viewBox="0 0 28 20" className={base} aria-label="Canada flag" role="img">
          <rect width="28" height="20" fill="#FFFFFF" />
          <rect width="7" height="20" fill="#D52B1E" />
          <rect x="21" width="7" height="20" fill="#D52B1E" />
          <path
            d="M14 4 L15 7 L17 6.3 L16.2 9.2 L18.5 8.8 L17.6 10.5 L18.8 11.4 L16.2 12.2 L16.4 13.4 L14.4 13.1 L14.4 16 L13.6 16 L13.6 13.1 L11.6 13.4 L11.8 12.2 L9.2 11.4 L10.4 10.5 L9.5 8.8 L11.8 9.2 L11 6.3 L13 7 Z"
            fill="#D52B1E"
          />
        </svg>
      )

    case "nz":
      return (
        <svg viewBox="0 0 28 20" className={base} aria-label="New Zealand flag" role="img">
          <rect width="28" height="20" fill="#00247D" />
          <g transform="scale(0.5)">
            <rect width="28" height="20" fill="#012169" />
            <path d="M0 0 L28 20 M28 0 L0 20" stroke="#FFFFFF" strokeWidth="4" />
            <path d="M0 0 L28 20 M28 0 L0 20" stroke="#C8102E" strokeWidth="1.8" />
            <path d="M14 0 V20 M0 10 H28" stroke="#FFFFFF" strokeWidth="6" />
            <path d="M14 0 V20 M0 10 H28" stroke="#C8102E" strokeWidth="3.2" />
          </g>
          <g fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.6">
            <circle cx="21" cy="5.5" r="1.2" />
            <circle cx="24" cy="9.5" r="1.2" />
            <circle cx="18.2" cy="9.8" r="1.2" />
            <circle cx="21" cy="14.8" r="1.2" />
          </g>
        </svg>
      )

    case "sg":
      return (
        <svg viewBox="0 0 28 20" className={base} aria-label="Singapore flag" role="img">
          <rect width="28" height="10" fill="#EF3340" />
          <rect y="10" width="28" height="10" fill="#FFFFFF" />
          <circle cx="6.2" cy="5" r="3.2" fill="#FFFFFF" />
          <circle cx="7.4" cy="5" r="2.8" fill="#EF3340" />
          <g fill="#FFFFFF">
            <circle cx="8.6" cy="3.2" r="0.55" />
            <circle cx="10.2" cy="4.4" r="0.55" />
            <circle cx="9.6" cy="6.4" r="0.55" />
            <circle cx="7.6" cy="6.4" r="0.55" />
            <circle cx="7.0" cy="4.4" r="0.55" />
          </g>
        </svg>
      )

    case "in":
      return (
        <svg viewBox="0 0 28 20" className={base} aria-label="India flag" role="img">
          <rect width="28" height="6.67" fill="#FF9933" />
          <rect y="6.67" width="28" height="6.66" fill="#FFFFFF" />
          <rect y="13.33" width="28" height="6.67" fill="#138808" />
          <circle cx="14" cy="10" r="2.1" fill="none" stroke="#000080" strokeWidth="0.65" />
          <circle cx="14" cy="10" r="0.45" fill="#000080" />
        </svg>
      )

    default:
      return (
        <span className={`inline-flex items-center justify-center text-[10px] font-bold uppercase text-zinc-600 bg-zinc-100 rounded-[2px] ${SIZE_CLASSES[size]} ${className}`}>
          {slug.slice(0, 2)}
        </span>
      )
  }
}
