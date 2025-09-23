"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Phone,
  MapPin,
  Clock,
  Award,
  Calendar,
  ChevronRight,
  ChevronLeft,
  MessageCircle,
  CheckCircle,
  ArrowRight,
  Newspaper,
  Megaphone,
  GraduationCap,
  Stethoscope,
  User,
  Zap,
  Settings,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { organizationSchema, websiteSchema } from "@/lib/schema"
import { useAuth } from "@/contexts/AuthContext"
import SimpleFloatingKakaoButton from "@/components/SimpleFloatingKakaoButton"
import SeptemberEventPopup from "@/components/SeptemberEventPopup"
import { getNewsData } from "./news/[slug]/getNewsData"
import { useMobile } from "@/hooks/use-mobile"

function UserProfileHeader() {
  const { user, isLoggedIn } = useAuth()

  if (!isLoggedIn || !user) {
    return null
  }

  return (
    <div className="flex items-center space-x-2 text-sm">
      <div className="w-8 h-8 bg-rose-200 rounded-full flex items-center justify-center">
        {user.profileImage ? (
          <Image
            src={user.profileImage || "/placeholder.svg"}
            alt="프로필"
            width={32}
            height={32}
            className="rounded-full"
          />
        ) : (
          <User className="w-4 h-4 text-rose-600" />
        )}
      </div>
      <span className="text-gray-700 font-medium">{user.name}님</span>
    </div>
  )
}

