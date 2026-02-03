import styles from "./footer.module.css"

export default function Footer(){
  
  return(
    <footer className={styles.main}>
      <div className={styles.links}>
        <ul className={styles.list}>
          <h4>خدمات</h4>
          <p>بلیط هواپیما</p>
          <p>رزرو هتل</p>
          <p>بلیط قطار</p>
          <p>بلیط اتوبوس</p>
          <p>ویزا</p>
          <p>تور</p>
          <p>گشت شهری</p>
          <p>بیمه مسافرتی</p>
          <p>خرید ESIM</p>
          <p>کِی‌کُجا</p>
          <p>اطلاعات پرواز فرودگاه‌ها</p>
        </ul>
        <ul className={styles.list}>
          <h4>اطلاعات تکمیلی</h4>
          <p>راهنمای استرداد</p>
          <p>راهنمای خرید</p>
          <p>شرایط و قوانین</p>
          <p>سوالات متداول</p>
          <p>باشگاه مشتریان</p>
          <p>عوارض خروج از کشور</p>
          <p>راهکارهای سازمانی</p>
        </ul>
        <ul className={styles.list}>
          <h4>فلای تودی</h4>
          <p>درباره ما</p>
          <p>تماس با ما</p>
          <p>فرصت‌های شغلی</p>
          <p>مجله گردشگری</p>
          <p>سفر‌ کارت</p>
          <p>دریافت اپلیکیشن</p>
          <p>رسانه</p>
        </ul>
        <div className={styles.leftContent}>
          <p>زودتر از همه از پیشنهاد‌های ویژه و خبرها مطلع شوید</p>
          <input placeholder="آدرس ایمیل"/>
          <button>ثبت ایمیل</button>
          <p className={styles.contact}>تلفن پشتیبانی 42405000-021 | ایمیل پشتیبانی support@flytoday.ir</p>
        </div>
      </div>
      <p className={styles.bottomLink}>بلیط چارتر | ایرلاین ها | بلیط استانبول | بلیط دبی | بلیط مشهد | هتل استانبول | هتل دبی | هتل مشهد | هتل کیش
        |بلیط کیش | بلیط ترکیه | بلیط کانادا | بلیط آمریکا | بلیط لحظه آخری | ویزای دبی | تور دبی | تور استانبول | گشت شهری دبی
      </p>
      <p className={styles.trademark}>© 2025 فلای تودی, استفاده از مطالب این وب سایت فقط برای مقاصد غیر تجاری و با ذکر منبع بلامانع است. کلیه حقوق این سایت متعلق به <span className={styles.textBold}> فلای تودی </span> می‌باشد.</p>
    </footer>
  )
}