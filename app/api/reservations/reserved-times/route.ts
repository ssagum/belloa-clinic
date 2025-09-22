import { type NextRequest, NextResponse } from "next/server"
import { getReservedTimes } from "@/lib/supabase"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const date = searchParams.get("date")

    console.log("API: Fetching reserved times for date:", date)

    if (!date) {
      return NextResponse.json(
        {
          success: false,
          error: "날짜 파라미터가 필요합니다.",
        },
        { status: 400 },
      )
    }

    // 날짜 형식 검증 (YYYY-MM-DD)
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/
    if (!dateRegex.test(date)) {
      return NextResponse.json(
        {
          success: false,
          error: "올바르지 않은 날짜 형식입니다. YYYY-MM-DD 형식을 사용해주세요.",
        },
        { status: 400 },
      )
    }

    // 과거 날짜 체크
    const selectedDate = new Date(date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    selectedDate.setHours(0, 0, 0, 0)

    if (selectedDate < today) {
      return NextResponse.json(
        {
          success: false,
          error: "과거 날짜의 예약 정보는 조회할 수 없습니다.",
        },
        { status: 400 },
      )
    }

    const reservedTimes = await getReservedTimes(date)

    console.log("API: Reserved times retrieved:", reservedTimes)

    return NextResponse.json({
      success: true,
      reservedTimes,
    })
  } catch (error) {
    console.error("API Error:", error)

    // 에러가 발생해도 빈 배열을 반환하여 클라이언트가 정상 작동하도록 함
    return NextResponse.json({
      success: true,
      reservedTimes: [],
      error: "예약된 시간 조회 ��� 오류가 발생했습니다.",
    })
  }
}
