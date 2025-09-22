import type { Metadata } from "next"
import NewsListClient from "./NewsListClient"

export const metadata: Metadata = {
  title: "소식 | 벨로아 의원",
  description: "벨로아 의원의 최신 뉴스와 피부 건강 정보를 확인하세요",
  openGraph: {
    title: "소식 | 벨로아 의원",
    description: "벨로아 의원의 최신 뉴스와 피부 건강 정보를 확인하세요",
    url: "https://www.beloaclinic.com/news",
    type: "website",
  },
  alternates: {
    canonical: "/news",
  },
}

export default function NewsPage() {
  return <NewsListClient />
}
