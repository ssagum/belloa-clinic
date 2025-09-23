import type { Metadata } from "next"
import { notFound } from "next/navigation"
import NewsPageClient from "./NewsPageClient"
import { getNewsData } from "./getNewsData"

interface NewsPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: NewsPageProps): Promise<Metadata> {
  try {
    const news = getNewsData(params.slug)

    if (!news) {
      return {
        title: "소식을 찾을 수 없습니다 | 벨로아 의원",
        description: "요청하신 소식을 찾을 수 없습니다.",
      }
    }

    return {
      title: `${news.title} | 벨로아 의원`,
      description: news.excerpt,
      openGraph: {
        title: `${news.title} | 벨로아 의원`,
        description: news.excerpt,
        images: [news.image],
        url: `https://www.beloaclinic.com/news/${params.slug}`,
        type: "article",
      },
      alternates: {
        canonical: `/news/${params.slug}`,
      },
    }
  } catch (error) {
    console.error("Error generating metadata:", error)
    return {
      title: "소식 | 벨로아 의원",
      description: "벨로아 의원 소식 페이지",
    }
  }
}

export default async function NewsPage({ params }: NewsPageProps) {
  try {
    const resolvedParams = await params

    // params 유효성 검사
    if (!resolvedParams?.slug) {
      console.error("No slug provided in params")
      notFound()
    }

    // 뉴스 데이터 존재 여부 확인
    const newsData = getNewsData(resolvedParams.slug)
    if (!newsData) {
      console.error("News not found for slug:", resolvedParams.slug)
      notFound()
    }

    return <NewsPageClient newsData={newsData} slug={resolvedParams.slug} />
  } catch (error) {
    console.error("Error in NewsPage:", error)
    notFound()
  }
}

// 정적 생성을 위한 generateStaticParams
export async function generateStaticParams() {
  return [
    { slug: "consumer-coupon-2025" },
    { slug: "emface-sofwave-introduction" },
    { slug: "belloa-clinic-grand-opening" },
  ]
}
