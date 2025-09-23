"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, ArrowRight, Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import Image from "next/image"
import { getNewsData } from "./[slug]/getNewsData"

export default function NewsListClient() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("전체")

  // 뉴스 슬러그 목록 (최신순)
  const newsSlugs = ["consumer-coupon-2025", "emface-sofwave-introduction", "belloa-clinic-grand-opening"]

  // 각 슬러그에 대한 뉴스 데이터 가져오기
  const allNews = newsSlugs
    .map((slug) => {
      const newsData = getNewsData(slug)
      return newsData ? { ...newsData, slug, url: `/news/${slug}` } : null
    })
    .filter(Boolean)

  // 카테고리 목록 생성
  const categories = ["전체", ...Array.from(new Set(allNews.map((news) => news.category)))]

  // 필터링된 뉴스
  const filteredNews = allNews.filter((news) => {
    const matchesSearch =
      news.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      news.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      news.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === "전체" || news.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-rose-100">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <Badge className="mb-4 bg-rose-50 text-rose-600 hover:bg-rose-50 font-medium">벨로아 소식</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              벨로아의원 <span className="text-rose-400">최신 소식</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium">
              피부 건강 정보, 이벤트 소식, 의원 공지사항 등 벨로아의원의 다양한 소식을 확인하세요.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* 검색 및 필터 */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="뉴스 제목, 내용, 태그로 검색..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-rose-200 focus:border-rose-400"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <div className="flex gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className={
                      selectedCategory === category
                        ? "bg-rose-400 hover:bg-rose-500 text-white"
                        : "border-rose-200 text-rose-600 hover:bg-rose-50"
                    }
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* 검색 결과 정보 */}
          <div className="text-sm text-gray-600 font-medium">
            총 <span className="font-bold text-rose-600">{filteredNews.length}</span>개의 소식이 있습니다.
            {searchTerm && (
              <span className="ml-2">
                '<span className="font-semibold">{searchTerm}</span>' 검색 결과
              </span>
            )}
          </div>
        </div>

        {/* 뉴스 목록 */}
        {filteredNews.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((news, index) => (
              <Link key={index} href={news.url}>
                <Card className="group hover:shadow-xl transition-all duration-300 border border-rose-100 bg-white cursor-pointer h-full flex flex-col overflow-hidden">
                  <div className="relative w-full h-48 overflow-hidden flex-shrink-0">
                    <Image
                      src={news.image || "/placeholder.svg"}
                      alt={news.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-white/90 text-rose-600 hover:bg-white/90 font-medium">{news.category}</Badge>
                    </div>
                  </div>
                  <CardContent className="p-6 flex flex-col flex-grow">
                    <CardTitle className="text-xl font-bold text-gray-900 mb-3 group-hover:text-rose-400 transition-colors line-clamp-2 min-h-[3.5rem]">
                      {news.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 mb-4 font-medium line-clamp-3 flex-grow leading-relaxed">
                      {news.excerpt}
                    </CardDescription>

                    {/* 태그 */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {news.tags.slice(0, 3).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-2 py-1 bg-rose-50 text-rose-600 text-xs rounded-full font-medium"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex justify-between items-center text-sm text-gray-500 mt-auto pt-4 border-t border-gray-100">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span className="font-medium">{news.date}</span>
                      </div>
                      <div className="text-rose-400 hover:underline flex items-center font-medium group-hover:text-rose-500">
                        더보기 <ArrowRight className="w-4 h-4 ml-1" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto mb-4" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">검색 결과가 없습니다</h3>
            <p className="text-gray-500 font-medium">다른 검색어를 시도해보세요.</p>
            <Button
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("전체")
              }}
              className="mt-4 bg-rose-400 hover:bg-rose-500 text-white"
            >
              전체 소식 보기
            </Button>
          </div>
        )}

        {/* CTA 섹션 */}
        <div className="mt-16 text-center bg-white p-8 rounded-2xl border border-rose-100 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            벨로아의원과 함께하는 <span className="text-rose-400">아름다운 변화</span>
          </h3>
          <p className="text-gray-600 mb-6 font-medium">
            전문적인 상담과 맞춤형 치료로 건강하고 아름다운 피부를 만들어보세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-rose-400 hover:bg-rose-500 text-white font-medium"
              onClick={() => window.open("tel:0507-1328-7579")}
            >
              <Calendar className="w-5 h-5 mr-2" />
              상담 예약하기
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-rose-200 text-rose-600 hover:bg-rose-50 font-medium bg-transparent"
              onClick={() => window.open("http://pf.kakao.com/_GMran/chat", "_blank")}
            >
              카카오톡 상담
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
