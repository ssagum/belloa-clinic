"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X, Phone, MessageCircle, Sparkles } from "lucide-react"

interface EventItem {
  category: string
  items: {
    name: string
    originalPrice?: number
    discountPrice: number
    description?: string
  }[]
}

const eventData: EventItem[] = [
  {
    category: "벨로아 시그니처 관리",
    items: [
      {
        name: "스킨 보톡스 + 인텐스 울트라 + 모델링팩",
        originalPrice: 32,
        discountPrice: 26,
      },
    ],
  },
  {
    category: "잔주름 지우개 소프웨이브 런칭 기념",
    items: [
      {
        name: "스프웨이브 눈가 20샷",
        originalPrice: 22,
        discountPrice: 19,
      },
      {
        name: "소프웨이브 팔자 30샷",
        originalPrice: 33,
        discountPrice: 27,
      },
    ],
  },
  {
    category: "엠페이스",
    items: [
      {
        name: "엠페이스 + 페이스피팅 8만J",
        originalPrice: 105,
        discountPrice: 70,
        description: "강동구 유일 스마일 리프팅",
      },
    ],
  },
  {
    category: "슬림 턱라인",
    items: [
      {
        name: "페이스피팅 8만J + 윤곽주사 6cc",
        originalPrice: 54,
        discountPrice: 45,
      },
    ],
  },
  {
    category: "여드름 집중 관리 체험 특가",
    items: [
      {
        name: "얼굴전체압출 + 염증주사 + 블랙필 + 모델링 1회",
        originalPrice: 15,
        discountPrice: 9,
      },
    ],
  },
  {
    category: "첫 방문 감사 이벤트",
    items: [
      {
        name: "위고비",
        originalPrice: 49,
        discountPrice: 43,
      },
      {
        name: "주름 보톡스 (코어)",
        originalPrice: 4,
        discountPrice: 3,
      },
    ],
  },
  {
    category: "여름이 가기 전에 제모",
    items: [
      {
        name: "1달 무제한 액와 제모",
        discountPrice: 15,
        description: "특가",
      },
      {
        name: "1년 무제한 인중 제모",
        discountPrice: 10,
        description: "특가",
      },
    ],
  },
]

interface SummerEventPopupProps {
  isOpen: boolean
  onClose: () => void
}

