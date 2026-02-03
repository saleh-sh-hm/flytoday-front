"use client"

import { useRouter,useSearchParams } from "next/navigation"
import { useState,useEffect } from "react"
import styles from "./reserve.module.css"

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
  origin_airport: string
  dest_airport: string
  airplane_model: string
}

type Passenger = {
  firstName: string
  lastName: string
  birthDate: string
  gender: string
  nationality: string
  nationalId: string
}

async function getFlight(flightId:string) {
  const response = await fetch(
    `http://127.0.0.1:8000/ticket/${flightId}/`,
    { cache: "no-store" }
  )

  return response.json()
}

export default function ReservePage(){
  const router = useRouter()
  const searchParams = useSearchParams()

  const flightId = searchParams.get("flightId")
  const passengersCount = Number(searchParams.get("passengers") ?? 1)

  const [flight, setFlight] = useState<Flight | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const [contact,setContact] = useState({
    email: "",
    phone: "",
    country: "",
  })

  const [passengers, setPassengers] = useState<Passenger[]>([])
  
  useEffect(() => {
  if (!flightId) return

      getFlight(flightId).then(data => {
        setFlight(data)
      })
  }, [flightId])



  useEffect(() => {
    const initialPassengers = Array.from({length: passengersCount}, () => ({
      firstName: "",
      lastName: "",
      birthDate: "",
      gender: "مرد",
      nationality: "ایرانی",
      nationalId: "",
    }))

    setPassengers(initialPassengers)
  }, [passengersCount])

  const handlePassengerChange = (
    index: number,
    field: keyof Passenger,
    value: string) => {
      setPassengers (prev => {
        const updated = [...prev]
        updated[index] = {...updated[index], [field]:value}
        return updated
      })
    }

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzc0NTA3NTk0LCJpYXQiOjE3NjkzMjM1OTQsImp0aSI6ImYzMDE1OGE4YWQ2YzRlY2ZhYzgzMzhhMTQwZTMyZjI2IiwidXNlcl9pZCI6IjcifQ.gJHMLheLziHFoMy7wzjWNgRN7OFOFL7W2Dgzrh3hsFA"

const handleReserve = async () => {
  setError(null)
  setSuccessMessage(null)

  try {

    const apiPassengers = passengers.map(p => ({
      first_name: p.firstName,
      last_name: p.lastName,
      national_id: p.nationalId,
      birth_date: p.birthDate,
      gender: p.gender,
      nationality: p.nationality,
    }))

    const response = await fetch(
      `http://127.0.0.1:8000/ticket/${flightId}/book_flight/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${TOKEN}`
        },
        body: JSON.stringify({
          passengers: apiPassengers
        })
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data?.detail || "خطا در انجام رزرو")
    }

    if (data === "رزرو با موفقیت انجام شد") {
      setSuccessMessage(data)
    } else {
      throw new Error("پاسخ نامعتبر از سرور")
    }

  } 
  
  catch (error: any) {
    setError(error.message || "مشکلی در ثبت رزرو رخ داد")
  }
}

