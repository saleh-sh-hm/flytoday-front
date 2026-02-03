"use client"
import styles from "./flight.module.css"
import SearchForm from "../components/SearchForm/SearchForm"
import useSearch from "../contexts/SearchContext/SearchContext"

export default function FlightPage() {

  const { search, setSearch } = useSearch()

  return (
    <div>
      <h2 className={styles.Titr}>بلیط هواپیما</h2>
      <div className={styles.main}>
        <SearchForm bordered/>
        <p className={styles.discr}>
          خرید بلیط هواپیما در فلای تودی با دسترسی به بیش از ۹۰۰ ایرلاین داخلی و خارجی معتبر 
          در سرتاسر جهان امکانپذیر است.
          شما می‌توانید با مقایسه قیمت ایرلاین‌ها، به راحتی بلیط هواپیما
          ارزان را جستجو کرده و خریداری کنید.
          کاربران می‌توانند علاوه بر خرید بلیط هواپیما خارجی و داخلی، پروازهای داخلی کشورهای دیگر مانند تورنتو - ونکوور یا
          حتی پروازهای بین شهری بین‌المللی مانند برلین - پاریس را نیز به صورت ریالی خریداری کنند.
          فلای تودی با ارائه ابزارهای متنوع، خرید بلیط هواپیما با مناسب‌ترین قیمت را امکانپذیر کرده است.
          همچنین فلای تودی سایر خدمات سفر شامل رزرو هتل، ویزا، تور، بیمه مسافرتی و ... را 
          نیز از طریق وبسایت و اپلیکیشن خود به کاربران ارائه می‌دهد.
        </p>
        <div className={styles.imgRow}>
          <div className={styles.imgPos} 
          onClick={() => setSearch({ origin: "تهران" , destination: "مشهد" , date: "05/05/1405"})}
          >
            <img src="/City/tehran.jpg" alt="tehran" />
            <p className={styles.imgText}>بلیط تهران</p>
          </div>
          <div className={styles.imgPos}>
            <img src="/City/kashsan.jpg" alt="kashan" />
            <p className={styles.imgText}>بلیط کاشان</p>
          </div>
          <div className={styles.imgPos}>
            <img src="/City/rasht.jpg" alt="rasht" />
            <p className={styles.imgText}>بلیط رشت</p>
          </div>
          <div className={styles.imgPos}>
            <img src="/City/ahvaz.jpg" alt="ahvaz" />
            <p className={styles.imgText}>بلیط اهواز</p>
          </div>
          <div className={styles.imgPos}>
            <img src="/City/shiraz.jpg" alt="shiraz" />
            <p className={styles.imgText}>بلیط شیراز</p>
          </div>
        </div>
        <div className={styles.imgRow}>
          <div className={styles.imgPos}>
            <img src="/City/isfahan.jpg" alt="isfahan" />
            <p className={styles.imgText}>بلیط اصفهان</p>
          </div>
          <div className={styles.imgPos}>
            <img src="/City/lorestan.jpg" alt="lorestan" />
            <p className={styles.imgText}>بلیط خرم آباد</p>
          </div>
          <div className={styles.imgPos}>
            <img src="/City/hormoz.jpg" alt="hormoz" />
            <p className={styles.imgText}>بلیط هرمزگان</p>
          </div>
          <div className={styles.imgPos}>
            <img src="/City/tehran.jpg" alt="tehran" />
            <p className={styles.imgText}>بلیط تهران</p>
          </div>
          <div className={styles.imgPos}>
            <img src="/City/tehran.jpg" alt="tehran" />
            <p className={styles.imgText}>بلیط تهران</p>
          </div>
        </div>
      </div>
    </div>
  )
}

