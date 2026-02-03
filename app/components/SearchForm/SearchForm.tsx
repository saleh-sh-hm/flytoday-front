"use client"

import styles from "./SearchForm.module.css"
import useSearch from "../../contexts/SearchContext/SearchContext"
import { useState } from "react"

export default function SearchForm({bordered} : any) {

  const { search, setSearch } = useSearch()
  const [form, setForm] = useState(search)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if(!form.origin || !form.destination || !form.date)return

    setSearch(form)
  }

  return (
    <div >
      <form className={bordered ? styles.formBordered : styles.form} 
        onSubmit={handleSubmit}
      >
        <div className={styles.topBtn}>
          <button type="button">پرواز داخلی</button>
          <button type="button">پرواز خارجی</button>
        </div>
        <div className={styles.midBtn}>
          <button type="button">یک طرفه</button>
          <button type="button">اکونومی</button>
        </div>
        <div className={styles.inputes}>
          <div className={styles.location}>
            <input 
              type="text" 
              placeholder="مبدا" 
              value={form.origin} 
              onChange={(e) => setForm((p) => ({ ...p, origin: e.target.value }))
            }/>
            <button type="button">⇆</button>
            <input 
              type="text" 
              placeholder="مقصد" 
              value={form.destination} 
              onChange={(e) => setForm((p) => ({...p,destination: e.target.value}))}
            />
          </div>
          <div className={styles.dateNumber}>
            <input
              type="date" 
              value={form.date} 
              onChange={(e) => setForm((p) => ({...p,date: e.target.value}))}/>
            <input 
              type="number" 
              placeholder="تعداد" 
              value={form.passengers}  
              onChange={(e) => setForm((p) => ({...p,passengers: Number(e.target.value)}))}/>
            <button type="submit">جستجو</button>
          </div>
        </div>
      </form>
    </div>
  )
}
