import { type NextRequest, NextResponse } from "next/server"
import { createReservation, checkTimeSlotAvailability } from "@/lib/supabase"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log("Received reservation request:", body)

    // 입력 데이터 검증
    const requiredFields = ["user_name", "reservation_date", "reservation_time"]
    const missingFields = requiredFields.filter((field) => !body[field])

    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: `필수 필드가 누락되었습니다: ${missingFields.join(", ")}`,
        },
        { status: 400 },
      )
    }

    // 날짜 형식 검증
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/
    if (!dateRegex.test(body.reservation_date)) {
      return NextResponse.json(
        {
          success: false,
          error: "올바르지 않은 날짜 형식입니다. YYYY-MM-DD 형식을 사용해주세요.",
        },
        { status: 400 },
      )
    }

    // 시간 형식 검증
    const timeRegex = /^\d{2}:\d{2}$/
    if (!timeRegex.test(body.reservation_time)) {
      return NextResponse.json(
        {
          success: false,
          error: "올바르지 않은 시간 형식입니다. HH:MM 형식을 사용해주세요.",
        },
        { status: 400 },
      )
    }

    // 과거 날짜 체크
    const reservationDate = new Date(body.reservation_date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    reservationDate.setHours(0, 0, 0, 0)

    if (reservationDate < today) {
      return NextResponse.json(
        {
          success: false,
          error: "과거 날짜로는 예약할 수 없습니다.",
        },
        { status: 400 },
      )
    }

    // 일요일 체크
    if (reservationDate.getDay() === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "일요일은 휴무일입니다.",
        },
        { status: 400 },
      )
    }

    // 시간 슬롯 가용성 확인
    const isAvailable = await checkTimeSlotAvailability(body.reservation_date, body.reservation_time)
    if (!isAvailable) {
      return NextResponse.json(
        {
          success: false,
          error: "선택하신 시간은 이미 예약되어 있습니다.",
        },
        { status: 409 },
      )
    }

    // 예약 데이터 준비
    const reservationData = {
      user_name: body.user_name,
      user_email: body.user_email || null,
      user_gender: body.user_gender || null,
      user_age_range: body.user_age_range || null,
      reservation_date: body.reservation_date,
      reservation_time: body.reservation_time,
      selected_items: body.selected_items || [],
      total_amount: body.total_amount || 0,
      event_title: body.event_title || null,
      program_title: body.program_title || null,
      reservation_type: body.reservation_type || "general",
      notes: body.notes || null,
      notification_sent: false, // 초기값은 false
    }

    console.log("Creating reservation with data:", reservationData)

    const reservation = await createReservation(reservationData)

    return NextResponse.json({
      success: true,
      message: "예약이 성공적으로 생성되었습니다.",
      reservation: reservation,
    })
  } catch (error) {
    console.error("API Error in reservations:", error)

    const errorMessage = error instanceof Error ? error.message : "예약 처리 중 오류가 발생했습니다."

    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
      },
      { status: 500 },
    )
  }
}