function Countdown() {
  const [time, setTime] = useState(1200)

  useEffect(() => {
    if (time === 0) router.push("/flight")

    const interval = setInterval(() => {
      setTime(prev => prev - 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [time])

  return <p style={{fontFamily: "vazir-digit", width: "30px"}}>{time}</p>
}


  if (!flight) return <p>پرواز پیدا نشد</p>
  if (successMessage) return (
    <div className={styles.endMessage}>
      <p>{successMessage}</p>
    </div>
  )
  if (error) return (
    <p className={styles.endMessage}>{error}</p>
  )

  return(
    <div className={styles.main}>
      <div>
        <div className={styles.flightCard}>
          <div className={styles.flightTitle}>
            <div style={{display: "flex", alignItems: "center", gap: "10px"}}>
              <p style={{transform: "scaleX(-1)", fontSize: "30px", lineHeight: "0"}}> 🛫︎ </p>
              <p className={styles.titrSpace}> پرواز رفت: {flight.destination}  به  {flight.origin}</p>
            </div>
            <button className={styles.changeBtn} onClick={() => router.push("/flight")}>تغییر بلیط</button>
          </div>
          <div className={styles.midContent}>
            <div className={styles.timeSection}>
              <div style={{display: "flex",flexDirection: "column", alignItems:"center",lineHeight:"0"}}>
                <p style={{fontSize: "17px"}}>{flight.depart_time}</p>
                <p style={{color: "gray", fontSize: "12px"}}>یکشنبه 12 بهمن</p>
              </div>
              <p className={styles.duration}>1 ساعت و 30 دقیقه</p>
              <div style={{display: "flex",flexDirection: "column", alignItems:"center",lineHeight:"0"}}>
                <p style={{fontSize: "17px"}}>{flight.arrival_time}</p>
                <p style={{color: "gray", fontSize: "12px"}}>یکشنبه 12 بهمن</p>
              </div>
            </div>
            <div className={styles.flash}>
              <p style={{lineHeight: "0"}}>THR</p>
              <div style={{transform: "rotate(90deg)", fontSize: "30px", lineHeight: "30px"}}>✈</div>
              <div className={styles.verticalLine}></div>
              <div style={{fontSize: "18px", lineHeight: "5px"}}>○</div>
              <p style={{lineHeight: "0"}}>MHD</p>
            </div>
            <div className={styles.discr}>
              <div style={{lineHeight: "12px", paddingBottom: "5px"}}>
                <p style={{fontSize: "14px"}}>{flight.origin_airport}</p>
                <p style={{color: "gray"}}>{flight.origin}،ایران</p>
              </div>
              <div style={{lineHeight: "20px"}}>
                <p style={{whiteSpace: "pre"}}><img style={{width: "18px", height: "18px"}} src="/airlineLogo.webp" alt="airlineLogo" />     {flight.airline} . {flight.flight_number}</p>
                <p><span className={styles.flightDetails}>✈︎     </span>نوع هواپیما  {flight.airplane_model}</p>
                <p><span className={styles.flightDetails}>🧳︎     </span>بار مجاز KG {flight.allowed_luggage}</p>
                <p><span className={styles.flightDetails}>🪑︎     </span>کابین {flight.cabin_class}</p>
                <p><span className={styles.flightDetails}>🎫︎     </span>کلاس نرخی Y</p>
              </div>
              <div style={{lineHeight: "12px",paddingTop: "5px"}}>
                <p style={{fontSize: "14px"}}>{flight.dest_airport}</p>
                <p style={{color: "gray"}}>{flight.destination}،ایران</p>
              </div>
            </div>
          </div>
        </div>
        <p>لطفا از صحت اطلاعات وارد شده (شماره موبایل و ایمیل) اطمینان حاصل کنید تا در مواقع ضروری امکان تماس با شما فراهم باشد.</p>
        
        <div className={styles.inputContact}>
          <input 
          placeholder="ایمیل" 
          value={contact.email} 
          onChange={e => setContact({...contact, email: e.target.value})} 
          className={styles.inputEmail}
          />

          <input 
          placeholder="شماره موبایل" 
          value = {contact.phone} 
          onChange={e => setContact({...contact, phone: e.target.value})}
          className={styles.inputPhone}
          />

          <input 
          placeholder="کشور" 
          value = {contact.country} 
          onChange={e => setContact({...contact, country: e.target.value})}
          className={styles.inputCountry}
          />
        </div>

        <h3 style={{fontSize: "16px"}}>اطلاعات مسافران</h3>
        <div>
          {passengers.map((p, index) => (
            <div key={index}>
              <h4> مسافر {index + 1} </h4>
              <div className={styles.inputs}>
                <div className={styles.row}>
                  <input
                    className={styles.personInfo}
                    placeholder="نام"
                    value={p.firstName}
                    onChange={e => handlePassengerChange(index, "firstName", e.target.value)}
                  />

                  <input
                    className={styles.personInfo}
                    placeholder="نام خانوادگی"
                    value={p.lastName}
                    onChange={e => handlePassengerChange(index, "lastName", e.target.value)}
                  />
                </div>

                <div className={styles.row}>
                  <input
                    className={styles.personInfo}
                    placeholder="تاریخ تولد"
                    type="date"
                    value={p.birthDate}
                    onChange={e => handlePassengerChange(index, "birthDate", e.target.value)}
                  />

                  <select
                    className={styles.genderField}
                    value={p.gender}
                    onChange={e => handlePassengerChange(index, "gender", e.target.value)}
                  >
                    <option disabled hidden>جنسیت</option>
                    <option value="مرد">مرد</option>
                    <option value="زن">زن</option>
                  </select>
                </div>

                <div className={styles.row}>
                  <input
                    className={styles.personInfo}
                    placeholder="ملیت"
                    value={p.nationality}
                    onChange={e => handlePassengerChange(index, "nationality", e.target.value)} />

                  <input
                    className={styles.personInfo}
                    placeholder="کد ملی"
                    value={p.nationalId}
                    onChange={e => handlePassengerChange(index, "nationalId", e.target.value)} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.navbar}>
        <div className={styles.timer}>
          <p>زمان باقی مانده:</p>
          <Countdown/>
          <p style={{color: "rgb(40, 92, 206)", fontSize: "12px"}}>مرحله قبل</p>
        </div>

        <div className={styles.totalPrice}>
          <div className={styles.calculate}>
            <p>صورتحساب</p>
            <hr className={styles.hr}/>
            <div className={styles.detail}>
              <div className={styles.detailParagraph}>
                <p className={styles.rightContent}>مسافر×{passengersCount}</p>
                <p style={{fontFamily: "vazir-digit"}}>{(flight.price * passengersCount).toLocaleString("fa-IR")} ریال</p>
              </div>
              <hr className={styles.hr}/>
              <div className={styles.detailParagraph}>
                <p className={styles.rightContent}>مالیات و عوارض</p>
                <p style={{fontFamily: "vazir-digit"}}>{(flight.price * passengersCount * 0.1).toLocaleString("fa-IR")} ریال</p>
              </div>
            </div>
          </div>

          <hr className={styles.hr}/>

          <div className={styles.sumContainer}>
            <div className={styles.finalPriceContainer}>
              <p>مبلغ قابل پرداخت</p>
              <p className={styles.finalPrice}>{((flight.price * passengersCount) + (flight.price * passengersCount * 0.1)).toLocaleString("fa-IR")} ریال</p>
            </div>
            <button
              className={styles.buy}
              onClick={handleReserve}
            >
              ادامه فرایند خرید
            </button>
          </div>
        </div>

        <div className={styles.scoreBox}>
          <div style={{display: "flex",alignItems: "center", justifyContent:"space-between"}}>
            <div style={{display: "flex",alignItems: "center", gap: "5px"}}>
              <p style={{fontSize: "25px", paddingRight: "10px"}}>◯</p>
              <p>امتیاز باشگاه مشتریان</p>
            </div>
            <p style={{ paddingLeft: "10px",fontFamily: "vazir-digit"}}>39 امتیاز</p>
          </div>
          <p style={{fontSize: "12px",paddingRight: "15px"}}>بعد از اتمام پرواز امتیاز دریافتی به حساب کاربری </p>
          <p style={{fontSize: "12px",paddingRight: "15px",lineHeight: "0", paddingBottom:"10px"}}>افزوده میشود.</p>
        </div>
      </div>
    </div>
  )
}
