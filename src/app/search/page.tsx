import { redirect } from "next/navigation"

type Props = {
  searchParams: Promise<{ q?: string }>
}

export default async function GlobalSearchPage({ searchParams }: Props) {
  const { q } = await searchParams
  const query = q?.trim()
  if (query) {
    redirect(`/us/search?q=${encodeURIComponent(query)}`)
  }
  redirect("/professions")
}