// Equipment Grid Component
function EquipmentGrid() {
  const equipments = [
    {
      id: 1,
      name: "엠페이스",
      englishName: "EmFace",
      category: "리프팅·토닝",
      description: "RF + HIFES 기술로 얼굴 근육 강화와 피부 탄력 개선",
      image: "/equipment-emface.png",
      slug: "emface",
    },
    {
      id: 2,
      name: "소프웨이브",
      englishName: "Sofwave",
      category: "리프팅·토닝",
      description: "초음파 기술로 진피층 깊숙이 열에너지 전달하여 콜라겐 재생",
      image: "/equipment-sofwave.png",
      slug: "sofwave",
    },
    {
      id: 3,
      name: "올리지오",
      englishName: "Oligio",
      category: "리프팅·토닝",
      description: "RF 에너지로 콜라겐 수축과 재생을 통한 리프팅 효과",
      image: "/equipment-oligio.png",
      slug: "oligio",
    },
    {
      id: 4,
      name: "리프테라",
      englishName: "Liftera",
      category: "리프팅·토닝",
      description: "HIFU 기술로 SMAS층까지 에너지 전달하여 강력한 리프팅",
      image: "/equipment-liftera.png",
      slug: "liftera",
    },
    {
      id: 5,
      name: "피팅",
      englishName: "Fitting",
      category: "리프팅·토닝",
      description: "극초단파 에너지로 통증 없이 지방층을 분해하고 리프팅 효과를 제공",
      image: "/equipment-fitting.png",
      slug: "fitting",
    },
    {
      id: 6,
      name: "유펄스 듀얼",
      englishName: "UPulse Dual",
      category: "색소·모공",
      description: "듀얼 레이저 시스템으로 색소 제거와 모공 개선을 동시에",
      image: "/equipment-upulse-dual.png",
      slug: "upulse-dual",
    },
    {
      id: 7,
      name: "피코케이",
      englishName: "PicoK",
      category: "색소·모공",
      description: "피코초 레이저로 색소 제거와 피부 재생 효과",
      image: "/equipment-picok.png",
      slug: "picok",
    },
    {
      id: 8,
      name: "노블린",
      englishName: "Nobleen",
      category: "색소·제모",
      description:
        "듀얼파장으로 모낭을 직접 파괴해 빠르고 깨끗한 제모를 돕고, 멜라닌 선택적 전달 시스템으로 색소 개선에도 효과적",
      image: "/equipment-noblin.png",
      slug: "nobleen",
    },
    {
      id: 9,
      name: "소니쿨",
      englishName: "SoniCool",
      category: "멀티케어",
      description: "7종 스킨케어복합기기로 크라이오,일렉트로포레이션,스크러버,초음파,이온 등 여러가지 기능",
      image: "/equipment-sonicool.png",
      slug: "sonicool",
    },
    {
      id: 10,
      name: "아쿠아필",
      englishName: "AquaPeel",
      category: "스킨케어",
      description: "하이드라페이셜 기술로 딥클렌징과 수분 공급을 동시에",
      image: "/equipment-aquapeel.png",
      slug: "aquapeel",
    },
    {
      id: 11,
      name: "인텐스울트라",
      englishName: "IntenseUltra",
      category: "스킨케어",
      description: "초음파 기술로 깊은 클렌징과 영양 공급",
      image: "/equipment-intenseultra.png",
      slug: "intenseultra",
    },
    {
      id: 12,
      name: "램라이트",
      englishName: "LamLight",
      category: "색소·모공",
      description: "IPL 기술로 색소 개선과 피부 톤 균일화",
      image: "/equipment-lamlight.png",
      slug: "lamlight",
    },
    {
      id: 13,
      name: "마크뷰",
      englishName: "MarkVu",
      category: "진단·분석",
      description: "피부 상태 정밀 분석을 위한 고해상도 진단 장비",
      image: "/equipment-markvu.png",
      slug: "markvu",
    },
    {
      id: 14,
      name: "오토클레이브",
      englishName: "Autoclave",
      category: "멸균·소독",
      description: "의료기구 완전 멸균을 위한 고온고압 멸균기",
      image: "/equipment-autoclave.png",
      slug: "autoclave",
    },
    {
      id: 15,
      name: "연기흡입기",
      englishName: "Smoke Evacuator",
      category: "안전·위생",
      description: "시술 중 발생하는 연기와 냄새를 안전하게 제거",
      image: "/equipment-smoke-evacuator.png",
      slug: "smoke-evacuator",
    },
    {
      id: 16,
      name: "울트라V 에어샤인",
      englishName: "UltraV AirShine",
      category: "리프팅·토닝",
      description: "물광 주사, 스킨 부스터와 같은 주입 시술과 흉터·모공·잔주름·목주름 치료에 사용",
      image: "/equipment-ultrav-airshine.png",
      slug: "ultrav-airshine",
    },
  ]

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "리프팅·토닝":
        return "bg-rose-50 text-rose-600"
      case "색소·모공":
        return "bg-purple-50 text-purple-600"
      case "스킨케어":
        return "bg-blue-50 text-blue-600"
      case "제모·쿨링":
        return "bg-green-50 text-green-600"
      case "진단·분석":
        return "bg-orange-50 text-orange-600"
      case "멸균·소독":
        return "bg-gray-50 text-gray-600"
      case "안전·위생":
        return "bg-teal-50 text-teal-600"
      default:
        return "bg-rose-50 text-rose-600"
    }
  }

  return (
    <>
      {/* Desktop Grid */}
      <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {equipments.map((equipment) => (
          <Link key={equipment.id} href={`/equipment/${equipment.slug}`}>
            <Card className="group hover:shadow-xl transition-all duration-300 border border-rose-100 bg-white overflow-hidden cursor-pointer h-full flex flex-col">
              <div className="relative w-full h-48 overflow-hidden flex-shrink-0 bg-gradient-to-br from-rose-50 to-rose-100">
                <Image
                  src={equipment.image || "/placeholder.svg"}
                  alt={equipment.name}
                  fill
                  className="object-cover p-4 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6 flex flex-col flex-1">
                <div className="mb-3">
                  <Badge className={`mb-2 font-medium ${getCategoryColor(equipment.category)}`}>
                    {equipment.category}
                  </Badge>
                  <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-rose-400 transition-colors">
                    {equipment.name}
                  </h3>
                  <p className="text-sm text-gray-500 font-medium">{equipment.englishName}</p>
                </div>
                <CardDescription className="text-gray-600 leading-relaxed font-medium flex-1 line-clamp-3">
                  {equipment.description}
                </CardDescription>
                <div className="mt-4 pt-4 border-t border-rose-50">
                  <div className="text-rose-400 hover:underline flex items-center font-medium text-sm">
                    자세히 보기 <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Mobile Horizontal Scroll */}
      <div className="md:hidden">
        <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide">
          <div className="flex gap-4" style={{ width: `${equipments.length * 280}px` }}>
            {equipments.map((equipment) => (
              <Link key={equipment.id} href={`/equipment/${equipment.slug}`}>
                <Card className="group hover:shadow-xl transition-all duration-300 border border-rose-100 bg-white overflow-hidden cursor-pointer flex-shrink-0 w-64">
                  <div className="relative w-full h-40 overflow-hidden bg-gradient-to-br from-rose-50 to-rose-100">
                    <Image
                      src={equipment.image || "/placeholder.svg"}
                      alt={equipment.name}
                      fill
                      className="object-cover p-3 group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="mb-3">
                      <Badge className={`mb-2 font-medium text-xs ${getCategoryColor(equipment.category)}`}>
                        {equipment.category}
                      </Badge>
                      <h3 className="text-base font-bold text-gray-900 mb-1 group-hover:text-rose-400 transition-colors">
                        {equipment.name}
                      </h3>
                      <p className="text-xs text-gray-500 font-medium">{equipment.englishName}</p>
                    </div>
                    <CardDescription className="text-gray-600 leading-relaxed font-medium text-sm line-clamp-2 mb-3">
                      {equipment.description}
                    </CardDescription>
                    <div className="text-rose-400 hover:underline flex items-center font-medium text-xs">
                      자세히 보기 <ArrowRight className="w-3 h-3 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

// Event Slider Component
function EventSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const events = [
    {
      id: 1,
      title: "바디라인 특가 이벤트",
      description: "위고비 43만원 특별가",
      period: "2025.08.01 - 2025.08.30",
      image: "/event-bodyline-wegovy-real.png",
      slug: "bodyline-wegovy-event",
    },
    {
      id: 2,
      title: "첫 방문 이벤트",
      description: "OPEN ~ 7/31까지 특별 할인",
      period: "OPEN ~ 2025.07.31",
      image: "/event-first-visit-new.png",
      slug: "first-visit-event",
    },
    {
      id: 3,
      title: "여드름 스케일링 할인 이벤트",
      description: "신규 고객 30% 할인",
      period: "2025.01.01 - 2025.01.31",
      image: "/event-acne-scaling-final.png",
      slug: "acne-scaling-discount",
    },
    {
      id: 4,
      title: "안티에이징 패키지",
      description: "보톡스 + 필러 특가",
      period: "2025.01.15 - 2025.02.15",
      image: "/event-anti-aging-updated.png",
      slug: "anti-aging-package",
    },
    {
      id: 5,
      title: "색소 치료 프로모션",
      description: "IPL + 토닝 결합 치료",
      period: "2025.01.01 - 2025.02.29",
      image: "/event-pigment-care-updated.png",
      slug: "pigment-treatment-promo",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % events.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + events.length) % events.length)
  }

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative">
      <div className="flex overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {events.map((event) => (
            <div key={event.id} className="w-full flex-shrink-0">
              <div
                onClick={() => {
                  alert("🚧 Coming Soon\n\n더 좋은 서비스를 위해 준비 중입니다.\n조만간 찾아뵙겠습니다.")
                }}
              >
                <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 border border-rose-100 bg-white">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <Badge className="mb-3 bg-rose-50 text-rose-600 hover:bg-rose-50 font-medium">진행중</Badge>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-rose-400 transition-colors">
                          {event.title}
                        </h3>
                        <p className="text-lg text-gray-600 mb-2">{event.description}</p>
                        <p className="text-sm text-gray-500">{event.period}</p>
                      </div>
                      <div className="ml-6">
                        <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-rose-100 group-hover:border-rose-200 transition-colors">
                          <Image
                            src={event.image || "/placeholder.svg"}
                            alt={event.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  )
}

export default function HomePage() {
  const isMobile = useMobile()
  const phoneNumber = "02-475-7575"
  const [showSeptemberPopup, setShowSeptemberPopup] = useState(false)

  // Show popup on page load (after 2 seconds) but check if user chose not to see it today
  useEffect(() => {
    const hideUntil = localStorage.getItem("belloa-september-popup-hide-until")
    const now = new Date().getTime()

    if (!hideUntil || now > Number.parseInt(hideUntil)) {
      const timer = setTimeout(() => {
        setShowSeptemberPopup(true)
      }, 800)

      return () => clearTimeout(timer)
    }
  }, [])

  const handlePhoneCall = () => {
    if (isMobile) {
      window.open(`tel:${phoneNumber}`)
    } else {
      navigator.clipboard.writeText(phoneNumber).then(() => {
        alert(`${phoneNumber}\n번호가 복사되었습니다!`)
      })
    }
  }

  // 뉴스 슬러그 목록 (최신순)
  const newsSlugs = ["consumer-coupon-2025", "emface-sofwave-introduction", "belloa-clinic-grand-opening"]

  // 각 슬러그에 대한 뉴스 데이터 가져오기
  const newsItems = newsSlugs
    .map((slug) => {
      const newsData = getNewsData(slug)
      return newsData ? { ...newsData, slug, url: `/news/${slug}` } : null
    })
    .filter(Boolean)

  // 장비 그리드용 JSON-LD 구조화 데이터 생성
  const equipmentGridJsonLd = {
    "@context": "http://schema.org",
    "@type": "ItemList",
    name: "벨로아 의원 보유 장비",
    description: "벨로아 의원에서 보유한 최신 의료 장비와 시술 기기를 확인하세요",
    numberOfItems: 16,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "MedicalDevice",
          name: "엠페이스 (EmFace)",
          description: "RF + HIFES 기술로 얼굴 근육 강화와 피부 탄력 개선",
          category: "리프팅·토닝",
          url: "https://www.beloaclinic.com/equipment/emface",
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "MedicalDevice",
          name: "소프웨이브 (Sofwave)",
          description: "초음파 기술로 진피층 깊숙이 열에너지 전달하여 콜라겐 재생",
          category: "리프팅·토닝",
          url: "https://www.beloaclinic.com/equipment/sofwave",
        },
      },
      // ... 나머지 장비들도 동일한 패턴으로 추가
    ],
  }

  // 네이버 캐러셀용 JSON-LD 구조화 데이터 생성 (최적화)
  const newsCarouselJsonLd = {
    "@context": "http://schema.org",
    "@type": "ItemList",
    name: "벨로아 의원 최신 소식",
    description: "벨로아 의원의 최신 뉴스와 피부 건강 정보를 확인하세요",
    numberOfItems: newsItems.length,
    itemListElement: newsItems.map((news, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Article",
        "@id": `https://www.beloaclinic.com${news.url}`,
        headline: news.title,
        name: news.title,
        description: news.excerpt,
        image: {
          "@type": "ImageObject",
          url: `https://www.beloaclinic.com${news.image}`,
          width: 800,
          height: 600,
        },
        url: `https://www.beloaclinic.com${news.url}`,
        datePublished: news.date.replace(/\./g, "-"),
        dateModified: news.date.replace(/\./g, "-"),
        author: {
          "@type": "Organization",
          name: news.author,
          url: "https://www.beloaclinic.com",
        },
        publisher: {
          "@type": "Organization",
          name: "벨로아 의원",
          logo: {
            "@type": "ImageObject",
            url: "https://www.beloaclinic.com/belloa-logo-transparent.png",
            width: 280,
            height: 100,
          },
        },
        articleSection: news.category,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `https://www.beloaclinic.com${news.url}`,
        },
      },
    })),
  }

  // 이벤트 캐러셀용 JSON-LD 구조화 데이터 생성
  const eventsCarouselJsonLd = {
    "@context": "http://schema.org",
    "@type": "ItemList",
    name: "벨로아 의원 진행중인 이벤트",
    description: "벨로아 의원에서 진행중인 특별 할인 이벤트와 프로모션을 확인하세요",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "Event",
          name: "바디라인 특가 이벤트",
          description: "위고비 43만원 특별가",
          image: "https://www.beloaclinic.com/event-bodyline-wegovy-real.png",
          url: "https://www.beloaclinic.com/events/bodyline-wegovy-event",
          startDate: "2025-08-01",
          endDate: "2025-08-30",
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
          offers: {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            price: "430000",
            priceCurrency: "KRW",
            validFrom: "2025-08-01",
            validThrough: "2025-08-30",
          },
        },
      },
    ],
  }

  // 프로그램 캐러셀용 JSON-LD 구조화 데이터 생성
  const programsCarouselJsonLd = {
    "@context": "http://schema.org",
    "@type": "ItemList",
    name: "벨로아 의원 진료 프로그램",
    description: "벨로아 의원에서 제공하는 전문 피부 치료 프로그램을 확인하세요",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "MedicalProcedure",
          name: "쁘띠 시술",
          description: "자연스러운 변화를 위한 섬세한 시술로 아름다움을 완성합니다",
          url: "https://www.beloaclinic.com/programs/petit-procedure",
          procedureType: "보톡스, 콜라겐, 스킨부스터, 윤곽주사, 필러",
          bodyLocation: "얼굴",
          preparation: "전문의 1:1 상담",
          followup: "시술 후 관리법 안내",
        },
      },
    ],
  }

  return (
    <>
      {/* 장비 그리드용 JSON-LD 구조화 데이터 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(equipmentGridJsonLd),
        }}
      />
      {/* 네이버 캐러셀용 JSON-LD 구조화 데이터 (최적화) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(newsCarouselJsonLd),
        }}
      />

      {/* 추가 JSON-LD 스키마 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />

      {/* September Event Popup */}
      <SeptemberEventPopup isOpen={showSeptemberPopup} onClose={() => setShowSeptemberPopup(false)} />

      <div className="min-h-screen bg-white pb-16 md:pb-0">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-md border-b border-rose-50/50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <button
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }}
                  className="cursor-pointer"
                >
                  <Image
                    src="/belloa-logo-transparent.png"
                    alt="벨로아 클리닉 로고"
                    width={280}
                    height={100}
                    className="h-20 w-auto hover:opacity-90 transition-opacity"
                  />
                </button>
              </div>

              <div className="flex items-center space-x-4">
                <nav className="hidden md:flex items-center space-x-8">
                  <Link href="#services" className="text-gray-600 hover:text-rose-400 transition-colors font-medium">
                    이벤트 & 진료과목
                  </Link>
                  <Link href="#equipment" className="text-gray-600 hover:text-rose-400 transition-colors font-medium">
                    보유장비
                  </Link>
                  <Link href="/news" className="text-gray-600 hover:text-rose-400 transition-colors font-medium">
                    소식
                  </Link>
                  <Link href="#doctor" className="text-gray-600 hover:text-rose-400 transition-colors font-medium">
                    의료진
                  </Link>
                  <Link href="#contact" className="text-gray-600 hover:text-rose-400 transition-colors font-medium">
                    오시는길
                  </Link>
                </nav>

                <div className="flex items-center space-x-4">
                  {/* 로그인 상태에 따른 표시 */}
                  <div className="hidden md:block">
                    <UserProfileHeader />
                  </div>

                  <Button
                    size="lg"
                    className="bg-rose-300 hover:bg-rose-400 text-white font-medium"
                    onClick={() => {
                      const servicesSection = document.getElementById("services")
                      if (servicesSection) {
                        servicesSection.scrollIntoView({ behavior: "smooth" })
                      }
                    }}
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    예약하기
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Full Screen Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-0">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-PLItk6HQk11ZL3IwAznZKQyvCMOyzy.png"
              alt="벨로아 의원 인테리어"
              fill
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-rose-900/60 via-orange-800/40 to-transparent"></div>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 w-full h-full flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight animate-slide-up text-white">
                  벨로아의 부드러움으로,
                  <br />
                  <span className="text-orange-200">당신의 피부를 완성합니다</span>
                </h1>

                <p className="text-xl md:text-2xl mb-12 text-orange-100 animate-slide-up animation-delay-200 font-medium">
                  편안하게, 부담 없이, 결과로 증명하는 진료
                </p>

                <div className="flex flex-col sm:flex-row gap-6 animate-slide-up animation-delay-400">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-gray-900 bg-transparent font-medium"
                    onClick={handlePhoneCall}
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    전화 상담
                  </Button>
                  <Button
                    size="lg"
                    onClick={() => window.open("http://pf.kakao.com/_GMran/chat", "_blank")}
                    className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-medium"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    카카오톡 상담
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </section>

        {/* Combined Events & Services Section */}
        <section id="services" className="py-20 bg-gradient-to-b from-rose-50 to-white">
          <div className="container mx-auto px-4">
            {/* Events Section */}
            <div className="mb-20">
              <div className="text-center mb-12">
                <Badge className="mb-4 bg-rose-50 text-rose-600 hover:bg-rose-50 font-medium">
                  <Megaphone className="w-4 h-4 mr-1" />
                  진행중인 이벤트
                </Badge>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">특별한 혜택을 만나보세요</h2>
                <p className="text-lg text-gray-600 font-medium">
                  벨로아 의원에서 준비한 다양한 이벤트와 전문 치료 프로그램을 확인해보세요
                </p>
              </div>

              <EventSlider />
            </div>

            {/* Services Section */}
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    title: "쁘띠 시술",
                    subtitle: "PETIT PROCEDURE",
                    description: "자연스러운 변화를 위한 섬세한 시술로 아름다움을 완성합니다.",
                    features: ["보톡스", "콜라겐", "스킨부스터", "윤곽주사", "필러"],
                    slug: "petit-procedure",
                    image: "/service-petit-procedure-gradient.png",
                  },
                  {
                    title: "리프팅·토닝 레이저",
                    subtitle: "LIFTING & TONING LASER",
                    description: "최신 레이저 장비로 탄력과 톤을 개선하여 젊은 피부를 만들어드립니다.",
                    features: ["엠페이스", "소프웨이브", "피팅", "피코토닝", "올리지오", "리프테라"],
                    slug: "lifting-toning-laser",
                    image: "/service-lifting-toning-gradient.png",
                  },
                  {
                    title: "스킨케어·여드름 관리",
                    subtitle: "SKINCARE & ACNE CARE",
                    description: "개인 맞춤형 스킨케어와 여드름 치료로 건강한 피부를 만들어드립니다.",
                    features: ["인텐스울트라", "아쿠아필", "블랙필", "라라필 관리5종", "피코프락셀"],
                    slug: "skincare-acne-care",
                    image: "/service-skincare-acne-gradient.png",
                  },
                  {
                    title: "제모",
                    subtitle: "HAIR REMOVAL",
                    description: "부위별 맞춤 아이스 제모로 매끄럽고 깔끔한 피부를 선사합니다.",
                    features: ["부위별 아이스 제모", "안전한 레이저 제모", "개인 맞춤 관리"],
                    slug: "hair-removal",
                    image: "/service-hair-removal-gradient.png",
                  },
                  {
                    title: "피부질환 치료",
                    subtitle: "DERMATOLOGY TREATMENT",
                    description: "다양한 피부질환을 전문적으로 진단하고 치료합니다.",
                    features: ["알레르기", "지루피부염", "무좀", "탈모"],
                    slug: "dermatology-treatment",
                    image: "/service-dermatology-gradient.png",
                  },
                  {
                    title: "모공·색소 치료",
                    subtitle: "PORE & PIGMENT CARE",
                    description: "모공 축소와 색소 개선으로 깨끗하고 매끄러운 피부를 만들어드립니다.",
                    features: ["모공 축소", "탄력 개선", "기미·색소·잡티 치료", "리프팅"],
                    slug: "pore-pigment-care",
                    image: "/service-pore-pigment-gradient.png",
                  },
                ].map((service, index) => (
                  <Card
                    key={index}
                    className="group hover:shadow-xl transition-all duration-300 border border-rose-100 bg-white overflow-hidden flex flex-col h-full"
                  >
                    <div className="relative w-full h-48 overflow-hidden flex-shrink-0">
                      <Image
                        src={service.image || "/placeholder.svg"}
                        alt={service.title}
                        fill
                        className="object-cover rounded-t-xl"
                      />
                    </div>
                    <CardContent className="p-6 flex flex-col flex-1">
                      <div className="mb-4">
                        <p className="text-xs font-medium text-rose-400 mb-1">{service.subtitle}</p>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 min-h-[3.5rem] flex items-center">
                          {service.title}
                        </h3>
                      </div>
                      <CardDescription className="text-gray-600 leading-relaxed mb-4 font-medium min-h-[3rem] flex items-start">
                        {service.description}
                      </CardDescription>
                      <div className="flex-1 flex flex-col">
                        <ul className="space-y-2 mb-6 flex-1">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center text-sm text-gray-600 font-medium">
                              <CheckCircle className="w-4 h-4 text-rose-300 mr-2 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                        <Link href={`/programs/${service.slug}`} className="mt-auto">
                          <Button className="w-full bg-rose-300 hover:bg-rose-400 text-white font-medium">
                            <Calendar className="w-4 h-4 mr-2" />
                            예약하기
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Equipment Section */}
        <section id="equipment" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-rose-50 text-rose-600 hover:bg-rose-50 font-medium">
                <Settings className="w-4 h-4 mr-1" />
                보유 장비
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                <span className="text-rose-400">최신 의료 장비</span>로 더욱{" "}
                <span className="text-rose-400">안전하고 효과적인</span> 치료
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium">
                FDA 승인을 받은 검증된 장비들로 안전하고 확실한 결과를 약속드립니다
              </p>
            </div>

            <EquipmentGrid />

            <div className="text-center mt-12">
              <div className="inline-flex items-center px-6 py-3 bg-rose-50 rounded-full">
                <Zap className="w-5 h-5 text-rose-400 mr-2" />
                <span className="text-rose-600 font-semibold">
                  모든 장비는 정품이며 정기적인 점검과 관리를 받고 있습니다
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* News/Blog Section */}
        <section id="news" className="py-20 bg-gradient-to-b from-rose-50 to-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-rose-50 text-rose-600 hover:bg-rose-50 font-medium">
                <Newspaper className="w-4 h-4 mr-1" />
                벨로아 소식
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                벨로아 의원의 <span className="text-rose-400">최신 소식</span>을 전해드립니다
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium">
                피부 건강 정보, 이벤트 소식, 의원 공지사항 등을 확인하세요.
              </p>
            </div>

            {/* Desktop Grid */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {newsItems.map((news, index) => (
                <Link key={index} href={news.url}>
                  <Card className="group hover:shadow-lg transition-shadow duration-300 border border-rose-100 bg-white cursor-pointer h-full flex flex-col">
                    <div className="relative w-full h-48 overflow-hidden flex-shrink-0">
                      <Image
                        src={news.image || "/placeholder.svg"}
                        alt={news.title}
                        fill
                        className="object-cover rounded-t-xl group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-6 flex flex-col flex-grow">
                      <CardTitle className="text-lg font-bold text-gray-900 mb-2 group-hover:text-rose-400 transition-colors line-clamp-2 min-h-[3.5rem]">
                        {news.title}
                      </CardTitle>
                      <CardDescription className="text-gray-600 mb-4 font-medium line-clamp-3 flex-grow">
                        {news.excerpt}
                      </CardDescription>
                      <div className="flex justify-between items-center text-sm text-gray-500 mt-auto">
                        <span className="font-medium">{news.date}</span>
                        <div className="text-rose-400 hover:underline flex items-center font-medium">
                          더보기 <ArrowRight className="w-4 h-4 ml-1" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {/* Mobile Horizontal Scroll */}
            <div className="md:hidden">
              <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide">
                <div className="flex gap-4" style={{ width: `${newsItems.length * 280}px` }}>
                  {newsItems.map((news, index) => (
                    <Link key={index} href={news.url}>
                      <Card className="group hover:shadow-lg transition-shadow duration-300 border border-rose-100 bg-white cursor-pointer flex-shrink-0 w-64">
                        <div className="relative w-full h-40 overflow-hidden">
                          <Image
                            src={news.image || "/placeholder.svg"}
                            alt={news.title}
                            fill
                            className="object-cover rounded-t-xl group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <CardContent className="p-4 flex flex-col">
                          <CardTitle className="text-base font-bold text-gray-900 mb-2 group-hover:text-rose-400 transition-colors line-clamp-2 min-h-[2.5rem]">
                            {news.title}
                          </CardTitle>
                          <CardDescription className="text-gray-600 mb-3 font-medium text-sm line-clamp-2 flex-grow">
                            {news.excerpt}
                          </CardDescription>
                          <div className="flex justify-between items-center text-xs text-gray-500 mt-auto">
                            <span className="font-medium">{news.date}</span>
                            <div className="text-rose-400 hover:underline flex items-center font-medium">
                              더보기 <ArrowRight className="w-3 h-3 ml-1" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            {/* News/Blog Section 끝부분에 추가 */}
            <div className="text-center mt-12">
              <Link href="/news">
                <Button
                  variant="outline"
                  className="border-rose-200 text-rose-500 hover:bg-rose-50 bg-transparent font-medium"
                >
                  모든 소식 보기
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Doctor Introduction Section */}
        <section id="doctor" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-rose-50 text-rose-600 hover:bg-rose-50 font-medium">의료진 소개</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                <span className="text-rose-400">1인 진료</span>로 더욱{" "}
                <span className="text-rose-400">세심하고 정밀한</span> 상담과 치료
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium">
                진심 어린 상담과 검증된 치료, 고객의 시간과 감정을 존중하는 마음으로 정직하고 성실한 진료를 약속드립니다
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <Card className="bg-white border-rose-100 shadow-lg overflow-hidden">
                <div className="flex flex-col lg:grid lg:grid-cols-2 gap-0">
                  <div className="relative h-[280px] sm:h-[320px] lg:h-auto bg-gradient-to-br from-rose-100 via-rose-200 to-rose-400 flex justify-center shadow-inner lg:items-end items-end">
                    <Image
                      src="/doctor-yoo-new.png"
                      alt="유지현 원장"
                      width={200}
                      height={250}
                      className="object-contain drop-shadow-lg max-h-[240px] sm:max-h-[280px] lg:max-h-[600px] lg:w-[480px] lg:h-[600px]"
                      priority
                    />
                  </div>
                  <div className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
                    <div className="mb-6">
                      <Badge className="mb-3 bg-rose-50 text-rose-600 font-medium">대표원장</Badge>
                      <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">유지현 원장</h3>
                      <p className="text-lg text-rose-400 font-semibold">가정의학과 전문의</p>
                    </div>

                    <div className="space-y-4 mb-8">
                      <div className="flex items-start space-x-3">
                        <GraduationCap className="w-5 h-5 text-rose-300 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-semibold text-gray-900">학력 및 경력</p>
                          <p className="text-gray-600 font-medium">경희대학교 외래 교수</p>
                          <p className="text-gray-600 font-medium">가정의학과 전문의</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Stethoscope className="w-5 h-5 text-rose-300 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-semibold text-gray-900">진료 철학</p>
                          <p className="text-gray-600 font-medium">1인 진료를 통한 세심하고 정밀한 상담</p>
                          <p className="text-gray-600 font-medium">풍부한 시술 경험과 임상 노하우</p>
                          <p className="text-gray-600 font-medium">피부뿐 아니라 마음까지 편안한 공간</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Award className="w-5 h-5 text-rose-300 mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-semibold text-gray-900">전문분야</p>
                          <p className="text-gray-600 font-medium">피부질환 클리닉</p>
                          <p className="text-gray-600 font-medium">모공, 탄력, 리프팅</p>
                          <p className="text-gray-600 font-medium">기미, 색소, 잡티 치료</p>
                          <p className="text-gray-600 font-medium">보톡스, 스킨부스터</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-rose-50 p-4 rounded-lg">
                      <p className="text-gray-700 italic font-medium">
                        "자연스러운 아름다움, 건강한 피부, 당신의 미소를 위한 첫걸음, 벨로아의원이 함께하겠습니다."
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-gradient-to-b from-rose-50 to-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-rose-50 text-rose-600 hover:bg-rose-50 font-medium">오시는길 & 예약</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">벨로아 의원 방문하기</h2>
              <p className="text-lg text-gray-600 font-medium">
                편리한 교통과 쾌적한 환경에서 최고의 피부 치료를 받으세요
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-rose-100 min-h-full">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">진료 안내</h3>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center">
                      <Phone className="w-6 h-6 text-rose-300" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">전화번호</h4>
                      <p className="text-gray-600 text-lg font-bold">02-475-7575</p>
                      <p className="text-sm text-gray-500 font-medium">예약 및 상담 문의</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center">
                      <Clock className="w-6 h-6 text-rose-300" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">진료시간</h4>
                      <div className="space-y-1 text-gray-600 text-sm">
                        <p className="font-medium">
                          <span className="font-semibold">월요일:</span> 10:00 - 20:30 (휴게시간 13:00-14:00)
                        </p>
                        <p className="font-medium">
                          <span className="font-semibold">화요일:</span> 10:00 - 19:00 (휴게시간 13:00-14:00)
                        </p>
                        <p className="font-medium">
                          <span className="font-semibold">수요일:</span> 10:00 - 19:00 (휴게시간 13:00-14:00)
                        </p>
                        <p className="font-medium">
                          <span className="font-semibold">목요일:</span> 10:00 - 20:30 (휴게시간 13:00-14:00)
                        </p>
                        <p className="font-medium">
                          <span className="font-semibold">금요일:</span> 10:00 - 19:00 (휴게시간 13:00-14:00)
                        </p>
                        <p className="font-medium">
                          <span className="font-semibold">토요일:</span> 09:30 - 14:30
                        </p>
                        <p className="text-rose-400 font-bold">일요일 정기휴무</p>
                        <p className="text-xs text-gray-500 mt-2 font-medium">※ 시술예약은 30분전 마감</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-rose-100">
                  <h4 className="font-semibold text-gray-900 mb-3">카카오톡 상담</h4>
                  <Button
                    onClick={() => window.open("http://pf.kakao.com/_GMran/chat", "_blank")}
                    className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-medium"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    카카오톡 상담하기
                  </Button>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-rose-100 min-h-full">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">찾아오시는 길</h3>

                {/* 지도 */}
                <div className="aspect-video bg-gray-100 rounded-xl flex items-center justify-center mb-6">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3164.123!2d127.134598482633!3d37.525278790252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x0!2zMzfCsDMxJzMxLjAiTiAxMjfCsDA4JzA0LjYiRQ!5e0!3m2!1sko!2skr!4v1640995200000!5m2!1sko!2skr&markers=color:red%7C37.525278790252,127.134598482633"
                    width="100%"
                    height="100%"
                    style={{ border: 0, borderRadius: "12px" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>

                {/* 주소 정보 */}
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-rose-300" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">주소</h4>
                    <p className="text-gray-600 font-medium">서울특별시 강동구 양재대로89가길 29</p>
                    <p className="text-gray-600 font-medium">3층 301호</p>
                    <p className="text-sm text-rose-400 font-medium mt-1">📍 나이키(올림픽점) 건물 뒷편</p>
                  </div>
                </div>

                {/* 버튼 3개 */}
                <div className="grid grid-cols-3 gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-rose-200 text-rose-500 hover:bg-rose-50 bg-transparent font-medium"
                    onClick={() => {
                      navigator.clipboard.writeText("서울특별시 강동구 양재대로89가길 29 3층 301호")
                      alert("주소가 복사되었습니다!")
                    }}
                  >
                    주소 복사
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-rose-200 text-rose-500 hover:bg-rose-50 bg-transparent font-medium"
                    onClick={() =>
                      window.open(
                        "https://map.kakao.com/link/search/서울특별시 강동구 양재대로89가길 29 3층 301호",
                        "_blank",
                      )
                    }
                  >
                    카카오맵
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-rose-200 text-rose-500 hover:bg-rose-50 bg-transparent font-medium"
                    onClick={() =>
                      window.open(
                        "https://map.naver.com/v5/search/서울특별시 강동구 양재대로89가길 29 3층 301호",
                        "_blank",
                      )
                    }
                  >
                    네이버 지도
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Floating Kakao Button */}
        <SimpleFloatingKakaoButton />

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="md:col-span-2">
                <div className="flex items-center space-x-3 mb-4">
                  <Image
                    src="/belloa-footer-logo-white.png"
                    alt="벨로아 클리닉 로고"
                    width={60}
                    height={60}
                    className="w-15 h-15"
                  />
                  <div>
                    <h3 className="text-xl font-bold">벨로아 의원</h3>
                    <p className="text-sm text-gray-400 font-medium">BELLOA CLINIC</p>
                  </div>
                </div>
                <p className="text-gray-400 mb-4 leading-relaxed font-medium">
                  벨로아의 부드러움으로, 당신의 피부를 완성합니다.
                  <br />
                  편안하게, 부담 없이, 결과로 증명하는 진료를 약속드립니다.
                </p>
                <div className="text-sm text-gray-500">
                  <p className="font-medium">사업자등록번호: 707-14-02504</p>
                  <p className="font-medium">대표자: 유지현 | 의료기관명: 벨로아의원</p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-4">빠른 링크</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>
                    <Link href="#services" className="hover:text-white transition-colors font-medium">
                      이벤트 & 진료과목
                    </Link>
                  </li>
                  <li>
                    <Link href="#equipment" className="hover:text-white transition-colors font-medium">
                      보유장비
                    </Link>
                  </li>
                  <li>
                    <Link href="/news" className="hover:text-white transition-colors font-medium">
                      소식
                    </Link>
                  </li>
                  <li>
                    <Link href="#doctor" className="hover:text-white transition-colors font-medium">
                      의료진
                    </Link>
                  </li>
                  <li>
                    <Link href="#contact" className="hover:text-white transition-colors font-medium">
                      오시는길
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">연락처</h4>
                <ul className="space-y-2 text-gray-400">
                  <li className="font-medium">📞 02-475-7575 </li>
                  <li className="font-medium">
                    📍 서울특별시 강동구 양재대로89가길 29
                    <br />
                    3층 301호
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p className="font-medium">&copy; 2025 벨로아 의원. All rights reserved.</p>
            </div>
          </div>
        </footer>

        {/* Mobile Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-rose-100 md:hidden">
          <div className="grid grid-cols-5 py-2">
            <div
              onClick={() => {
                alert("🚧 Coming Soon\n\n더 좋은 서비스를 위해 준비 중입니다.\n조만간 찾아뵙겠습니다.")
              }}
              className="flex flex-col items-center justify-center p-2 cursor-pointer"
            >
              <Megaphone className="w-5 h-5 text-gray-600 mb-1" />

              <span className="text-xs text-gray-600">이벤트</span>
            </div>
            <Link href="/news" className="flex flex-col items-center justify-center p-2">
              <Newspaper className="w-5 h-5 text-gray-600 mb-1" />
              <span className="text-xs text-gray-600">소식</span>
            </Link>
            <div
              className="flex flex-col items-center justify-center p-2 cursor-pointer"
              onClick={() => {
                const servicesSection = document.getElementById("services")
                if (servicesSection) {
                  servicesSection.scrollIntoView({ behavior: "smooth" })
                }
              }}
            >
              <div className="w-12 h-12 bg-rose-300 rounded-full flex items-center justify-center mb-1 shadow-lg">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs text-rose-500 font-semibold">예약하기</span>
            </div>
            <div
              onClick={() => {
                // 간단한 URL 방식으로 카카오톡 채팅 열기
                window.open("http://pf.kakao.com/_GMran/chat", "_blank")
              }}
              className="flex flex-col items-center justify-center p-2 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 text-gray-600 mb-1" />
              <span className="text-xs text-gray-600">카카오톡</span>
            </div>
            <button
              onClick={() => window.open("tel:02-475-7575")}
              className="flex flex-col items-center justify-center p-2"
            >
              <Phone className="w-5 h-5 text-gray-600 mb-1" />
              <span className="text-xs text-gray-600">전화하기</span>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
