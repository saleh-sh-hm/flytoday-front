import Link from "next/link"
import styles from "./header.module.css"

export default function Header(){
  return(
    <header className={styles.main}>
      <div className={styles.container}>
        <div className={styles.rightContent}>
          <img src="/logo.svg" alt="logo"/>
          <Link href="/flight">
            <button className={styles.flightButton}>پرواز</button>
          </Link>
          <p>هتل</p>
          <p>قطار</p>
          <div style={{display: "flex", fontSize: "14px", gap: "8px", lineHeight: "0"}}>
            <p> بیشتر</p>
            <p style={{transform: "rotate(-90deg)"}}>❯</p>
          </div>
        </div>
        <div className= {styles.leftContent}>
          <button className={styles.btResidence}>میزبان شوید</button>
          <button className={styles.btApp}>دریافت اَپ <span style={{fontSize: "20px", lineHeight:"0", color: "rgb(40, 92, 206)"}}>📥︎</span></button>
          <button className={styles.btLogin}><span style={{fontSize: "22px", lineHeight:"0"}}>👤︎</span> ورود | ثبت نام</button>
        </div>
      </div>
    </header>
  )
}