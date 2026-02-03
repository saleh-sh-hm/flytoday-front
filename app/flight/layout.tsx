"use client"

import { SearchProvider } from "../contexts/SearchContext/SearchContext"

export default function FlightLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SearchProvider>
      {children}
    </SearchProvider>
  )
}
