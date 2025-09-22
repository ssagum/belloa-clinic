"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Calendar,
  Clock,
  User,
  Mail,
  CheckCircle,
  XCircle,
  AlertCircle,
  MessageSquare,
  Loader2,
  Search,
  Filter,
} from "lucide-react"
import { format } from "date-fns"
import { ko } from "date-fns/locale"

interface Reservation {
  id: string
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
  status: "confirmed" | "cancelled" | "completed"
  notification_sent?: boolean
  notes?: string
  created_at: string
  updated_at: string
}

export default function AdminReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])
  const [statusFilter, setStatusFilter] = useState("confirmed")
  const [searchTerm, setSearchTerm] = useState("")
  const [sendingNotification, setSendingNotification] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchReservations()
  }, [selectedDate, statusFilter])

  const fetchReservations = async () => {
    setLoading(true)
    setError(null)

    try {
      const params = new URLSearchParams({
        date: selectedDate,
        status: statusFilter,
      })

      console.log("Fetching reservations with URL:", `/api/admin/reservations?${params}`)

      const response = await fetch(`/api/admin/reservations?${params}`, {
        method: "GET",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      })

      console.log("Response status:", response.status)
      console.log("Response headers:", Object.fromEntries(response.headers.entries()))

      // 응답이 JSON인지 확인
      const contentType = response.headers.get("content-type")
      if (!contentType || !contentType.includes("application/json")) {
        const textResponse = await response.text()
        console.error("Non-JSON response:", textResponse)
        throw new Error(`서버에서 올바르지 않은 응답을 받았습니다. Content-Type: ${contentType}`)
      }

      let result
      try {
        result = await response.json()
      } catch (jsonError) {
        console.error("JSON parsing failed:", jsonError)
        throw new Error("서버 응답을 파싱할 수 없습니다.")
      }

      console.log("API Response:", result)

      if (result.success) {
        setReservations(result.reservations || [])
        if (result.message) {
          console.log("Info message:", result.message)
        }
      } else {
        console.error("API returned error:", result.error)
        setError(result.error || "예약 목록을 불러오는데 실패했습니다.")
      }
    } catch (error) {
      console.error("Error fetching reservations:", error)
      const errorMessage = error instanceof Error ? error.message : "알 수 없는 오류가 발생했습니다."
      setError(`예약 목록을 불러오는 중 오류가 발생했습니다: ${errorMessage}`)
    } finally {
      setLoading(false)
    }
  }

  const sendConfirmationNotification = async (reservationId: string) => {
    setSendingNotification(reservationId)
    try {
      const response = await fetch("/api/admin/send-confirmation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ reservationId }),
      })

      const result = await response.json()

      if (result.success) {
        alert("예약 확인 알림톡이 성공적으로 발송되었습니다!")
        // 예약 목록 새로고침
        fetchReservations()
      } else {
        alert(result.error || "알림톡 발송에 실패했습니다.")
      }
    } catch (error) {
      console.error("Error sending confirmation:", error)
      alert("알림톡 발송 중 오류가 발생했습니다.")
    } finally {
      setSendingNotification(null)
    }
  }

  const updateReservationStatus = async (reservationId: string, newStatus: string) => {
    try {
      const response = await fetch("/api/admin/reservations", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: reservationId,
          status: newStatus,
        }),
      })

      const result = await response.json()

      if (result.success) {
        alert("예약 상태가 업데이트되었습니다.")
        fetchReservations()
      } else {
        alert(result.error || "상태 업데이트에 실패했습니다.")
      }
    } catch (error) {
      console.error("Error updating status:", error)
      alert("상태 업데이트 중 오류가 발생했습니다.")
    }
  }

  const getStatusBadge = (status: string, notificationSent?: boolean) => {
    switch (status) {
      case "confirmed":
        return (
          <div className="flex items-center gap-2">
            <Badge className="bg-green-100 text-green-800">확정</Badge>
            {notificationSent && (
              <Badge className="bg-blue-100 text-blue-800">
                <MessageSquare className="w-3 h-3 mr-1" />
                알림발송
              </Badge>
            )}
          </div>
        )
      case "cancelled":
        return <Badge className="bg-red-100 text-red-800">취소</Badge>
      case "completed":
        return <Badge className="bg-blue-100 text-blue-800">완료</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const getGenderText = (gender?: string) => {
    switch (gender) {
      case "female":
        return "여성"
      case "male":
        return "남성"
      default:
        return "정보없음"
    }
  }

  const filteredReservations = reservations.filter(
    (reservation) =>
      reservation.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (reservation.user_email && reservation.user_email.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (reservation.event_title && reservation.event_title.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (reservation.program_title && reservation.program_title.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">예약 관리</h1>

        {/* 필터 및 검색 */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-auto"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="confirmed">확정</SelectItem>
                <SelectItem value="cancelled">취소</SelectItem>
                <SelectItem value="completed">완료</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2 flex-1">
            <Search className="w-4 h-4 text-gray-500" />
            <Input
              placeholder="이름, 이메일, 프로그램명으로 검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
          </div>

          <Button onClick={fetchReservations} disabled={loading}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "새로고침"}
          </Button>
        </div>

        {/* 에러 메시지 */}
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        )}
      </div>

      {loading ? (
        <div className="text-center py-8">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>예약 목록을 불러오는 중...</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredReservations.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">
                  {error ? "오류로 인해 예약을 불러올 수 없습니다." : "선택한 조건에 맞는 예약이 없습니다."}
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredReservations.map((reservation) => (
              <Card key={reservation.id} className="border border-gray-200">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{reservation.user_name}님의 예약</CardTitle>
                    <div className="flex items-center gap-2">
                      {getStatusBadge(reservation.status, reservation.notification_sent)}
                      {reservation.status === "confirmed" && !reservation.notification_sent && (
                        <Button
                          size="sm"
                          onClick={() => sendConfirmationNotification(reservation.id)}
                          disabled={sendingNotification === reservation.id}
                          className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          {sendingNotification === reservation.id ? (
                            <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                          ) : (
                            <MessageSquare className="w-4 h-4 mr-1" />
                          )}
                          예약 확인 발송
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span className="font-medium">
                          {format(new Date(reservation.reservation_date), "yyyy년 MM월 dd일 (E)", { locale: ko })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="font-medium">{reservation.reservation_time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-500" />
                        <span>
                          {getGenderText(reservation.user_gender)} • {reservation.user_age_range || "연령대 정보없음"}
                        </span>
                      </div>
                      {reservation.user_email && (
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-gray-500" />
                          <span className="text-sm">{reservation.user_email}</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">{reservation.event_title || reservation.program_title}</h4>
                      <p className="text-sm text-gray-600 mb-2">
                        선택 항목: {Array.isArray(reservation.selected_items) ? reservation.selected_items.length : 0}개
                      </p>
                      <p className="font-bold text-lg text-rose-600">
                        총 {reservation.total_amount.toLocaleString()}원
                      </p>
                      <p className="text-xs text-gray-500 mt-1">예약 ID: {reservation.id.slice(0, 8)}</p>
                    </div>
                  </div>

                  {Array.isArray(reservation.selected_items) && reservation.selected_items.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <h5 className="font-medium mb-2">선택한 시술:</h5>
                      <div className="space-y-1">
                        {reservation.selected_items.map((item: any, index: number) => (
                          <div key={index} className="flex justify-between text-sm">
                            <span>{item.name}</span>
                            <span>{item.price?.toLocaleString()}원</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 상태 변경 버튼들 */}
                  <div className="mt-4 pt-4 border-t border-gray-100 flex gap-2">
                    {reservation.status === "confirmed" && (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateReservationStatus(reservation.id, "completed")}
                          className="text-blue-600 border-blue-200 hover:bg-blue-50"
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          완료 처리
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateReservationStatus(reservation.id, "cancelled")}
                          className="text-red-600 border-red-200 hover:bg-red-50"
                        >
                          <XCircle className="w-4 h-4 mr-1" />
                          취소 처리
                        </Button>
                      </>
                    )}
                    {reservation.status === "cancelled" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateReservationStatus(reservation.id, "confirmed")}
                        className="text-green-600 border-green-200 hover:bg-green-50"
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        재확정
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}
    </div>
  )
}