export default function SummerEventPopup({ isOpen, onClose }: SummerEventPopupProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true)
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  const handleClose = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsVisible(false)
    setTimeout(() => {
      onClose()
    }, 300)
  }

  const handleDontShowToday = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    tomorrow.setHours(0, 0, 0, 0)
    localStorage.setItem("belloa-summer-popup-hide-until", tomorrow.getTime().toString())
    handleClose({} as React.MouseEvent)
  }

  const handleBooking = () => {
    window.open("http://pf.kakao.com/_GMran/chat", "_blank")
    handleClose({} as React.MouseEvent)
  }

  const handleCall = () => {
    window.open("tel:02-475-7575")
    handleClose({} as React.MouseEvent)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 md:p-4">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Popup Content */}
      <div
        className={`relative w-full max-w-2xl max-h-[85vh] md:max-h-[90vh] overflow-y-auto transition-all duration-300 ${
          isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        <Card className="relative bg-gradient-to-br from-cyan-50 via-blue-50 to-teal-50 border-0 shadow-2xl overflow-hidden">
          {/* 시원한 느낌의 장식 요소들 */}
          {/* 물방울 효과 */}
          <div className="absolute top-4 left-4 w-4 h-4 md:w-6 md:h-6 bg-blue-200/30 rounded-full animate-pulse"></div>
          <div className="absolute top-8 left-6 md:top-12 md:left-8 w-3 h-3 md:w-4 md:h-4 bg-cyan-200/40 rounded-full animate-pulse delay-300"></div>
          <div className="absolute top-6 left-12 md:top-8 md:left-16 w-2 h-2 md:w-3 md:h-3 bg-teal-200/50 rounded-full animate-pulse delay-700"></div>

          <div className="absolute top-4 right-4 md:top-6 md:right-6 w-4 h-4 md:w-5 md:h-5 bg-blue-300/30 rounded-full animate-pulse delay-500"></div>
          <div className="absolute top-10 right-8 md:top-16 md:right-12 w-5 h-5 md:w-7 md:h-7 bg-cyan-300/25 rounded-full animate-pulse delay-1000"></div>

          {/* 파도 효과 */}
          <div className="absolute bottom-0 left-0 w-full h-16 md:h-20 opacity-10">
            <svg viewBox="0 0 400 100" className="w-full h-full text-blue-400">
              <path d="M0,50 Q100,20 200,50 T400,50 L400,100 L0,100 Z" fill="currentColor" />
            </svg>
          </div>

          <div className="absolute bottom-0 left-0 w-full h-12 md:h-16 opacity-15">
            <svg viewBox="0 0 400 100" className="w-full h-full text-cyan-400">
              <path d="M0,60 Q150,30 300,60 T600,60 L600,100 L0,100 Z" fill="currentColor" />
            </svg>
          </div>

          {/* 추상적인 시원한 패턴 */}
          <div className="absolute top-16 right-2 md:top-20 md:right-4 w-12 h-12 md:w-16 md:h-16 opacity-10">
            <svg viewBox="0 0 100 100" className="w-full h-full text-teal-400">
              <circle cx="30" cy="30" r="15" fill="currentColor" opacity="0.3" />
              <circle cx="70" cy="50" r="10" fill="currentColor" opacity="0.5" />
              <circle cx="50" cy="80" r="8" fill="currentColor" opacity="0.4" />
            </svg>
          </div>

          <div className="absolute bottom-16 left-2 md:bottom-20 md:left-4 w-16 h-16 md:w-20 md:h-20 opacity-8">
            <svg viewBox="0 0 100 100" className="w-full h-full text-blue-300">
              <path d="M20,20 Q50,10 80,20 Q90,50 80,80 Q50,90 20,80 Q10,50 20,20" fill="currentColor" opacity="0.2" />
            </svg>
          </div>

          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-3 right-3 md:top-4 md:right-4 z-20 w-8 h-8 md:w-10 md:h-10 bg-white hover:bg-gray-50 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105"
            aria-label="팝업 닫기"
            type="button"
          >
            <X className="w-4 h-4 md:w-6 md:h-6 text-gray-700" />
          </button>

          <CardContent className="p-4 md:p-6 relative z-10">
            {/* Header */}
            <div className="text-center mb-4 md:mb-6">
              <div className="flex items-center justify-center mb-1 md:mb-2">
                <Sparkles className="w-4 h-4 md:w-6 md:h-6 text-blue-500 mr-1 md:mr-2" />
                <span className="text-sm md:text-lg font-medium text-blue-600">Summer Event</span>
                <Sparkles className="w-4 h-4 md:w-6 md:h-6 text-blue-500 ml-1 md:ml-2" />
              </div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-blue-800 mb-2 font-toss leading-tight">
                벨로아 의원
                <br />
                여름이벤트
              </h1>
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 font-medium text-xs md:text-sm px-3 md:px-4 py-1">
                8월 1일부터 ~ 8월 31일까지
              </Badge>
            </div>

            {/* Event Items */}
            <div className="space-y-3 md:space-y-4 mb-4 md:mb-6">
              {eventData.map((category, categoryIndex) => (
                <div key={categoryIndex} className="bg-white/70 rounded-lg overflow-hidden shadow-sm">
                  <div className="bg-blue-500 text-white px-3 md:px-4 py-1.5 md:py-2">
                    <h3 className="font-bold text-center font-toss text-sm md:text-base">{category.category}</h3>
                  </div>
                  <div className="p-3 md:p-4 space-y-2 md:space-y-3">
                    {category.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex justify-between items-center">
                        <div className="flex-1">
                          <p className="font-medium text-gray-800 text-xs md:text-sm font-toss leading-tight">
                            {item.name}
                          </p>
                          {item.description && (
                            <p className="text-xs text-gray-600 mt-0.5 md:mt-1">{item.description}</p>
                          )}
                        </div>
                        <div className="text-right ml-3 md:ml-4">
                          <div className="flex items-center space-x-1 md:space-x-2">
                            {item.originalPrice && (
                              <span className="text-xs md:text-sm text-gray-500 line-through font-medium">
                                {item.originalPrice}만원
                              </span>
                            )}
                            <span className="text-base md:text-lg font-bold text-blue-600 font-toss">
                              {item.discountPrice}만원
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-2 md:gap-3 mb-3 md:mb-4">
              <Button
                onClick={handleCall}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2.5 md:py-3 font-toss text-sm md:text-base"
                size="lg"
              >
                <Phone className="w-4 h-4 md:w-5 md:h-5 mr-1.5 md:mr-2" />
                전화 예약
              </Button>
              <Button
                onClick={handleBooking}
                className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-2.5 md:py-3 font-toss text-sm md:text-base"
                size="lg"
              >
                <MessageCircle className="w-4 h-4 md:w-5 md:h-5 mr-1.5 md:mr-2" />
                카카오톡 예약
              </Button>
            </div>

            {/* Don't show today button */}
            <div className="text-center mb-3 md:mb-4">
              <button
                onClick={handleDontShowToday}
                className="text-xs md:text-sm text-gray-500 hover:text-gray-700 underline font-medium"
              >
                오늘 하루 보지 않기
              </button>
            </div>

            {/* Footer Note */}
            <p className="text-xs text-gray-600 text-center font-medium leading-tight">
              * 상기 가격은 VAT 별도 가격입니다. 자세한 내용은 상담 시 안내드립니다.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Event",
            name: "벨로아 의원 8월 여름 이벤트",
            description: "벨로아 의원에서 진행하는 8월 여름 특별 할인 이벤트",
            startDate: "2025-08-01",
            endDate: "2025-08-31",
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
              url: "https://www.beloaclinic.com",
              telephone: "02-475-7575",
            },
            offers: eventData.flatMap((category) =>
              category.items.map((item) => ({
                "@type": "Offer",
                name: item.name,
                price: item.discountPrice * 10000,
                priceCurrency: "KRW",
                availability: "https://schema.org/InStock",
                validFrom: "2025-08-01",
                validThrough: "2025-08-31",
              })),
            ),
          }),
        }}
      />
    </div>
  )
}
