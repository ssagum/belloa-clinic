import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.SUPABASE_URL!
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface Reservation {
  id?: string
  user_name: string
  user_email?: string
  user_gender?: "female" | "male"
  user_age_range?: string
  reservation_date: string
  reservation_time: string
  selected_items: any[]
  total_amount: number
  event_title?: string
  program_title?: string
  reservation_type: "event" | "program"
  status?: "confirmed" | "cancelled" | "completed"
  created_at?: string
  updated_at?: string
}

export const getReservedTimes = async (date: string): Promise<string[]> => {
  try {
    console.log("Fetching reserved times for date:", date)

    // 날짜 형식 검증
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/
    if (!dateRegex.test(date)) {
      console.error("Invalid date format:", date)
      return []
    }

    const { data, error } = await supabase
      .from("reservations")
      .select("reservation_time")
      .eq("reservation_date", date)
      .in("status", ["confirmed"])

    if (error) {
      console.error("Supabase error:", error)
      // 테이블이 존재하지 않는 경우에도 빈 배열 반환
      if (error.code === "42P01" || error.message?.includes("does not exist")) {
        console.log("Reservations table not found, returning empty array")
        return []
      }
      return []
    }

    const reservedTimes = data?.map((reservation) => reservation.reservation_time) || []
    console.log("Reserved times found:", reservedTimes)
    return reservedTimes
  } catch (error) {
    console.error("Error in getReservedTimes:", error)
    return []
  }
}

export const createReservation = async (
  reservation: Omit<Reservation, "id" | "created_at" | "updated_at">,
): Promise<Reservation> => {
  try {
    console.log("Creating reservation:", reservation)

    const { data, error } = await supabase
      .from("reservations")
      .insert([
        {
          ...reservation,
          status: "confirmed",
          notification_sent: false, // 기본값 설정
        },
      ])
      .select()
      .single()

    if (error) {
      console.error("Supabase error creating reservation:", error)
      throw new Error(`예약 생성 실패: ${error.message}`)
    }

    console.log("Reservation created successfully:", data)
    return data
  } catch (error) {
    console.error("Error creating reservation:", error)
    throw error
  }
}

export const checkTimeSlotAvailability = async (date: string, time: string): Promise<boolean> => {
  try {
    const { data, error } = await supabase
      .from("reservations")
      .select("id")
      .eq("reservation_date", date)
      .eq("reservation_time", time)
      .eq("status", "confirmed")
      .limit(1)

    if (error) {
      console.error("Error checking availability:", error)
      // 에러가 발생해도 예약 가능한 것으로 처리 (테이블이 없는 경우 등)
      return true
    }

    return !data || data.length === 0
  } catch (error) {
    console.error("Error in checkTimeSlotAvailability:", error)
    return true
  }
}
