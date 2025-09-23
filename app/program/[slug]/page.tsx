import type { Metadata } from "next"
import ProgramPageClient from "./ProgramPageClient"
import { getProgramData } from "./getProgramData"

interface ProgramPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: ProgramPageProps): Promise<Metadata> {
  const program = getProgramData(params?.slug)

  if (!program) {
    return {
      title: "프로그램을 찾을 수 없습니다 | 벨로아 의원",
    }
  }

  return {
    title: `${program.title} | 벨로아 의원`,
    description: program.description,
    openGraph: {
      title: `${program.title} | 벨로아 의원`,
      description: program.description,
      images: [program.image],
    },
  }
}

export default function ProgramPage({ params }: ProgramPageProps) {
  // params가 undefined일 수 있으므로 안전하게 처리
  if (!params?.slug) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">잘못된 접근입니다</h1>
          <p className="text-gray-600 mb-4">올바른 프로그램 페이지로 접근해주세요.</p>
        </div>
      </div>
    )
  }

  return <ProgramPageClient params={params} />
}
