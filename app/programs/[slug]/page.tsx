import type { Metadata } from "next"
import { notFound } from "next/navigation"
import ProgramPageClient from "./ProgramPageClient"
import { getProgramData } from "./getProgramData"

interface ProgramPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: ProgramPageProps): Promise<Metadata> {
  try {
    const resolvedParams = await params
    const program = getProgramData(resolvedParams?.slug)

    if (!program) {
      return {
        title: "프로그램을 찾을 수 없습니다 | 벨로아 의원",
        description: "요청하신 프로그램을 찾을 수 없습니다.",
      }
    }

    return {
      title: `${program.title} | 벨로아 의원`,
      description: program.description,
      openGraph: {
        title: `${program.title} | 벨로아 의원`,
        description: program.description,
        images: [program.image],
        url: `https://www.beloaclinic.com/programs/${resolvedParams.slug}`,
        type: "website",
      },
      alternates: {
        canonical: `/programs/${resolvedParams.slug}`,
      },
    }
  } catch (error) {
    console.error("Error generating metadata:", error)
    return {
      title: "프로그램 | 벨로아 의원",
      description: "벨로아 의원 프로그램 페이지",
    }
  }
}

export default async function ProgramPage({ params }: ProgramPageProps) {
  try {
    const resolvedParams = await params

    // params 유효성 검사
    if (!resolvedParams?.slug) {
      console.error("No slug provided in params")
      notFound()
    }

    // 프로그램 데이터 존재 여부 확인
    const program = getProgramData(resolvedParams.slug)
    if (!program) {
      console.error("Program not found for slug:", resolvedParams.slug)
      notFound()
    }

    return <ProgramPageClient params={resolvedParams} />
  } catch (error) {
    console.error("Error in ProgramPage:", error)
    notFound()
  }
}

// 정적 생성을 위한 generateStaticParams
export async function generateStaticParams() {
  return [
    { slug: "petit-procedure" },
    { slug: "lifting-toning-laser" },
    { slug: "skincare-acne-care" },
    { slug: "hair-removal" },
    { slug: "dermatology-treatment" },
    { slug: "pore-pigment-care" },
  ]
}
