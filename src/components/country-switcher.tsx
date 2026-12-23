"use client"

import { useRouter, usePathname } from "next/navigation"

type Props = {
  currentSlug: string | null
  currentName: string
  countries: { slug: string; name: string; flag: string }[]
}

const GLOBAL_OPTION = { slug: "", name: "Global", flag: "🌍" }

export function CountrySwitcher({ currentSlug, currentName, countries }: Props) {
  const router = useRouter()
  const pathname = usePathname()

  const allOptions = [GLOBAL_OPTION, ...countries]
  const safeSlug = currentSlug ?? ""
  const currentFlag = countries.find((c) => c.slug === currentSlug)?.flag || "🌍"

  const switchUrl = (toSlug: string): string => {
    if (!toSlug) return "/"
    if (!currentSlug) return `/${toSlug}`
    if (toSlug === currentSlug) return pathname
    const segments = pathname.split("/").filter(Boolean)
    const newSegments = segments.map((seg) => (seg === currentSlug ? toSlug : seg))
    return "/" + newSegments.join("/")
  }

  return (
    <label className="flex items-center rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-zinc-700">
      <select
        className="max-w-36 bg-transparent text-sm font-medium text-zinc-950 outline-none sm:max-w-44 cursor-pointer"
        onChange={(e) => {
          router.push(switchUrl(e.target.value))
        }}
        value={safeSlug}
        aria-label="Select country"
      >
        {allOptions.map((opt) => (
          <option key={opt.slug || "global"} value={opt.slug}>
            {opt.flag} {opt.name}
          </option>
        ))}
      </select>
    </label>
  )
}
