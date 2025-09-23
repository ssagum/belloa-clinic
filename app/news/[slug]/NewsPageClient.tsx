"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, Calendar, MessageCircle, ArrowLeft, User, ChevronRight } from 'lucide-react'
import Link from "next/link"
import Image from "next/image"
import { useAuth } from "@/contexts/AuthContext"
import SimpleFloatingKakaoButton from "@/components/SimpleFloatingKakaoButton"

interface NewsData {
  title: string
  content: string
  excerpt: string
  date: string
  author: string
  category: string
  image: string
  tags: string[]
}

interface NewsPageClientProps {
  newsData: NewsData
  slug: string
}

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

export default function NewsPageClient({ newsData, slug }: NewsPageClientProps) {
  const handleGoHome = () => {
    window.location.href = "/"
  }

  return (
    <div className="min-h-screen bg-white pb-16 md:pb-0">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-md border-b border-rose-50/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center">
                <Image
                  src="/belloa-logo-transparent.png"
                  alt="벨로아 클리닉 로고"
                  width={280}
                  height={100}
                  className="h-16 w-auto hover:opacity-90 transition-opacity"
                />
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              <nav className="hidden md:flex items-center space-x-6">
                <Link href="/#services" className="text-gray-600 hover:text-rose-400 transition-colors font-medium">
                  이벤트 & 진료과목
                </Link>
                <Link href="/news" className="text-gray-600 hover:text-rose-400 transition-colors font-medium">
                  소식
                </Link>
                <Link href="/#doctor" className="text-gray-600 hover:text-rose-400 transition-colors font-medium">
                  의료진
                </Link>
                <Link href="/#contact" className="text-gray-600 hover:text-rose-400 transition-colors font-medium">
                  오시는길
                </Link>
              </nav>

              <div className="flex items-center space-x-4">
                <div className="hidden md:block">
                  <UserProfileHeader />
                </div>

                <Button
                  size="lg"
                  className="bg-rose-300 hover:bg-rose-400 text-white font-medium"
                  onClick={() => window.open("http://pf.kakao.com/_GMran/chat", "_blank")}
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  예약하기
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-rose-400 transition-colors font-medium">
              홈
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/news" className="hover:text-rose-400 transition-colors font-medium">
              소식
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">{newsData.title}</span>
          </nav>

          <div className="max-w-4xl mx-auto">
            {/* Article Header */}
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <Badge className="bg-rose-50 text-rose-600 hover:bg-rose-50 font-medium">{newsData.category}</Badge>
                {newsData.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="border-gray-200 text-gray-600 font-medium">
                    {tag}
                  </Badge>
                ))}
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight font-toss">
                {newsData.title}
              </h1>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-gray-200">
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span className="font-medium">{newsData.author}</span>
                  <span>•</span>
                  <span className="font-medium">{newsData.date}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <Link href="/">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-rose-200 text-rose-500 hover:bg-rose-50 font-medium bg-transparent"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      홈으로
                    </Button>
                  </Link>
                </div>
              </div>
            </header>

            {/* Featured Image */}
            {newsData.image && (
              <div className="relative w-full h-64 md:h-96 mb-8 rounded-xl overflow-hidden">
                <Image
                  src={newsData.image || "/placeholder.svg"}
                  alt={newsData.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {/* Article Content */}
            <article className="prose prose-lg max-w-none mb-12">
              <div
                className="news-content font-toss leading-relaxed text-gray-800"
                dangerouslySetInnerHTML={{ __html: newsData.content }}
              />
            </article>

            {/* Contact CTA */}
            <Card className="bg-gradient-to-r from-rose-50 to-orange-50 border-rose-100">
              <CardContent className="p-8">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 font-toss">더 자세한 상담이 필요하신가요?</h3>
                  <p className="text-gray-600 mb-6 font-medium">벨로아 의원의 전문의와 1:1 맞춤 상담을 받아보세요</p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      size="lg"
                      onClick={() => window.open("tel:02-475-7575")}
                      className="bg-rose-300 hover:bg-rose-400 text-white font-medium"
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
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-200">
              <Link href="/news">
                <Button
                  variant="outline"
                  className="border-rose-200 text-rose-500 hover:bg-rose-50 font-medium bg-transparent"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  목록으로
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Kakao Button */}
      <SimpleFloatingKakaoButton />

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-rose-100 md:hidden">
        <div className="grid grid-cols-3 py-2">
          <Link href="/news" className="flex flex-col items-center justify-center p-2">
            <ArrowLeft className="w-5 h-5 text-gray-600 mb-1" />
            <span className="text-xs text-gray-600">목록</span>
          </Link>
          <button
            onClick={() => window.open("http://pf.kakao.com/_GMran/chat", "_blank")}
            className="flex flex-col items-center justify-center p-2"
          >
            <div className="w-12 h-12 bg-rose-300 rounded-full flex items-center justify-center mb-1 shadow-lg">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <span className="text-xs text-rose-500 font-semibold">예약하기</span>
          </button>
          <Link href="/" className="flex flex-col items-center justify-center p-2">
            <ArrowLeft className="w-5 h-5 text-gray-600 mb-1" />
            <span className="text-xs text-gray-600">홈으로</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
