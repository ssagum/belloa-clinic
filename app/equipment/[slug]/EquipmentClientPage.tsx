"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Phone, MessageCircle, CheckCircle, Clock, Users, Zap, Target, Award } from "lucide-react"
import { useMobile } from "@/hooks/use-mobile"

interface EquipmentData {
  name: string
  englishName: string
  category: string
  image: string
  description: string
  detailedDescription: string
  features: string[]
  effects: string[]
  recommendedFor: string[]
  duration: string
  sessions: string
  manufacturer: string
}

interface EquipmentClientPageProps {
  equipmentData: EquipmentData
  slug: string
}

export default function EquipmentClientPage({ equipmentData, slug }: EquipmentClientPageProps) {
  const isMobile = useMobile()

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

  const handlePhoneCall = () => {
    if (isMobile) {
      window.open("tel:02-475-7575")
    } else {
      navigator.clipboard.writeText("02-475-7575").then(() => {
        alert("02-475-7575\n번호가 복사되었습니다!")
      })
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-md border-b border-rose-50/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center">
              <Image
                src="/belloa-logo-transparent.png"
                alt="벨로아 클리닉 로고"
                width={280}
                height={100}
                className="h-20 w-auto hover:opacity-90 transition-opacity"
              />
            </Link>
            <div className="flex items-center space-x-4">
              <Button
                size="lg"
                className="bg-rose-300 hover:bg-rose-400 text-white font-medium"
                onClick={handlePhoneCall}
              >
                <Phone className="w-5 h-5 mr-2" />
                전화 상담
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <div className="mb-8">
            <Link href="/#equipment">
              <Button variant="outline" className="border-rose-200 text-rose-500 hover:bg-rose-50 bg-transparent">
                <ArrowLeft className="w-4 h-4 mr-2" />
                장비 목록으로 돌아가기
              </Button>
            </Link>
          </div>

          {/* Equipment Details */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Equipment Image */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-rose-50 to-rose-100 rounded-2xl overflow-hidden">
                <Image
                  src={equipmentData.image || "/placeholder.svg"}
                  alt={equipmentData.name}
                  fill
                  className="object-cover p-8"
                  priority
                />
              </div>
            </div>

            {/* Equipment Info */}
            <div className="flex flex-col justify-center">
              <div className="mb-6">
                <Badge className={`mb-4 font-medium ${getCategoryColor(equipmentData.category)}`}>
                  {equipmentData.category}
                </Badge>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">{equipmentData.name}</h1>
                <p className="text-xl text-gray-500 font-medium mb-4">{equipmentData.englishName}</p>
                <p className="text-lg text-gray-600 leading-relaxed font-medium">{equipmentData.description}</p>
              </div>

              {/* Quick Info */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-rose-50 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <Clock className="w-5 h-5 text-rose-400 mr-2" />
                    <span className="font-semibold text-gray-900">시술 시간</span>
                  </div>
                  <p className="text-gray-600 font-medium">{equipmentData.duration}</p>
                </div>
                <div className="bg-rose-50 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <Users className="w-5 h-5 text-rose-400 mr-2" />
                    <span className="font-semibold text-gray-900">권장 횟수</span>
                  </div>
                  <p className="text-gray-600 font-medium">{equipmentData.sessions}</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-rose-300 hover:bg-rose-400 text-white font-medium flex-1"
                  onClick={handlePhoneCall}
                >
                  <Phone className="w-5 h-5 mr-2" />
                  전화 상담
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-yellow-400 text-yellow-600 hover:bg-yellow-50 flex-1 bg-transparent"
                  onClick={() => window.open("http://pf.kakao.com/_GMran/chat", "_blank")}
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  카카오톡 상담
                </Button>
              </div>
            </div>
          </div>

          {/* Detailed Information */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Features */}
            <Card className="border-rose-100">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mr-4">
                    <Zap className="w-6 h-6 text-rose-400" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">주요 특징</h3>
                </div>
                <ul className="space-y-3">
                  {equipmentData.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-rose-300 mr-3 flex-shrink-0" />
                      <span className="text-gray-600 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Effects */}
            <Card className="border-rose-100">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mr-4">
                    <Target className="w-6 h-6 text-rose-400" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">치료 효과</h3>
                </div>
                <ul className="space-y-3">
                  {equipmentData.effects.map((effect, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-rose-300 mr-3 flex-shrink-0" />
                      <span className="text-gray-600 font-medium">{effect}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Recommended For */}
            <Card className="border-rose-100">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mr-4">
                    <Users className="w-6 h-6 text-rose-400" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">추천 대상</h3>
                </div>
                <ul className="space-y-3">
                  {equipmentData.recommendedFor.map((recommendation, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-rose-300 mr-3 flex-shrink-0" />
                      <span className="text-gray-600 font-medium">{recommendation}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Description */}
          <Card className="border-rose-100 mb-16">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mr-4">
                  <Award className="w-6 h-6 text-rose-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">상세 정보</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg font-medium">{equipmentData.detailedDescription}</p>
            </CardContent>
          </Card>

          {/* Contact Section */}
          <Card className="border-rose-100 bg-gradient-to-r from-rose-50 to-orange-50">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{equipmentData.name} 시술 상담 받기</h3>
              <p className="text-gray-600 mb-8 font-medium">
                전문의와의 1:1 상담을 통해 개인 맞춤형 치료 계획을 세워보세요
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <Button
                  size="lg"
                  className="bg-rose-300 hover:bg-rose-400 text-white font-medium"
                  onClick={handlePhoneCall}
                >
                  <Phone className="w-5 h-5 mr-2" />
                  02-475-7575
                </Button>
                <Button
                  size="lg"
                  className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-medium"
                  onClick={() => window.open("http://pf.kakao.com/_GMran/chat", "_blank")}
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  카카오톡 상담
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
