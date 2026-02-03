"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"

export type SearchState = {
  origin: string
  destination: string
  date: string
  passengers: number
  price_gt?: string
  price_lt?: string
}

const SearchContext = createContext<{
  search: SearchState
  setSearch: (data: Partial<SearchState>) => void
} | null>(null)

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const params = useSearchParams()
  

  const [search, setSearchState] = useState<SearchState>({
    origin: params.get("origin") || "",
    destination: params.get("destination") || "",
    date: params.get("date") || "",
    passengers: Number(params.get("passengers") || 1),
    price_gt: params.get("price__gt") || undefined,
    price_lt: params.get("price__lt") || undefined,
  })

  const [submitted, setSubmitted] = useState(false)

  const setSearch = (data: Partial<SearchState>) => {
    setSearchState(prev => ({ ...prev, ...data }))
    setSubmitted(true)
  }

  useEffect(() => {
  if (!search.origin || !search.destination || !search.date) return
  if (!submitted) return

    const q = new URLSearchParams()

    q.set("origin", search.origin)
    q.set("destination", search.destination)
    q.set("date", search.date)
    q.set("passengers", String(search.passengers))
    if (search.price_gt) q.set("price__gt", search.price_gt)
    if (search.price_lt) q.set("price__lt", search.price_lt)

    router.push(`/flight/search?${q.toString()}`)
  }, [search, submitted])

  return (
    <SearchContext.Provider value={{ search, setSearch }}>
      {children}
    </SearchContext.Provider>
  )
}

export default function useSearch() {
  const ctx = useContext(SearchContext)
  if (!ctx) throw new Error("useSearch must be used inside SearchProvider")
  return ctx
}
