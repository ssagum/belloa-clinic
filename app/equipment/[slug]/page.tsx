import type { Metadata } from "next"
import { notFound } from "next/navigation"
import EquipmentClientPage from "./EquipmentClientPage"
import { getEquipmentData, getAllEquipmentSlugs } from "./getEquipmentData"

interface EquipmentPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: EquipmentPageProps): Promise<Metadata> {
  try {
    const equipment = getEquipmentData(params.slug)

    if (!equipment) {
      return {
        title: "장비를 찾을 수 없습니다 | 벨로아 의원",
        description: "요청하신 장비 정보를 찾을 수 없습니다.",
      }
    }

    return {
      title: `${equipment.name} (${equipment.englishName}) | 벨로아 의원`,
      description: equipment.description,
      keywords: [
        equipment.name,
        equipment.englishName,
        equipment.category,
        "벨로아 클리닉",
        "피부과",
        "미용 시술",
        "의료 장비",
      ].join(", "),
      openGraph: {
        title: `${equipment.name} | 벨로아 의원`,
        description: equipment.description,
        images: [equipment.image],
        url: `https://www.beloaclinic.com/equipment/${params.slug}`,
        type: "article",
      },
      alternates: {
        canonical: `/equipment/${params.slug}`,
      },
    }
  } catch (error) {
    console.error("Error generating metadata:", error)
    return {
      title: "장비 정보 | 벨로아 의원",
      description: "벨로아 의원 장비 정보 페이지",
    }
  }
}

export default async function EquipmentPage({ params }: EquipmentPageProps) {
  try {
    const resolvedParams = await params

    // params 유효성 검사
    if (!resolvedParams?.slug) {
      console.error("No slug provided in params")
      notFound()
    }

    // 장비 데이터 존재 여부 확인
    const equipmentData = getEquipmentData(resolvedParams.slug)
    if (!equipmentData) {
      console.error("Equipment not found for slug:", resolvedParams.slug)
      notFound()
    }

    return <EquipmentClientPage equipmentData={equipmentData} slug={resolvedParams.slug} />
  } catch (error) {
    console.error("Error in EquipmentPage:", error)
    notFound()
  }
}

// 정적 생성을 위한 generateStaticParams
export async function generateStaticParams() {
  const slugs = getAllEquipmentSlugs()
  return slugs.map((slug) => ({
    slug,
  }))
}
