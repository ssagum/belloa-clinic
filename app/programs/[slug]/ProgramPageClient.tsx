"use client"

import { useState, useEffect, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
<<<<<<< HEAD
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Calendar, Clock, Phone, MessageCircle, ArrowLeft, ChevronLeft, ChevronRight, Lock, CheckCircle, User } from "lucide-react"
=======
import { Calendar, Clock, Phone, MessageCircle, ArrowLeft, ChevronLeft, ChevronRight, Lock } from "lucide-react"
>>>>>>> 65889d3133c19ae29f14588960aa8f8b8bf2ffc4
import Link from "next/link"
import Image from "next/image"
import { getProgramData } from "./getProgramData"
import { useAuth } from "@/contexts/AuthContext"
import KakaoLoginButton from "@/components/KakaoLoginButton"
import UserProfile from "@/components/UserProfile"
import { baseUrl, breadcrumbSchema } from "@/lib/schema"
import SimpleFloatingKakaoButton from "@/components/SimpleFloatingKakaoButton"

interface ProgramPageProps {
  params: {
    slug: string
  }
}

export default function ProgramPageClient({ params }: ProgramPageProps) {
  const { user, isLoggedIn, isLoading } = useAuth()
  const program = useMemo(() => getProgramData(params?.slug), [params?.slug])

  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [selectedDate, setSelectedDate] = useState<string>("")
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 6))
  const [agreements, setAgreements] = useState({
    privacy: false,
    age: false,
  })
