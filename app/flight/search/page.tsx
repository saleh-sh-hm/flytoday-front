import styles from "./search.module.css"
import Link from "next/link"
import {PriceFilter}  from "../../components/PriceFilter/PriceFilter"
import TopBar from "../../components/TopBar/TopBar"


type FlightProps = {
  searchParams: {
    origin?: string
    destination?: string
    date?: string
    passengers?: string
    price__gt?: string
    price__lt?: string
  }
}

type GetFlightsParams = {
  origin?: string
  destination?: string
  date?: string
  price_gt?: string
  price_lt?: string
}

type Flight = {
  id: string
  origin: string
  destination: string
  date: string
  depart_time: string
  arrival_time: string
  airline: string
  remaining_capacity: number
  price: number
  flight_number: string
  cabin_class: string
  allowed_luggage: number
}


async function getFlights(params: GetFlightsParams) : Promise<Flight[]> {
  const query = new URLSearchParams()

  if (params.origin) query.append("origin", params.origin)
  if (params.destination) query.append("destination", params.destination)
  if (params.date) query.append("date", params.date)
  if (params.price_gt) query.append("price__gt", params.price_gt)
  if (params.price_lt) query.append("price__lt", params.price_lt)

  const response = await fetch(
    `http://127.0.0.1:8000/ticket/?${query.toString()}`,
    { cache: "no-store" }
  )

  return response.json()
}


export default async function SearchPage({ searchParams }: FlightProps) {
  const { origin, destination, date, passengers, price__gt, price__lt } = await searchParams
  const passengerCount = Number(passengers)
  const flights = await getFlights({
    origin,
    destination,
    date,
    price_gt: price__gt,
    price_lt: price__lt
  })
  const filteredFlights = flights.filter(
    f => f.remaining_capacity >= passengerCount
  )

  return(
    <div className={styles.main}>
      <TopBar/>

      <div className={styles.body}>
        <div className={styles.navbar}>
          <p style={{fontFamily: "vazir-digit"}}>{filteredFlights.length} مورد پیدا شد</p>
          <p className={styles.priceTitle}>قیمت</p>

          <PriceFilter />
          <div className={styles.airlineFilter}>
            <p>ایرلاین ها</p>
            <div style={{display: "flex", justifyContent: "space-between"}}>
              <div className={styles.airlineItem}>
                <input type="checkbox" />
                <img src="/airlineLogo.webp" alt="airlineLogo" />
                <p>تابان</p>
              </div>
              <p style={{fontFamily: "vazir-digit"}}>39,600,000</p>
            </div>
            <div style={{display: "flex", justifyContent: "space-between"}}>
              <div className={styles.airlineItem}>
                <input type="checkbox" />
                <img src="/airlineLogo.webp" alt="airlineLogo" />
                <p>آسمان</p>
              </div>
              <p style={{fontFamily: "vazir-digit"}}>48,000,000</p>
            </div>
          </div>
        </div>

        <div className={styles.cardContainer}>
          <div style={{display: "flex",justifyContent: "center", width: "850px"}}>
            {filteredFlights.length === 0 && <h2>پروازی در این تاریخ نیست</h2>}
          </div>
          {filteredFlights.map(flight => 
            <div key={flight.id} className={styles.card}>
              <div className={styles.mainContent}>
                <div className={styles.flightInfo}>
                  <img src="/airlineLogo.webp" alt="airlineLogo" />
                  <div className={styles.airlineInfo}>
                    <p style={{fontSize: "15px"}}>{flight.airline}</p>
                    <p style={{fontSize: "12px"}}>{flight.flight_number}</p>
                  </div>
                </div>

                <div className={styles.locationInfo}>
                  <div className={styles.originDetails}>
                    <p style={{fontSize: "18px"}}>{flight.depart_time}</p>
                    <p>{flight.origin}</p>
                  </div>
                  <div  className={styles.durationBox}>
                    <button className={styles.duration}>1 ساعت و 30 دقیقه</button>
                    <div style={{display: "flex",alignItems: "center"}}>
                      <div className={styles.planeChar}>✈</div>
                      <div className={styles.line}>⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯</div>
                      <div style={{fontSize: "18px"}}>○</div>
                    </div>
                    <div style={{display: "flex", gap: "180px", fontSize: "10px"}}>
                      <p>THR</p>
                      <p>MHD</p>
                    </div>
                  </div>
                  <div className={styles.destDetails}>
                    <p style={{fontSize: "18px"}}>{flight.arrival_time}</p>
                    <p>{flight.destination}</p>
                  </div>
                </div>

                <div className={styles.detailInfo}>
                  <div className={styles.backColor}> <span style={{fontSize:"16px"}}>💼︎</span> {flight.allowed_luggage} کیلوگرم</div>
                  <div className={styles.backColor}>{flight.cabin_class}</div>
                  <div className={styles.capacity}>{flight.remaining_capacity} باقیمانده</div>
                </div>
              </div>

              <div className={styles.buyContainer}>
                <div className={styles.priceContainer}>
                  <p className={styles.price}>{flight.price.toLocaleString()}</p>
                  <p>ریال</p>
                </div>
                <Link href={`/flight/reserve?flightId=${flight.id}&passengers=${passengerCount}`} >
                  <button className={styles.buyButton}>جزئیات و خرید</button>
                </Link>
                <p className={styles.law}>بار و قوانین</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}