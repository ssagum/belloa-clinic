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

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const date = searchParams.get("date")
    const status = searchParams.get("status") || "confirmed"
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "20")
    const offset = (page - 1) * limit

    console.log("Admin reservations API called with params:", { date, status, page, limit })

    // 환경 변수 확인
    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_ANON_KEY) {
      console.error("Supabase environment variables not configured")
      return createJsonResponse(
        {
          success: false,
          error: "데이터베이스 설정이 완료되지 않았습니다.",
          reservations: [],
          pagination: {
            page: 1,
            limit: 20,
            total: 0,
            totalPages: 0,
          },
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
          reservations: [],
          pagination: {
            page: 1,
            limit: 20,
            total: 0,
            totalPages: 0,
          },
        },
        500,
      )
    }

    // 테이블 존재 여부 확인
    try {
      const { error: testError } = await supabase.from("reservations").select("id").limit(1)

      if (testError) {
        console.log("Table test error:", testError)

        // 테이블이 존재하지 않는 경우
        if (testError.code === "42P01" || testError.message?.includes("does not exist")) {
          return createJsonResponse({
            success: true,
            reservations: [],
            pagination: {
              page: 1,
              limit: 20,
              total: 0,
              totalPages: 0,
            },
            message: "예약 테이블이 아직 생성되지 않았습니다.",
          })
        }

        // 기타 데이터베이스 오류
        return createJsonResponse(
          {
            success: false,
            error: `데이터베이스 오류: ${testError.message}`,
            reservations: [],
            pagination: {
              page: 1,
              limit: 20,
              total: 0,
              totalPages: 0,
            },
          },
          500,
        )
      }
    } catch (testException) {
      console.error("Database test exception:", testException)
      return createJsonResponse(
        {
          success: false,
          error: "데이터베이스 연결 실패",
          reservations: [],
          pagination: {
            page: 1,
            limit: 20,
            total: 0,
            totalPages: 0,
          },
        },
        500,
      )
    }

    // 실제 데이터 조회
    try {
      let query = supabase
        .from("reservations")
        .select("*", { count: "exact" })
        .eq("status", status)
        .order("reservation_date", { ascending: true })
        .order("reservation_time", { ascending: true })
        .range(offset, offset + limit - 1)

      // 날짜 필터 추가
      if (date && date.trim() !== "") {
        query = query.eq("reservation_date", date)
      }

      const { data, error, count } = await query

      if (error) {
        console.error("Query error:", error)
        return createJsonResponse(
          {
            success: false,
            error: `데이터 조회 실패: ${error.message}`,
            reservations: [],
            pagination: {
              page: 1,
              limit: 20,
              total: 0,
              totalPages: 0,
            },
          },
          500,
        )
      }

      console.log(`Successfully fetched ${data?.length || 0} reservations`)

      return createJsonResponse({
        success: true,
        reservations: data || [],
        pagination: {
          page,
          limit,
          total: count || 0,
          totalPages: Math.ceil((count || 0) / limit),
        },
      })
    } catch (queryException) {
      console.error("Query exception:", queryException)
      return createJsonResponse(
        {
          success: false,
          error: "데이터 조회 중 오류 발생",
          reservations: [],
          pagination: {
            page: 1,
            limit: 20,
            total: 0,
            totalPages: 0,
          },
        },
        500,
      )
    }
  } catch (mainError) {
    console.error("Main API error:", mainError)
    return createJsonResponse(
      {
        success: false,
        error: `서버 오류: ${mainError instanceof Error ? mainError.message : "알 수 없는 오류"}`,
        reservations: [],
        pagination: {
          page: 1,
          limit: 20,
          total: 0,
          totalPages: 0,
        },
      },
      500,
    )
  }
}

export async function PATCH(request: NextRequest) {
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

    const { id, status, notes } = body

    console.log("Updating reservation:", { id, status, notes })

    if (!id || !status) {
      return createJsonResponse(
        {
          success: false,
          error: "예약 ID와 상태가 필요합니다.",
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

    const { data, error } = await supabase
      .from("reservations")
      .update({
        status,
        notes,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select()
      .single()

    if (error) {
      console.error("Update error:", error)
      return createJsonResponse(
        {
          success: false,
          error: `예약 상태 업데이트 실패: ${error.message}`,
        },
        500,
      )
    }

    console.log("Successfully updated reservation:", data)

    return createJsonResponse({
      success: true,
      reservation: data,
    })
  } catch (mainError) {
    console.error("PATCH API error:", mainError)
    return createJsonResponse(
      {
        success: false,
        error: `서버 오류: ${mainError instanceof Error ? mainError.message : "알 수 없는 오류"}`,
      },
      500,
    )
  }
}