<<<<<<< HEAD
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false)
=======
>>>>>>> 65889d3133c19ae29f14588960aa8f8b8bf2ffc4

  const [reservedTimes, setReservedTimes] = useState<string[]>([])
  const [isLoadingTimes, setIsLoadingTimes] = useState(false)
  const [timesFetchError, setTimesFetchError] = useState<string | null>(null)

  // 프로그램 스키마
  const programSchema = useMemo(() => {
    if (!program) return null

    return {
      "@context": "https://schema.org",
      "@type": "MedicalProcedure",
      name: program.title,
      description: program.description,
      url: `${baseUrl}/programs/${params?.slug}`,
      procedureType: program.categories?.map((cat) => cat.title).join(", "),
      bodyLocation: "얼굴",
      preparation: "전문의 1:1 상담",
      followup: "시술 후 관리법 안내",
    }
  }, [program, params?.slug])

  // 빵 부스러기 스키마
  const breadcrumb = useMemo(() => {
    if (!program) return null

    return breadcrumbSchema([
      { name: "홈", item: "/" },
      { name: "진료 프로그램", item: "/#services" },
      { name: program.title, item: `/programs/${params?.slug}` },
    ])
  }, [program, params?.slug])

  const allProgramItems = useMemo(() => {
    if (!program || !program.categories) return []

    return program.categories.flatMap((category) =>
      category.items.map((item) => ({
        id: `${category.title}-${item.name}`,
        ...item,
      })),
    )
  }, [program])

  const calculateTotal = () => {
    return selectedItems.reduce((total, itemId) => {
      const item = allProgramItems.find((opt) => opt.id === itemId)
      return total + (item?.discountPrice || 0)
    }, 0)
  }

  const calculateOriginalTotal = () => {
    return selectedItems.reduce((total, itemId) => {
      const item = allProgramItems.find((opt) => opt.id === itemId)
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
      case 1: // 월요일 - 09:00-20:30 (휴게시간 13:00-14:00, 20:00 접수마감)
        return [
          "09:00",
          "09:30",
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
      case 4: // 목요일 - 09:00-20:30 (휴게시간 13:00-14:00, 20:00 접수마감)
        return [
          "09:00",
          "09:30",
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

  // 날짜가 예약 가능한지 확인 (일요일 제외)
  const isDateBookable = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    const dayOfWeek = date.getDay()
    return dayOfWeek !== 0 // 일요일(0) 제외
  }

  const fetchReservedTimes = async (date: string) => {
    setIsLoadingTimes(true)
    setTimesFetchError(null)

    try {
      const response = await fetch(`/api/reservations/reserved-times?date=${encodeURIComponent(date)}`)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()

      if (result.success) {
        setReservedTimes(result.reservedTimes || [])
      } else {
        setTimesFetchError(result.error || "예약된 시간을 불러올 수 없습니다.")
        setReservedTimes([])
      }
    } catch (error) {
      console.error("예약된 시간 조회 실패:", error)
      setTimesFetchError("예약된 시간을 불러오는 중 오류가 발생했습니다.")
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
        const item = allProgramItems.find((opt) => opt.id === itemId)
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
      program_title: program?.title,
      reservation_type: "program" as const,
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

  if (!program) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">프로그램을 찾을 수 없습니다</h1>
          <p className="text-gray-600 mb-4">요청하신 프로그램 "{params?.slug}"를 찾을 수 없습니다.</p>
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
      {programSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(programSchema),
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

        {/* Program Reservation */}
        <main className="py-8">
          <div className="container mx-auto px-4 max-w-2xl">
            {/* Program Header */}
            <div className="mb-8">
              <Badge className="mb-4 bg-rose-50 text-rose-600 font-medium">진료 프로그램</Badge>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{program.title}</h1>
              <p className="text-lg text-rose-500 font-semibold mb-2">{program.subtitle}</p>
              <div className="flex items-center space-x-4 text-gray-600">
                <div className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  <span className="font-medium">{program.period}</span>
                </div>
              </div>
            </div>

            {/* User Profile Section - 로그인된 경우에만 표시 */}
            {isLoggedIn && (
              <div className="mb-8">
<<<<<<< HEAD
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-gray-900">예약자 정보 확인</h3>
                  <Badge className="bg-green-50 text-green-600 font-medium">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    로그인 완료
                  </Badge>
                </div>
                
                <Card className="border border-green-100 bg-gradient-to-r from-green-50 to-emerald-50">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-green-100">
                        {user?.profileImage ? (
                          <Image
                            src={user.profileImage}
                            alt="프로필"
                            width={48}
                            height={48}
                            className="rounded-full"
                          />
                        ) : (
                          <User className="w-6 h-6 text-green-600" />
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="text-xs font-medium text-green-700 uppercase tracking-wide">예약자명</label>
                            <div className="text-lg font-bold text-gray-900 mt-1">{user?.name}</div>
                          </div>
                          
                          <div>
                            <label className="text-xs font-medium text-green-700 uppercase tracking-wide">연락처</label>
                            <div className="text-lg font-semibold text-gray-900 mt-1">
                              {user?.email ? (
                                <span className="text-gray-600">카카오톡 연동</span>
                              ) : (
                                <span className="text-gray-500">-</span>
                              )}
                            </div>
                          </div>
                          
                          {user?.gender && (
                            <div>
                              <label className="text-xs font-medium text-green-700 uppercase tracking-wide">성별</label>
                              <div className="text-lg font-semibold text-gray-900 mt-1">
                                {user.gender === 'male' ? '남성' : user.gender === 'female' ? '여성' : '기타'}
                              </div>
                            </div>
                          )}
                          
                          {user?.ageRange && (
                            <div>
                              <label className="text-xs font-medium text-green-700 uppercase tracking-wide">연령대</label>
                              <div className="text-lg font-semibold text-gray-900 mt-1">{user.ageRange}</div>
                            </div>
                          )}
                        </div>
                        
                        <div className="mt-4 p-3 bg-white/60 rounded-lg border border-green-200">
                          <div className="text-xs text-green-700 font-medium flex items-center">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            카카오톡 계정으로 로그인됨
                          </div>
                          <div className="text-xs text-green-600 mt-1">
                            예약 확인 및 알림은 카카오톡으로 발송됩니다.
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
=======
                <h3 className="text-lg font-bold text-gray-900 mb-4">예약자 정보</h3>
                <UserProfile />
>>>>>>> 65889d3133c19ae29f14588960aa8f8b8bf2ffc4
              </div>
            )}

            {/* Program Options */}
            <div className="mb-8">
              <div className="bg-rose-50 p-4 rounded-lg mb-4">
                <h3 className="font-bold text-gray-900 mb-2">프로그램 상세</h3>
              </div>

              {program.categories &&
                program.categories.map((category, catIndex) => (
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
                    const isToday = day === 6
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

<<<<<<< HEAD
            {/* 약관 동의 - 항상 표시 */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">약관 동의</h3>
              
              <div className="space-y-4">
                {/* 개인정보처리방침 동의 */}
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="agree_privacy"
                    checked={agreements.privacy}
                    onCheckedChange={(checked) => setAgreements((prev) => ({ ...prev, privacy: !!checked }))}
                    className="mt-1"
                  />
                  <label htmlFor="agree_privacy" className="flex-1 cursor-pointer">
                    <span className="text-gray-900">
                      <span className="font-semibold text-rose-500">[필수]</span> 개인정보처리방침에 동의합니다. 
                      <Dialog open={isPrivacyModalOpen} onOpenChange={setIsPrivacyModalOpen}>
                        <DialogTrigger asChild>
                          <button 
                            className="ml-2 text-blue-600 underline hover:text-blue-800"
                            type="button"
                          >
                            자세히보기
                          </button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-xl font-bold text-gray-900">개인정보처리방침</DialogTitle>
                          </DialogHeader>
                          <div className="mt-4 space-y-6 text-sm text-gray-700 leading-relaxed">
                            <p>프리미클리닉(이하 "회사")는 통신비밀보호법, 전기통신사업법, 정보통신망 이용촉진 및 정보보호 등에 관한 법률 등 정보통신서비스제공자가 준수하여야 할 관련 법령상의 개인정보보호 규정을 준수하며, 관련 법령에 의거한 개인정보취급방침을 정하여 이용자 권익 보호에 최선을 다하고 있습니다.</p>
                            
                            <div>
                              <h3 className="font-semibold text-gray-900 mb-3">1. 수집하는 개인정보의 항목 및 수집방법</h3>
                              <div className="space-y-3">
                                <div>
                                  <h4 className="font-medium text-gray-800 mb-2">가. 수집하는 개인정보의 항목</h4>
                                  <p className="mb-2">회사는 회원가입, 상담, 콘텐츠구매, 서비스 신청 등을 위해 아래와 같은 개인정보를 수집하고 있습니다.</p>
                                  <p className="mb-1"><strong>필수사항:</strong> 아이디, 비밀번호, 비밀번호 찾기 질문과 답변, 이메일 주소, 닉네임</p>
                                  <p className="mb-2"><strong>선택사항:</strong> 이름, 전화번호</p>
                                  <p className="mb-1">또한 서비스 이용과정이나 사업처리 과정에서 아래와 같은 정보들이 자동으로 생성되어 수집될 수 있습니다.</p>
                                  <p>IP Address, 쿠키, 접속로그, 서비스 이용 기록, 불량 이용 기록, 결제기록</p>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-800 mb-2">나. 개인정보 수집방법</h4>
                                  <p>회사는 다음과 같은 방법으로 개인정보를 수집합니다.</p>
                                  <ul className="list-disc list-inside space-y-1 ml-4 mt-2">
                                    <li>홈페이지 회원가입, 상담게시판, 이메일, 이벤트 응모, 배송요청</li>
                                    <li>협력회사로부터의 제공</li>
                                    <li>생성정보 수집 툴을 통한 수집</li>
                                  </ul>
                                </div>
                              </div>
                            </div>

                            <div>
                              <h3 className="font-semibold text-gray-900 mb-3">2. 개인정보의 수집 및 이용목적</h3>
                              <div className="space-y-3">
                                <div>
                                  <h4 className="font-medium text-gray-800">가. 서비스 제공에 관한 계약 이행 및 서비스 제공에 따른 요금정산</h4>
                                  <p>콘텐츠 제공, 구매 및 요금 결제, 요금추심</p>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-800">나. 회원 관리</h4>
                                  <p>회원제 서비스 이용 및 제한적 본인 확인제에 따른 본인확인, 개인식별, 불량회원의 부정 이용방지와 비인가 사용방지, 가입의사 확인, 가입 및 가입횟수 제한, 만14세 미만 아동 개인정보 수집 시 법정 대리인 동의여부 확인, 추후 법정 대리인 본인확인, 분쟁 조정을 위한 기록보존, 불만처리 등 민원처리, 고지사항 전달</p>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-800">다. 신규서비스 개발 및 마케팅 및 광고에 활용</h4>
                                  <p>신규 서비스(제품) 개발 및 특화, 접속 빈도 파악 또는 회원의 서비스 이용에 대한 통계, 이벤트 등 광고성 정보 전달</p>
                                </div>
                              </div>
                            </div>

                            <div>
                              <h3 className="font-semibold text-gray-900 mb-3">3. 개인정보의 공유 및 제공</h3>
                              <p className="mb-2">회사는 이용자의 개인정보를 "2. 개인정보의 수집목적 및 이용목적"에서 고지한 범위내에서 사용하며, 이용자의 사전 동의 없이는 동 범위를 초과하여 이용하거나 원칙적으로 이용자의 개인정보를 외부에 공개하지 않습니다. 다만, 아래의 경우에는 예외로 합니다.</p>
                              <ul className="list-disc list-inside space-y-1 ml-4">
                                <li>이용자가 사전에 공개에 동의한 경우</li>
                                <li>법령의 규정에 의거하거나, 수사 목적으로 법령에 정해진 절차와 방법에 따라 수사기관의 요구가 있는 경우</li>
                              </ul>
                            </div>

                            <div>
                              <h3 className="font-semibold text-gray-900 mb-3">4. 개인정보의 취급위탁</h3>
                              <p>회사는 이용자의 동의없이 개인정보 취급을 외부 업체에 위탁하지 않습니다. 향후 그러한 필요가 생길 경우, 위탁 대상자와 위탁 업무 내용에 대해 고객님에게 통지하고 필요한 경우 사전 동의를 받도록 하겠습니다.</p>
                            </div>

                            <div>
                              <h3 className="font-semibold text-gray-900 mb-3">5. 개인정보의 보유 및 이용기간</h3>
                              <p className="mb-3">이용자 개인정보는 원칙적으로 개인정보의 수집 및 이용목적이 달성된 후에는 해당 정보를 지체 없이 파기합니다. 단, 다음의 정보에 대해서는 아래와 같이 이유로 명시한 기간 동안 보존합니다.</p>
                              <div className="space-y-4">
                                <div>
                                  <h4 className="font-medium text-gray-800 mb-2">가. 회사 내부 방침에 의한 정보보유 사유</h4>
                                  <div className="ml-4">
                                    <p className="font-medium">부정이용기록</p>
                                    <p>보존 이유 : 부정 이용 방지</p>
                                    <p>보존 기간 : 1년</p>
                                  </div>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-800 mb-2">나. 관련법령에 의한 정보보유 사유</h4>
                                  <p className="mb-2">상법, 전자상거래 등에서의 소비자보호에 관한 법률 등 관계법령의 규정에 의하여 보존할 필요가 있는 경우 회사는 관계법령에서 정한 일정한 기간 동안 회원정보를 보관합니다. 이 경우 회사는 보관하는 정보를 그 보관의 목적으로만 이용하며 보존기간은 아래와 같습니다.</p>
                                  <div className="space-y-3 ml-4">
                                    <div>
                                      <p className="font-medium">상거래 관련 기록</p>
                                      <p>보존 이유 : 전자상거래 등에서의 소비자보호에 관한 법률</p>
                                      <p>보존 기간 : 계약 또는 청약철회 등에 관한 기록 : 5년</p>
                                      <p>대금결제 및 재화 등의 공급에 관한 기록 : 5년</p>
                                      <p>소비자의 불만 또는 분쟁처리에 관한 기록 : 3년</p>
                                    </div>
                                    <div>
                                      <p className="font-medium">본인확인에 관한 기록</p>
                                      <p>보존 이유 : 정보통신망 이용촉진 및 정보보호 등에 관한 법률</p>
                                      <p>보존 기간 : 6개월</p>
                                    </div>
                                    <div>
                                      <p className="font-medium">방문에 관한 기록</p>
                                      <p>보존 이유 : 통신비밀보호법</p>
                                      <p>보존 기간 : 3개월</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div>
                              <h3 className="font-semibold text-gray-900 mb-3">6. 개인정보 파기절차 및 방법</h3>
                              <p className="mb-3">이용자의 개인정보는 원칙적으로 개인정보의 수집 및 이용목적이 달성되면 지체 없이 파기합니다.</p>
                              <p className="mb-3">회사의 개인정보 파기절차 및 방법은 다음과 같습니다.</p>
                              <div className="space-y-3">
                                <div>
                                  <h4 className="font-medium text-gray-800 mb-2">가. 파기절차</h4>
                                  <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>이용자가 회원가입 등을 위해 입력한 정보는 목적이 달성된 후 별도의 DB로 옮겨져(종이의 경우 별도의 서류함) 내부 방침 및 기타 관련 법령에 의한 정보보호 사유에 따라(보유 및 이용기간 참조)일정 기간 저장된 후 파기됩니다.</li>
                                    <li>동 개인정보는 법률에 의한 경우가 아니고서는 보유되는 이외의 다른 목적으로 이용되지 않습니다.</li>
                                  </ul>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-800 mb-2">나. 파기방법</h4>
                                  <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>종이에 출력된 개인정보는 분쇄기로 분쇄하거나 소각을 통하여 파기합니다.</li>
                                    <li>전자적 파일 형태로 저장된 개인정보는 기록을 재생할 수 없는 기술적 방법을 사용하여 삭제합니다.</li>
                                  </ul>
                                </div>
                              </div>
                            </div>

                            <div>
                              <h3 className="font-semibold text-gray-900 mb-3">7. 이용자 및 법정대리인의 권리와 그 행사방법</h3>
                              <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>이용자 및 법정 대리인은 언제든지 등록되어 있는 자신 혹은 당해 만 14세 미만 아동의 개인정보를 조회하거나 수정할 수 있으며 가입해지를 요청할 수도 있습니다.</li>
                                <li>이용자 혹은 만 14세 미만 아동의 개인정보 조회, 수정을 위해서는 '회원정보 보기'(또는 '회원정보수정' 등)을, 가입해지(동의철회)를 위해서는 "탈퇴"를 클릭하여 직접 열람, 정정 또는 탈퇴가 가능합니다.</li>
                                <li>이용자가 개인정보의 오류에 대한 정정을 요청하신 경우에는 정정을 완료하기 전까지 당해 개인정보를 이용 또는 제공하지 않습니다. 또한 잘못된 개인정보를 제3자에게 이미 제공한 경우에는 정정 처리결과를 제3자에게 지체 없이 통지하여 정정이 이루어지도록 하겠습니다.</li>
                                <li>회사는 이용자 혹은 법정 대리인의 요청에 의해 해지 또는 삭제된 개인정보는 "5. 개인정보의 보유 및 이용기간"에 명시된 바에 따라 처리하고 그 외의 용도로 열람 또는 이용할 수 없도록 처리하고 있습니다.</li>
                              </ul>
                            </div>

                            <div>
                              <h3 className="font-semibold text-gray-900 mb-3">8. 개인정보 자동 수집 장치의 설치/운영 및 거부에 관한 사항</h3>
                              <p className="mb-3">회사는 개인화되고 맞춤화된 서비스를 제공하기 위해서 이용자의 정보를 저장하고 수시로 불러오는 '쿠키(cookie)'를 사용합니다. 쿠키는 웹사이트를 운영하는데 이용되는 서버가 이용자의 브라우저에게 보내는 아주 작은 텍스트 파일로 이용자 컴퓨터의 하드디스크에 저장됩니다.</p>
                              <div className="space-y-3">
                                <div>
                                  <h4 className="font-medium text-gray-800 mb-2">가. 쿠키의 사용 목적</h4>
                                  <p>이용자가 방문한 각 서비스와 웹 사이트들에 대한 방문 및 이용형태, 인기 검색어, 보안접속 여부, 뉴스편집, 이용자 규모 등을 파악하여 이용자에게 최적화된 정보 제공을 위하여 사용합니다.</p>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-800 mb-2">나. 쿠키의 설치/운영 및 거부</h4>
                                  <p className="mb-2">이용자는 쿠키 설치에 대한 선택권을 가지고 있습니다. 따라서 이용자는 웹브라우저에서 옵션을 설정함으로써 모든 쿠키를 허용하거나, 쿠키가 저장될 때마다 확인을 거치거나, 아니면 모든 쿠키의 저장을 거부할 수도 있습니다.</p>
                                  <p>다만, 쿠키의 저장을 거부할 경우에는 로그인이 필요한 일부 서비스는 이용에 어려움이 있을 수 있습니다.</p>
                                </div>
                              </div>
                            </div>

                            <div>
                              <h3 className="font-semibold text-gray-900 mb-3">9. 개인정보의 기술적/관리적 보호 대책</h3>
                              <p className="mb-3">회사는 이용자의 개인정보를 취급함에 있어 개인정보가 분실, 도난, 누출, 변조 또는 훼손되지 않도록 안전성 확보를 위하여 다음과 같은 기술적/관리적 대책을 강구하고 있습니다.</p>
                              <div className="space-y-3">
                                <div>
                                  <h4 className="font-medium text-gray-800 mb-2">가. 기술적인 대책</h4>
                                  <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>회원님의 개인정보는 비밀번호에 의해 보호되며, 파일 및 전송 데이터를 암호화하거나 파일 잠금기능(Lock)을 사용하여 중요한 데이터는 별도의 보안기능을 통해 보호되고 있습니다.</li>
                                    <li>당사는 백신프로그램을 이용하여 컴퓨터바이러스에 의한 피해를 방지하기 위한 조치를 취하고 있습니다. 백신프로그램은 주기적으로 업데이트되며 갑작스런 바이러스가 출현될 경우 백신이 나오는 즉시 이를 적용함으로써 개인정보가 침해되는 것을 방지하고 있습니다.</li>
                                    <li>당사는 암호알고리즘을 이용하여 네트워크 상의 개인정보를 안전하게 전송할 수 있는 보안장치(SSL 또는 SET)를 채택하고 있습니다.</li>
                                    <li>해킹 등에 의해 귀하의 개인정보가 유출되는 것을 방지하기 위하여, 외부로부터의 침입을 차단하는 장치를 이용하고 있으며 주요 서버마다 침입탐지시스템을 설치하여 24시간 침입을 감시하고 있습니다.</li>
                                  </ul>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-800 mb-2">나. 관리적인 대책</h4>
                                  <ul className="list-disc list-inside space-y-1 ml-4">
                                    <li>위와 같은 노력 이외에 회원님 스스로도 제3자에게 비밀번호 등이 노출되지 않도록 주의하셔야 합니다. 특히 비밀번호 등이 공공장소에 설치한 PC를 통해 유출되지 않도록 항상 유의하시기 바랍니다. 회원님의 ID와 비밀번호는 반드시 본인만 사용하시고 비밀번호를 자주 바꿔주시는 것이 좋습니다.</li>
                                    <li>당사는 개인정보 취급직원을 개인정보 관리업무를 수행하는 자 및 업무상 개인정보의 취급이 불가피한 자로 엄격히 제한하고 담당직원에 대한 수시 교육을 통하여 본 정책의 준수를 강조하고 있으며, 보안부서의 이행점검을 통하여 본 정책의 이행사항 및 담당직원의 준수여부를 확인하여 문제가 발견될 경우 바로 시정조치하고 있습니다.</li>
                                  </ul>
                                </div>
                              </div>
                            </div>

                            <div>
                              <h3 className="font-semibold text-gray-900 mb-3">10. 개인정보관리책임자 연락처</h3>
                              <p className="mb-3">귀하께서는 회사의 서비스를 이용하시며 발생하는 모든 개인정보보호 관련 민원을 개인정보관리책임자에게 신고하실 수 있습니다.</p>
                              <p className="mb-4">회사는 이용자의 신고사항에 대해 신속하게 충분한 답변을 드릴 것입니다.</p>
                              
                              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mb-4">
                                <h4 className="font-medium text-blue-900 mb-2">개인정보관리책임자</h4>
                                <div className="text-blue-800">
                                  <p><strong>성명:</strong> 원대한</p>
                                  <p><strong>전화번호:</strong> 070-5029-5131</p>
                                  <p><strong>이메일:</strong> abcd_1234@gmail.com</p>
                                </div>
                              </div>

                              <p className="mb-2">기타 개인정보침해에 대한 신고나 상담이 필요하신 경우에는 아래 기관에 문의하시기 바랍니다.</p>
                              <ul className="list-disc list-inside space-y-1 ml-4">
                                <li>개인정보침해신고센터 (www.cyberprivacy.or.kr / 1336)</li>
                                <li>대검찰청 인터넷범죄수사센터 (http://sppo.go.kr / 02-3480-3600)</li>
                                <li>경찰청 사이버테러대응센터 (www.ctrc.go.kr / 02-392-0330)</li>
                              </ul>
                            </div>

                            <div>
                              <h3 className="font-semibold text-gray-900 mb-3">11. 고지의 의무</h3>
                              <p className="mb-2">현 개인정보취급방침 내용 추가, 삭제 및 수정이 있을 시에는 개정 최소 7일전부터 홈페이지의 "공지사항"을 통해 고지할 것입니다.</p>
                            </div>

                            <div className="text-xs text-gray-500 border-t pt-4 space-y-1">
                              <p><strong>공고일자:</strong> 2024년 8월 23일</p>
                              <p><strong>시행일자:</strong> 2024년 8월 23일</p>
                              <p><strong>수정일자:</strong> 2024년 8월 23일</p>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </span>
                  </label>
                </div>

                {/* 연령 확인 */}
                <div>
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="not_kid"
=======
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
>>>>>>> 65889d3133c19ae29f14588960aa8f8b8bf2ffc4
                      checked={agreements.age}
                      onCheckedChange={(checked) => setAgreements((prev) => ({ ...prev, age: !!checked }))}
                      className="mt-1"
                    />
<<<<<<< HEAD
                    <label htmlFor="not_kid" className="flex-1 cursor-pointer">
                      <span className="text-gray-900">
                        <span className="font-semibold text-rose-500">[필수]</span> 예약자가 만 14세 이상입니다.
                      </span>
                    </label>
                  </div>
                  <p className="mt-2 ml-8 text-sm text-rose-500">
                    만 14세 미만 고객은 카톡플친이나 전화로 문의주세요.
                  </p>
                </div>
              </div>
            </div>

            {selectedTime && (
              <>
                {/* 본인확인 */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">본인확인</h3>
                  
                  <div className="max-w-md mx-auto">
                    {/* 카카오 인증 */}
                    <div className="text-center p-6 border border-gray-200 rounded-lg">
                      <div className="w-16 h-16 mx-auto mb-4 bg-yellow-100 rounded-full flex items-center justify-center">
                        <MessageCircle className="w-8 h-8 text-yellow-600" />
                      </div>
                      <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                        카카오로 간편하게<br />
                        본인 인증을 하실 수 있습니다.
                      </p>
                      <Button 
                        className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold"
                        onClick={() => {
                          // 카카오 인증 로직 (현재는 로그인 상태 확인)
                          if (isLoggedIn) {
                            alert('이미 카카오톡으로 로그인되어 있습니다.')
                          } else {
                            alert('카카오톡 로그인이 필요합니다.')
                          }
                        }}
                      >
                        카카오 인증
                      </Button>
                    </div>
                  </div>
                </div>
              </>
=======
                    <label htmlFor="age" className="text-sm cursor-pointer font-medium">
                      <span className="text-rose-400 font-semibold">(필수)</span> 예약자가 만 14세 이상입니다.
                      <div className="text-xs text-gray-500 mt-1">
                        만 14세 미만 고객은 카톡문의나 전화로 문의해주세요.
                      </div>
                    </label>
                  </div>
                </div>
              </div>
>>>>>>> 65889d3133c19ae29f14588960aa8f8b8bf2ffc4
            )}

            {/* 예약 버튼 */}
            {isLoggedIn ? (
<<<<<<< HEAD
              <div className="space-y-4">
                {/* 예약 요약 정보 */}
                <Card className="border border-rose-100 bg-gradient-to-r from-rose-50 to-pink-50">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-gray-900 mb-4 flex items-center">
                      <Calendar className="w-5 h-5 mr-2 text-rose-400" />
                      예약 정보 최종 확인
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-gray-600 font-medium">예약자</div>
                        <div className="font-bold text-gray-900 mt-1">{user?.name}</div>
                      </div>
                      
                      <div>
                        <div className="text-gray-600 font-medium">예약일시</div>
                        <div className="font-bold text-gray-900 mt-1">
                          {selectedDate} {selectedTime}
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-gray-600 font-medium">선택 시술</div>
                        <div className="font-bold text-gray-900 mt-1">{selectedItems.length}개 항목</div>
                      </div>
                      
                      <div>
                        <div className="text-gray-600 font-medium">예상 금액</div>
                        <div className="font-bold text-rose-500 mt-1 text-lg">
                          {calculateTotal().toLocaleString()}원
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 p-3 bg-white/60 rounded-lg border border-rose-200">
                      <div className="text-xs text-rose-700 font-medium">
                        💳 결제 안내
                      </div>
                      <div className="text-xs text-rose-600 mt-1">
                        결제는 내원 후 진행되며, 상담 후 시술 내용이 변경될 수 있습니다.
=======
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
>>>>>>> 65889d3133c19ae29f14588960aa8f8b8bf2ffc4
                      </div>
                    </div>
                  </CardContent>
                </Card>
<<<<<<< HEAD

                {/* 예약 확정 버튼 */}
                <Button
                  onClick={handleReservation}
                  className="w-full bg-gradient-to-r from-rose-400 to-rose-500 hover:from-rose-500 hover:to-rose-600 text-white py-6 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-200"
                  disabled={
                    selectedItems.length === 0 || !selectedDate || !selectedTime || !agreements.privacy || !agreements.age
                  }
                >
                  <div className="flex items-center justify-center space-x-3">
                    <Calendar className="w-6 h-6" />
                    <span>예약 확정하기</span>
                    <div className="text-rose-100 text-base font-medium">
                      {calculateTotal().toLocaleString()}원
                    </div>
                  </div>
                </Button>
              </div>
            ) : (
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">로그인이 필요합니다</h3>
                  <p className="text-sm text-gray-600">
                    예약을 위해 카카오톡으로 로그인해주세요
                  </p>
                </div>
                
=======
>>>>>>> 65889d3133c19ae29f14588960aa8f8b8bf2ffc4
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

<<<<<<< HEAD
            {/* Contact Info - 간소화된 버전 */}
            <div className="mt-8 text-center">
              <div className="inline-flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>02-475-7575</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>카카오톡 상담</span>
=======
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
                    <p>월/목: 09:00-20:30 (휴게시간 13:00-14:00)</p>
                    <p>화/수/금: 10:00-19:00 (휴게시간 13:00-14:00)</p>
                    <p>토: 09:30-14:30</p>
                    <p className="text-rose-500">일: 정기휴무</p>
                    <p className="text-xs text-gray-500 mt-1">※ 시술예약은 30분전 마감</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <MessageCircle className="w-4 h-4 text-rose-400" />
                  <span className="font-medium">카카오톡 상담 가능</span>
>>>>>>> 65889d3133c19ae29f14588960aa8f8b8bf2ffc4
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
