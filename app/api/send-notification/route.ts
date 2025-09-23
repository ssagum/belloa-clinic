import { type NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(request: NextRequest) {
  try {
    const reservationData = await request.json()

    // 이메일 발송
    await sendEmailNotification(reservationData)

    // 추후 카카오톡 메시지도 여기서 발송
    // await sendKakaoMessage(reservationData)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("알림 발송 실패:", error)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}

async function sendEmailNotification(data: any) {
  const transporter = nodemailer.createTransporter({
    // 이메일 설정
  })

  await transporter.sendMail({
    from: "noreply@beloaclinic.com",
    to: data.user.email,
    subject: "벨로아 의원 예약 확인",
    html: `
      <h2>예약이 완료되었습니다!</h2>
      <p>안녕하세요, ${data.user.name}님!</p>
      <p>예약일시: ${data.selectedDate} ${data.selectedTime}</p>
      <p>예상금액: ${data.totalAmount.toLocaleString()}원</p>
    `,
  })
}
