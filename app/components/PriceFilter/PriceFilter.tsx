"use client"

import styles from "./PriceFilter.module.css"
import useSearch from "../../contexts/SearchContext/SearchContext"

export function PriceFilter() {
  const { search, setSearch } = useSearch()

  return (
    <div className={styles.filter}>
      <input
        type="text"
        placeholder="حداقل"
        className={styles.filterInput}
        value={search.price_gt || ""}
        onChange={(e) => setSearch({ price_gt: e.target.value })}
      />

      <input
        type="text"
        placeholder="حداکثر"
        className={styles.filterInput}
        value={search.price_lt || ""}
        onChange={(e) => setSearch({ price_lt: e.target.value})}
      />
    </div>
  )
}
