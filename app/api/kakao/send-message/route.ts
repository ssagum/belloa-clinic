import { type NextRequest, NextResponse } from "next/server"

interface ReservationData {
  user: {
    name: string
    gender?: string
    ageRange?: string
    email?: string
  }
  selectedItems: string[]
  selectedDate: string
  selectedTime: string
  totalAmount: number
  eventTitle: string
}

export async function POST(request: NextRequest) {
  try {
    const reservationData: ReservationData = await request.json()

    // 카카오톡 알림톡 발송
    const result = await sendKakaoAlimtalk(reservationData)

    return NextResponse.json({ success: true, result })
  } catch (error) {
    console.error("카카오톡 메시지 발송 실패:", error)
    return NextResponse.json({ success: false, error: "메시지 발송에 실패했습니다." }, { status: 500 })
  }
}

async function sendKakaoAlimtalk(data: ReservationData) {
  const REST_API_KEY = process.env.KAKAO_REST_API_KEY
  const SENDER_KEY = process.env.KAKAO_SENDER_KEY // 발신프로필 키

  if (!REST_API_KEY || !SENDER_KEY) {
    throw new Error("카카오 API 키가 설정되지 않았습니다.")
  }

  // 알림톡 메시지 템플릿 (사전에 카카오에서 승인받은 템플릿)
  const templateCode = "RESERVATION_CONFIRM" // 템플릿 코드

  const messageData = {
    sender_key: SENDER_KEY,
    template_code: templateCode,
    receiver_id: data.user.email, // 또는 카카오 사용자 ID
    message: {
      text: `안녕하세요, ${data.user.name}님!
벨로아 의원 예약이 완료되었습니다.

📅 예약일시: ${data.selectedDate} ${data.selectedTime}
💰 예상금액: ${data.totalAmount.toLocaleString()}원
🎯 이벤트: ${data.eventTitle}

궁금한 사항이 있으시면 언제든 문의해주세요.
감사합니다.`,
      button_name: "예약확인",
      button_url: `https://www.beloaclinic.com/reservation/${Date.now()}`,
    },
  }

  const response = await fetch("https://kapi.kakao.com/v1/alimtalk/template/send", {
    method: "POST",
    headers: {
      Authorization: `KakaoAK ${REST_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(messageData),
  })

  if (!response.ok) {
    throw new Error(`카카오 API 오류: ${response.status}`)
  }

  return await response.json()
}
