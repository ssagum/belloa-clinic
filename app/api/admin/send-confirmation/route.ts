import { type NextRequest, NextResponse } from "next/server"

// 안전한 JSON 응답 생성 함수
function createJsonResponse(data: any, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: {
      "Content-Type": "application/json",
    },
  })
}

interface ReservationConfirmationData {
  reservationId: string
  userName: string
  userEmail?: string
  reservationDate: string
  reservationTime: string
  eventTitle?: string
  programTitle?: string
  totalAmount: number
  selectedItems: any[]
}

export async function POST(request: NextRequest) {
  try {
    let body
    try {
      body = await request.json()
    } catch (parseError) {
      console.error("JSON parse error:", parseError)
      return createJsonResponse(
        {
          success: false,
          error: "잘못된 요청 형식입니다.",
        },
        400,
      )
    }

    const { reservationId } = body

    if (!reservationId) {
      return createJsonResponse(
        {
          success: false,
          error: "예약 ID가 필요합니다.",
        },
        400,
      )
    }

    // 환경 변수 확인
    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_ANON_KEY) {
      return createJsonResponse(
        {
          success: false,
          error: "데이터베이스 설정이 완료되지 않았습니다.",
        },
        500,
      )
    }

    // Supabase 클라이언트 동적 import
    let supabase
    try {
      const { createClient } = await import("@supabase/supabase-js")
      supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!)
    } catch (importError) {
      console.error("Failed to import Supabase client:", importError)
      return createJsonResponse(
        {
          success: false,
          error: "데이터베이스 클라이언트 초기화 실패",
        },
        500,
      )
    }

    // 예약 정보 조회
    const { data: reservation, error: fetchError } = await supabase
      .from("reservations")
      .select("*")
      .eq("id", reservationId)
      .single()

    if (fetchError || !reservation) {
      console.error("Error fetching reservation:", fetchError)
      return createJsonResponse(
        {
          success: false,
          error: "예약 정보를 찾을 수 없습니다.",
        },
        404,
      )
    }

    // 알림톡 발송
    const confirmationResult = await sendKakaoConfirmation({
      reservationId: reservation.id,
      userName: reservation.user_name,
      userEmail: reservation.user_email,
      reservationDate: reservation.reservation_date,
      reservationTime: reservation.reservation_time,
      eventTitle: reservation.event_title,
      programTitle: reservation.program_title,
      totalAmount: reservation.total_amount,
      selectedItems: reservation.selected_items || [],
    })

    if (!confirmationResult.success) {
      return createJsonResponse(
        {
          success: false,
          error: confirmationResult.error || "알림톡 발송에 실패했습니다.",
        },
        500,
      )
    }

    // 예약 상태를 'confirmed'로 업데이트 (이미 confirmed인 경우 notification_sent 플래그 추가)
    const { error: updateError } = await supabase
      .from("reservations")
      .update({
        status: "confirmed",
        notification_sent: true,
        updated_at: new Date().toISOString(),
      })
      .eq("id", reservationId)

    if (updateError) {
      console.error("Error updating reservation status:", updateError)
      // 알림톡은 발송되었지만 상태 업데이트 실패
      return createJsonResponse({
        success: true,
        message: "알림톡은 발송되었지만 예약 상태 업데이트에 실패했습니다.",
        confirmationResult,
      })
    }

    return createJsonResponse({
      success: true,
      message: "예약 확인 알림톡이 성공적으로 발송되었습니다.",
      confirmationResult,
    })
  } catch (error) {
    console.error("API Error:", error)
    return createJsonResponse(
      {
        success: false,
        error: `서버 오류: ${error instanceof Error ? error.message : "알 수 없는 오류"}`,
      },
      500,
    )
  }
}

async function sendKakaoConfirmation(data: ReservationConfirmationData) {
  try {
    const REST_API_KEY = process.env.KAKAO_REST_API_KEY
    const SENDER_KEY = process.env.KAKAO_SENDER_KEY

    if (!REST_API_KEY || !SENDER_KEY) {
      console.error("Kakao API keys not configured")
      return {
        success: false,
        error: "카카오 API 키가 설정되지 않았습니다.",
      }
    }

    // 선택한 시술 목록 텍스트 생성
    const treatmentList = data.selectedItems.map((item: any, index: number) => `${index + 1}. ${item.name}`).join("\n")

    const message = `🏥 벨로아 의원 예약 확인

안녕하세요, ${data.userName}님!
예약이 확정되었습니다.

📅 예약 정보
• 날짜: ${data.reservationDate}
• 시간: ${data.reservationTime}
• 프로그램: ${data.eventTitle || data.programTitle}

💰 예상 금액: ${data.totalAmount.toLocaleString()}원

🔸 선택 시술:
${treatmentList}

📞 문의사항이 있으시면 언제든 연락주세요.
전화: 0507-1328-7579

감사합니다.`

    // 개발 환경에서는 성공으로 처리 (실제 알림톡 설정이 없을 수 있음)
    if (process.env.NODE_ENV === "development") {
      console.log("Development mode: Simulating successful notification")
      console.log("Message would be:", message)
      return {
        success: true,
        message: "개발 환경에서 알림톡 발송 시뮬레이션 완료",
        data: { message },
      }
    }

    // 실제 카카오 알림톡 API 호출
    const response = await fetch("https://kapi.kakao.com/v1/alimtalk/template/send", {
      method: "POST",
      headers: {
        Authorization: `KakaoAK ${REST_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sender_key: SENDER_KEY,
        template_code: "RESERVATION_CONFIRM", // 실제 승인받은 템플릿 코드
        receiver_id: data.userEmail || data.userName, // 실제로는 카카오 사용자 ID 필요
        message: {
          text: message,
        },
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error("Kakao API error:", errorData)

      return {
        success: false,
        error: `카카오 알림톡 발송 실패: ${response.status}`,
      }
    }

    const result = await response.json()
    console.log("Kakao notification sent successfully:", result)

    return {
      success: true,
      message: "알림톡이 성공적으로 발송되었습니다.",
      data: result,
    }
  } catch (error) {
    console.error("Error sending Kakao confirmation:", error)

    // 개발 환경에서는 에러를 성공으로 처리
    if (process.env.NODE_ENV === "development") {
      console.log("Development mode: Simulating successful notification despite error")
      return {
        success: true,
        message: "개발 환경에서 알림톡 발송 시뮬레이션 완료",
      }
    }

    return {
      success: false,
      error: error instanceof Error ? error.message : "알림톡 발송 중 오류가 발생했습니다.",
    }
  }
}
