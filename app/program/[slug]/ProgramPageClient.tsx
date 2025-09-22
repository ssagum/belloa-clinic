"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar, Clock, Phone, MessageCircle, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { getProgramData } from "./getProgramData"

interface ProgramPageProps {
  params: {
    slug: string
  }
}

export default function ProgramPageClient({ params }: ProgramPageProps) {
  // params와 slug 안전성 체크
  const slug = params?.slug
  const program = getProgramData(slug)

  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [selectedDate, setSelectedDate] = useState<string>("")
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 6))
  const [agreements, setAgreements] = useState({
    privacy: false,
    age: false,
  })

  if (!slug) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">잘못된 접근입니다</h1>
          <p className="text-gray-600 mb-4">올바른 프로그램 페이지로 접근해주세요.</p>
          <Link href="/">
            <Button>홈으로 돌아가기</Button>
          </Link>
        </div>
      </div>
    )
  }

  if (!program) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">프로그램을 찾을 수 없습니다</h1>
          <p className="text-gray-600 mb-4">요청하신 프로그램 "{slug}"를 찾을 수 없습니다.</p>
          <Link href="/">
            <Button>홈으로 돌아가기</Button>
          </Link>
        </div>
      </div>
    )
  }

  // 모든 프로그램 아이템을 플랫하게 변환하여 ID로 접근 가능하게 만듭니다.
  const allProgramItems = program.categories
    ? program.categories.flatMap((category) =>
        category.items.map((item) => ({
          id: `${category.title}-${item.name}`,
          ...item,
        })),
      )
    : []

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

  const formatDate = (day: number) => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth() + 1
    return `${year}-${month.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`
  }

  const timeSlots = [
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30",
    "14:00",
    "14:30",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
    "17:30",
    "18:00",
    "18:30",
    "19:30",
  ]

  const handleReservation = () => {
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

    alert(
      `예약이 완료되었습니다!\n날짜: ${selectedDate}\n시간: ${selectedTime}\n총 금액: ${calculateTotal().toLocaleString()}원`,
    )
  }

  return (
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

          {/* Program Options (Categories and Items) */}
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
                  const dateStr = formatDate(day)
                  const isSelected = selectedDate === dateStr
                  const isToday = day === 6

                  return (
                    <button
                      key={day}
                      onClick={() => setSelectedDate(dateStr)}
                      className={`p-2 text-center rounded-full transition-colors font-medium ${
                        isSelected ? "bg-rose-400 text-white" : isToday ? "bg-blue-500 text-white" : "hover:bg-rose-100"
                      }`}
                    >
                      {day}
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

              <div className="grid grid-cols-3 gap-3">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`p-3 text-center rounded-lg border transition-colors font-medium ${
                      selectedTime === time
                        ? "bg-rose-400 text-white border-rose-400"
                        : "bg-white border-gray-200 hover:border-rose-300 hover:bg-rose-50"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Agreements */}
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

          {/* Reservation Button */}
          <Button
            onClick={handleReservation}
            className="w-full bg-rose-400 hover:bg-rose-500 text-white py-4 text-lg font-semibold"
            disabled={selectedItems.length === 0}
          >
            <Calendar className="w-5 h-5 mr-2" />
            시술 예약하기
          </Button>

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
                <span className="font-medium">평일 09:00-18:00, 토요일 09:00-15:00</span>
              </div>
              <div className="flex items-center space-x-3">
                <MessageCircle className="w-4 h-4 text-rose-400" />
                <span className="font-medium">카카오톡 상담 가능</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
