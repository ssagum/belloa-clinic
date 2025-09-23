import { NextResponse } from "next/server"

export async function GET() {
  try {
    // 서버에서만 접근 가능한 환경변수
    const kakaoJsKey = process.env.KAKAO_JAVASCRIPT_KEY

    if (!kakaoJsKey) {
      return NextResponse.json({ error: "Kakao configuration not found" }, { status: 500 })
    }

    return NextResponse.json({
      javascriptKey: kakaoJsKey,
    })
  } catch (error) {
    console.error("Kakao config error:", error)
    return NextResponse.json({ error: "Failed to get Kakao configuration" }, { status: 500 })
  }
}
