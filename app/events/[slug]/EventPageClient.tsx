"use client"

import { useState, useEffect, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar, Clock, Phone, MessageCircle, ArrowLeft, ChevronLeft, ChevronRight, Lock } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { getEventData } from "./getEventData"
import { useAuth } from "@/contexts/AuthContext"
import KakaoLoginButton from "@/components/KakaoLoginButton"
import { baseUrl, breadcrumbSchema } from "@/lib/schema"
import UserProfile from "@/components/UserProfile"
import SimpleFloatingKakaoButton from "@/components/SimpleFloatingKakaoButton"

interface EventPageProps {
  params: {
    slug: string
  }
}

export default function EventPageClient({ params }: EventPageProps) {
  const { user, isLoggedIn, isLoading } = useAuth()
  const event = useMemo(() => getEventData(params?.slug), [params?.slug])

  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [selectedDate, setSelectedDate] = useState<string>("")
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [agreements, setAgreements] = useState({
    privacy: false,
    age: false,
  })

  const [reservedTimes, setReservedTimes] = useState<string[]>([])
  const [isLoadingTimes, setIsLoadingTimes] = useState(false)
  const [timesFetchError, setTimesFetchError] = useState<string | null>(null)

  // 이벤트 스키마
  const eventSchema = useMemo(() => {
    if (!event) return null

    return {
      "@context": "https://schema.org",
      "@type": "Event",
      name: event.title,
      description: event.description,
      image: `${baseUrl}${event.image}`,
      startDate: event.period.split(" - ")[0],
      endDate: event.period.split(" - ")[1] || event.period,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: {
        "@type": "Place",
        name: "벨로아 의원",
        address: {
          "@type": "PostalAddress",
          streetAddress: "양재대로89가길 29 3층 301호",
          addressLocality: "강동구",
          addressRegion: "서울특별시",
          postalCode: "05398",
          addressCountry: "KR",
        },
      },
      organizer: {
        "@type": "Organization",
        name: "벨로아 의원",
        url: baseUrl,
      },
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
        price: "0",
        priceCurrency: "KRW",
        validFrom: event.period.split(" - ")[0],
        validThrough: event.period.split(" - ")[1] || event.period,
      },
    }
  }, [event])

  // 빵 부스러기 스키마
  const breadcrumb = useMemo(() => {
    if (!event) return null

    return breadcrumbSchema([
      { name: "홈", item: "/" },
      { name: "이벤트", item: "/#services" },
      { name: event.title, item: `/events/${params?.slug}` },
    ])
  }, [event, params?.slug])

  const allEventItems = useMemo(() => {
    if (!event || !event.categories) return []

    return event.categories.flatMap((category) =>
      category.items.map((item) => ({
        id: `${category.title}-${item.name}`, // 고유 ID 생성
        ...item,
      })),
    )
  }, [event])

  const calculateTotal = () => {
    return selectedItems.reduce((total, itemId) => {
      const item = allEventItems.find((opt) => opt.id === itemId)
      return total + (item?.discountPrice || 0)
    }, 0)
  }

  const calculateOriginalTotal = () => {
    return selectedItems.reduce((total, itemId) => {
      const item = allEventItems.find((opt) => opt.id === itemId)
      return total + (item?.originalPrice || item?.discountPrice || 0)
    }, 0)
  }

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  // 요일별 예약 가능 시간 설정
  const getTimeSlotsByDay = (dayOfWeek: number) => {
    switch (dayOfWeek) {
      case 0: // 일요일 - 정기휴무
        return []
      case 1: // 월요일 - 10:00-20:30 (휴게시간 13:00-14:00, 20:00 접수마감)
        return [
          "10:00",
          "10:30",
          "11:00",
          "11:30",
          "12:00",
          "12:30",
          "14:00",
          "14:30",
          "15:00",
          "15:30",
          "16:00",
          "16:30",
          "17:00",
          "17:30",
          "18:00",
          "18:30",
          "19:00",
          "19:30",
          "20:00",
        ]
      case 2: // 화요일 - 10:00-19:00 (휴게시간 13:00-14:00, 18:30 접수마감)
        return [
          "10:00",
          "10:30",
          "11:00",
          "11:30",
          "12:00",
          "12:30",
          "14:00",
          "14:30",
          "15:00",
          "15:30",
          "16:00",
          "16:30",
          "17:00",
          "17:30",
          "18:00",
          "18:30",
        ]
      case 3: // 수요일 - 10:00-19:00 (휴게시간 13:00-14:00, 18:30 접수마감)
        return [
          "10:00",
          "10:30",
          "11:00",
          "11:30",
          "12:00",
          "12:30",
          "14:00",
          "14:30",
          "15:00",
          "15:30",
          "16:00",
          "16:30",
          "17:00",
          "17:30",
          "18:00",
          "18:30",
        ]
      case 4: // 목요일 - 10:00-20:30 (휴게시간 13:00-14:00, 20:00 접수마감)
        return [
          "10:00",
          "10:30",
          "11:00",
          "11:30",
          "12:00",
          "12:30",
          "14:00",
          "14:30",
          "15:00",
          "15:30",
          "16:00",
          "16:30",
          "17:00",
          "17:30",
          "18:00",
          "18:30",
          "19:00",
          "19:30",
          "20:00",
        ]
      case 5: // 금요일 - 10:00-19:00 (휴게시간 13:00-14:00, 18:30 접수마감)
        return [
          "10:00",
          "10:30",
          "11:00",
          "11:30",
          "12:00",
          "12:30",
          "14:00",
          "14:30",
          "15:00",
          "15:30",
          "16:00",
          "16:30",
          "17:00",
          "17:30",
          "18:00",
          "18:30",
        ]
      case 6: // 토요일 - 09:30-14:30 (14:00 접수마감)
        return ["09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30", "14:00"]
      default:
        return []
    }
  }

  // 선택된 날짜의 요일에 따른 시간 슬롯
  const getAvailableTimeSlots = () => {
    if (!selectedDate) return []

    const date = new Date(selectedDate)
    const dayOfWeek = date.getDay()
    return getTimeSlotsByDay(dayOfWeek)
  }

  // 날짜가 예약 가능한지 확인 (일요일 제외, 과거 날짜 제외)
  const isDateBookable = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    const dayOfWeek = date.getDay()
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    date.setHours(0, 0, 0, 0)

    return dayOfWeek !== 0 && date >= today // 일요일(0) 제외, 과거 날짜 제외
  }

  const fetchReservedTimes = async (date: string) => {
    setIsLoadingTimes(true)
    setTimesFetchError(null)

    try {
      console.log("Fetching reserved times for date:", date)

      // 날짜 형식 검증
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/
      if (!dateRegex.test(date)) {
        throw new Error("올바르지 않은 날짜 형식입니다.")
      }

      // 과거 날짜 체크
      const selectedDate = new Date(date)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      selectedDate.setHours(0, 0, 0, 0)

      if (selectedDate < today) {
        throw new Error("과거 날짜의 예약 정보는 조회할 수 없습니다.")
      }

      const response = await fetch(`/api/reservations/reserved-times?date=${encodeURIComponent(date)}`)

      if (!response.ok) {
        const errorText = await response.text()
        console.error("API Error Response:", errorText)
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      console.log("API Response:", result)

      if (result.success) {
        setReservedTimes(result.reservedTimes || [])
      } else {
        setTimesFetchError(result.error || "예약된 시간을 불러올 수 없습니다.")
        setReservedTimes([])
      }
    } catch (error) {
      console.error("예약된 시간 조회 실패:", error)
      setTimesFetchError(error instanceof Error ? error.message : "예약된 시간을 불러오는 중 오류가 발생했습니다.")
      setReservedTimes([])
    } finally {
      setIsLoadingTimes(false)
    }
  }

  useEffect(() => {
    if (selectedDate) {
      fetchReservedTimes(selectedDate)
    }
  }, [selectedDate])

  const handleReservation = async () => {
    if (selectedItems.length === 0) {
      alert("시술을 선택해주세요.")
      return
    }
    if (!selectedDate) {
      alert("날짜를 선택해주세요.")
      return
    }
    if (!selectedTime) {
      alert("시간을 선택해주세요.")
      return
    }
    if (!agreements.privacy || !agreements.age) {
      alert("필수 약관에 동의해주세요.")
      return
    }

    const reservationData = {
      user_name: user?.name || "",
      user_email: user?.email,
      user_gender: user?.gender,
      user_age_range: user?.ageRange,
      reservation_date: selectedDate,
      reservation_time: selectedTime,
      selected_items: selectedItems.map((itemId) => {
        const item = allEventItems.find((opt) => opt.id === itemId)
        return {
          id: itemId,
          name: item?.name,
          price: item?.discountPrice,
          originalPrice: item?.originalPrice,
          unit: item?.unit,
          note: item?.note,
        }
      }),
      total_amount: calculateTotal(),
      event_title: event?.title,
      reservation_type: "event" as const,
    }

    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(reservationData),
      })

      const result = await response.json()

      if (result.success) {
        alert(
          `예약이 완료되었습니다!

예약자: ${user?.name}님
날짜: ${selectedDate}
시간: ${selectedTime}
총 금액: ${calculateTotal().toLocaleString()}원

예약 확인번호: ${result.reservation.id.slice(0, 8)}`,
        )

        // 예약 후 해당 시간을 예약된 시간 목록에 추가
        setReservedTimes((prev) => [...prev, selectedTime])
        setSelectedTime("")
      } else {
        alert(result.error || "예약 처리 중 오류가 발생했습니다.")
      }
    } catch (error) {
      console.error("예약 처리 중 오류:", error)
      alert("예약 처리 중 오류가 발생했습니다. 다시 시도해주세요.")
    }
  }

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">이벤트를 찾을 수 없습니다</h1>
          <p className="text-gray-600 mb-4">요청하신 이벤트 "{params?.slug}"를 찾을 수 없습니다.</p>
          <Link href="/">
            <Button>홈으로 돌아가기</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* JSON-LD 스키마 */}
      {eventSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(eventSchema),
          }}
        />
      )}
      {breadcrumb && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumb),
          }}
        />
      )}

      <div className="min-h-screen bg-white">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-rose-50/50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center">
              <Image
                src="/belloa-logo-transparent.png"
                alt="벨로아 클리닉 로고"
                width={220}
                height={80}
                className="h-16 w-auto"
              />
            </Link>
            <Link href="/">
              <Button variant="outline" className="font-medium bg-transparent">
                <ArrowLeft className="w-4 h-4 mr-2" />
                홈으로
              </Button>
            </Link>
          </div>
        </header>

        {/* Event Reservation */}
        <main className="py-8">
          <div className="container mx-auto px-4 max-w-2xl">
            {/* Event Header */}
            <div className="mb-8">
              <Badge className="mb-4 bg-rose-50 text-rose-600 font-medium">진행중인 이벤트</Badge>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{event.title}</h1>
              <p className="text-lg text-rose-500 font-semibold mb-2">{event.subtitle}</p>
              <div className="flex items-center space-x-4 text-gray-600">
                <div className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  <span className="font-medium">{event.period}</span>
                </div>
              </div>
            </div>

            {/* User Profile Section - 로그인된 경우에만 표시 */}
            {isLoggedIn && (
              <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">예약자 정보</h3>
                <UserProfile />
              </div>
            )}

            {/* Event Options */}
            <div className="mb-8">
              <div className="bg-rose-50 p-4 rounded-lg mb-4">
                <h3 className="font-bold text-gray-900 mb-2">EVENT 상세</h3>
              </div>

              {event.categories &&
                event.categories.map((category, catIndex) => (
                  <div key={catIndex} className="mb-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-3">{category.title}</h4>
                    <div className="space-y-3">
                      {category.items.map((item, itemIndex) => {
                        const itemId = `${category.title}-${item.name}`
                        const isSelected = selectedItems.includes(itemId)
                        const discountPercentage = item.originalPrice
                          ? Math.round((1 - item.discountPrice / item.originalPrice) * 100)
                          : 0

                        return (
                          <Card key={itemIndex} className="border border-rose-100">
                            <CardContent className="p-4">
                              <div className="flex items-start space-x-3">
                                <Checkbox
                                  id={itemId}
                                  checked={isSelected}
                                  onCheckedChange={(checked) => {
                                    if (checked) {
                                      setSelectedItems([...selectedItems, itemId])
                                    } else {
                                      setSelectedItems(selectedItems.filter((id) => id !== itemId))
                                    }
                                  }}
                                  className="mt-1"
                                />
                                <div className="flex-1">
                                  <div className="flex items-center justify-between mb-2">
                                    <label htmlFor={itemId} className="font-semibold text-gray-900 cursor-pointer">
                                      {item.name}
                                    </label>
                                    <div className="text-right">
                                      {item.originalPrice && (
                                        <div className="text-sm text-rose-400 font-medium">
                                          {discountPercentage > 0 ? `${discountPercentage}% 할인` : ""}
                                        </div>
                                      )}
                                      <div className="text-lg font-bold text-gray-900">
                                        {item.discountPrice.toLocaleString()}
                                        {item.unit || "원"}
                                      </div>
                                      {item.originalPrice && (
                                        <div className="text-sm text-gray-500 line-through">
                                          {item.originalPrice.toLocaleString()}
                                          {item.unit || "원"}
                                        </div>
                                      )}
                                      {item.note && <div className="text-xs text-gray-500 mt-1">{item.note}</div>}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        )
                      })}
                    </div>
                  </div>
                ))}
              <Button
                variant="outline"
                className="w-full mt-4 border-rose-200 text-rose-500 hover:bg-rose-50 bg-transparent font-medium"
              >
                다른 시술 상품 추가하기
              </Button>
            </div>

            {/* Summary */}
            <div className="mb-8 p-4 bg-gray-50 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">선택한 시술 개수</span>
                <span className="font-bold">{selectedItems.length}개</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold">총 결제 예상 금액</span>
                <div className="text-right">
                  <div className="text-lg font-bold text-rose-500">{calculateTotal().toLocaleString()}원</div>
                  {calculateOriginalTotal() > calculateTotal() && (
                    <div className="text-sm text-gray-500 line-through">
                      {calculateOriginalTotal().toLocaleString()}원
                    </div>
                  )}
                </div>
              </div>
              <p className="text-xs text-rose-400 mt-2 font-medium">* 결제는 내원 후 진행해 주세요.</p>
            </div>

            {/* Calendar */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">날짜를 선택해주세요.</h3>

              <div className="bg-white border border-rose-100 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <button
                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                    className="p-2 hover:bg-gray-100 rounded"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <h4 className="text-lg font-bold">
                    {currentMonth.getFullYear()}년 {currentMonth.getMonth() + 1}월
                  </h4>
                  <button
                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                    className="p-2 hover:bg-gray-100 rounded"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1 mb-2">
                  {["일", "월", "화", "수", "목", "금", "토"].map((day) => (
                    <div key={day} className="text-center text-sm font-medium text-gray-500 p-2">
                      {day}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: getFirstDayOfMonth(currentMonth) }, (_, i) => (
                    <div key={`empty-${i}`} className="p-2"></div>
                  ))}
                  {Array.from({ length: getDaysInMonth(currentMonth) }, (_, i) => {
                    const day = i + 1
                    const dateStr = `${currentMonth.getFullYear()}-${(currentMonth.getMonth() + 1).toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`
                    const isSelected = selectedDate === dateStr
                    const today = new Date()
                    const isToday =
                      currentMonth.getFullYear() === today.getFullYear() &&
                      currentMonth.getMonth() === today.getMonth() &&
                      day === today.getDate()
                    const isBookable = isDateBookable(day)
                    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
                    const dayOfWeek = date.getDay()

                    return (
                      <button
                        key={day}
                        onClick={() => (isBookable ? setSelectedDate(dateStr) : null)}
                        disabled={!isBookable}
                        className={`p-2 text-center rounded-full transition-colors font-medium ${
                          !isBookable
                            ? "text-gray-300 cursor-not-allowed bg-gray-50"
                            : isSelected
                              ? "bg-rose-400 text-white"
                              : isToday
                                ? "bg-blue-500 text-white"
                                : "hover:bg-rose-100"
                        }`}
                      >
                        {day}
                        {dayOfWeek === 0 && <div className="text-xs text-red-400 mt-1">휴무</div>}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Time Selection */}
            {selectedDate && (
              <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">시간을 선택해주세요.</h3>

                {timesFetchError && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-600">{timesFetchError}</p>
                    <button
                      onClick={() => fetchReservedTimes(selectedDate)}
                      className="mt-2 text-sm text-red-700 underline hover:no-underline"
                    >
                      다시 시도
                    </button>
                  </div>
                )}

                {getAvailableTimeSlots().length > 0 ? (
                  <div className="grid grid-cols-3 gap-3">
                    {getAvailableTimeSlots().map((time) => {
                      const isReserved = reservedTimes.includes(time)
                      return (
                        <button
                          key={time}
                          onClick={() => !isReserved && setSelectedTime(time)}
                          disabled={isReserved}
                          className={`p-3 text-center rounded-lg border transition-colors font-medium ${
                            isReserved
                              ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                              : selectedTime === time
                                ? "bg-rose-400 text-white border-rose-400"
                                : "bg-white border-gray-200 hover:border-rose-300 hover:bg-rose-50"
                          }`}
                        >
                          {time}
                          {isReserved && <div className="text-xs mt-1">예약완료</div>}
                        </button>
                      )
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p className="font-medium">선택하신 날짜는 휴무일입니다.</p>
                    <p className="text-sm">다른 날짜를 선택해주세요.</p>
                  </div>
                )}

                {isLoadingTimes && (
                  <div className="text-center py-4">
                    <p className="text-sm text-gray-500">예약 가능한 시간을 확인하는 중...</p>
                  </div>
                )}
              </div>
            )}

            {selectedTime && (
              <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">아래 내용에 동의해주세요.</h3>

                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="privacy"
                      checked={agreements.privacy}
                      onCheckedChange={(checked) => setAgreements((prev) => ({ ...prev, privacy: !!checked }))}
                      className="mt-1"
                    />
                    <label htmlFor="privacy" className="text-sm cursor-pointer font-medium">
                      <span className="text-rose-400 font-semibold">(필수)</span> 개인정보 수집 이용 동의
                      <button className="ml-2 text-gray-500 underline">상세보기</button>
                    </label>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="age"
                      checked={agreements.age}
                      onCheckedChange={(checked) => setAgreements((prev) => ({ ...prev, age: !!checked }))}
                      className="mt-1"
                    />
                    <label htmlFor="age" className="text-sm cursor-pointer font-medium">
                      <span className="text-rose-400 font-semibold">(필수)</span> 예약자가 만 14세 이상입니다.
                      <div className="text-xs text-gray-500 mt-1">
                        만 14세 미만 고객은 카톡문의나 전화로 문의해주세요.
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* 예약 버튼 */}
            {isLoggedIn ? (
              <Button
                onClick={handleReservation}
                className="w-full bg-rose-400 hover:bg-rose-500 text-white py-4 text-lg font-semibold"
                disabled={
                  selectedItems.length === 0 || !selectedDate || !selectedTime || !agreements.privacy || !agreements.age
                }
              >
                <Calendar className="w-5 h-5 mr-2" />
                시술 예약하기
              </Button>
            ) : (
              <div className="space-y-4">
                <Card className="border border-yellow-200 bg-yellow-50">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <Lock className="w-8 h-8 text-yellow-600" />
                      <div>
                        <h3 className="font-bold text-gray-900">예약을 위해 로그인이 필요합니다</h3>
                        <p className="text-sm text-gray-600">카카오톡 로그인으로 간편하게 예약하세요</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <KakaoLoginButton
                  onLoginSuccess={() => {
                    // 로그인 성공 후 처리
                    if (selectedItems.length === 0) {
                      alert("시술을 선택해주세요.")
                    } else if (!selectedDate) {
                      alert("날짜를 선택해주세요.")
                    } else if (!selectedTime) {
                      alert("시간을 선택해주세요.")
                    } else if (!agreements.privacy || !agreements.age) {
                      alert("필수 약관에 동의해주세요.")
                    }
                  }}
                />
              </div>
            )}

            {/* Contact Info */}
            <div className="mt-8 p-4 bg-rose-50 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-3">예약 문의</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-rose-400" />
                  <span className="font-medium">0507-1328-7579</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-4 h-4 text-rose-400" />
                  <div className="font-medium">
                    <p>월/목: 10:00-20:30 (휴게시간 13:00-14:00)</p>
                    <p>화/수/금: 10:00-19:00 (휴게시간 13:00-14:00)</p>
                    <p>토: 09:30-14:30</p>
                    <p className="text-rose-500">일: 정기휴무</p>
                    <p className="text-xs text-gray-500 mt-1">※ 시술예약은 30분전 마감</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <MessageCircle className="w-4 h-4 text-rose-400" />
                  <span className="font-medium">카카오톡 상담 가능</span>
                </div>
              </div>
            </div>

            {/* Floating Kakao Button */}
            <SimpleFloatingKakaoButton />
          </div>
        </main>
      </div>
    </>
  )
}
