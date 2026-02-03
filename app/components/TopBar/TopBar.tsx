"use client"

import { useState } from "react"
import SearchForm from "../../components/SearchForm/SearchForm"
import styles from "./TopBar.module.css"
import useSearch from "../../contexts/SearchContext/SearchContext"


type TopBarProps = {
  origin?: string
  destination?: string
  date?: string
  passengerCount: number
}


export default function TopBar() {
  const [showForm, setShowForm] = useState(false)
  const { search } = useSearch()

  return (
    <div className={styles.horizontalBar}>
      {showForm ? <SearchForm/> : (
        <>
          <div className={styles.rightContent}>
            <p> <span style={{transform: "rotate(90deg)", fontSize: "20px", lineHeight:"0"}}>✈</span>  خرید بلیط پرواز {search.origin} به {search.destination}</p>
            <p>📅︎ {search.date}</p>
            <p>{search.passengers} مسافر، اکونومی</p>
          </div>
          <div className= {styles.leftContent}>
            <button className={styles.btChange} onClick={() => setShowForm(prev => !prev)}>
              تغییر جستجو
            </button>
          </div>
        </>
      )}
    </div>
  )
}
