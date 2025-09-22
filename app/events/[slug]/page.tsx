import type { Metadata } from "next"
import { notFound } from "next/navigation"
import EventPageClient from "./EventPageClient"
import { getEventData } from "./getEventData"

interface EventPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  try {
    const resolvedParams = await params
    const event = getEventData(resolvedParams?.slug)

    if (!event) {
      return {
        title: "이벤트를 찾을 수 없습니다 | 벨로아 의원",
        description: "요청하신 이벤트를 찾을 수 없습니다.",
      }
    }

    return {
      title: `${event.title} | 벨로아 의원`,
      description: event.description,
      openGraph: {
        title: `${event.title} | 벨로아 의원`,
        description: event.description,
        images: [event.image],
        url: `https://www.beloaclinic.com/events/${resolvedParams.slug}`,
        type: "website",
      },
      alternates: {
        canonical: `/events/${resolvedParams.slug}`,
      },
    }
  } catch (error) {
    console.error("Error generating metadata:", error)
    return {
      title: "이벤트 | 벨로아 의원",
      description: "벨로아 의원 이벤트 페이지",
    }
  }
}

export default async function EventPage({ params }: EventPageProps) {
  try {
    const resolvedParams = await params

    // params 유효성 검사
    if (!resolvedParams?.slug) {
      console.error("No slug provided in params")
      notFound()
    }

    // 이벤트 데이터 존재 여부 확인
    const event = getEventData(resolvedParams.slug)
    if (!event) {
      console.error("Event not found for slug:", resolvedParams.slug)
      notFound()
    }

    return <EventPageClient params={resolvedParams} />
  } catch (error) {
    console.error("Error in EventPage:", error)
    notFound()
  }
}

// 정적 생성을 위한 generateStaticParams
export async function generateStaticParams() {
  return [
    { slug: "first-visit-event" },
    { slug: "acne-scaling-discount" },
    { slug: "anti-aging-package" },
    { slug: "pigment-treatment-promo" },
  ]
}
