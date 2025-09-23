import type { Metadata } from "next"
import EventPageClient from "./EventPageClient"
import { getEventData } from "./getEventData"

interface EventPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const event = getEventData(params?.slug)

  if (!event) {
    return {
      title: "이벤트를 찾을 수 없습니다 | 벨로아 의원",
    }
  }

  return {
    title: `${event.title} | 벨로아 의원`,
    description: event.description,
    openGraph: {
      title: `${event.title} | 벨로아 의원`,
      description: event.description,
      images: [event.image],
    },
  }
}

export default function EventPage({ params }: EventPageProps) {
  // params가 undefined일 수 있으므로 안전하게 처리
  if (!params?.slug) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">잘못된 접근입니다</h1>
          <p className="text-gray-600 mb-4">올바른 이벤트 페이지로 접근해주세요.</p>
        </div>
      </div>
    )
  }

  return <EventPageClient params={params} />
}
