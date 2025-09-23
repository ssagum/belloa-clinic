interface ProgramItem {
  name: string
  originalPrice?: number
  discountPrice: number
  unit?: string // e.g., "회", "샷", "cc"
  note?: string // e.g., "부가세 포함"
}

interface ProgramCategory {
  title: string
  items: ProgramItem[]
}

interface ProgramDetail {
  title: string
  subtitle: string
  description: string
  period: string
  image: string
  benefits?: string[]
  conditions?: string[]
  target?: string
  categories?: ProgramCategory[]
}

export const getProgramData = (slug: string | undefined): ProgramDetail | null => {
  // slug 안전성 검사 강화
  if (!slug || typeof slug !== "string" || slug.trim() === "") {
    console.error("Invalid slug provided:", slug)
    return null
  }

  // slug 정규화
  const normalizedSlug = slug.toLowerCase().trim()
  console.log("Processing program slug:", normalizedSlug)

  const programs: { [key: string]: ProgramDetail } = {
    "petit-procedure": {
      title: "쁘띠 시술",
      subtitle: "PETIT PROCEDURE",
      description: "자연스러운 변화를 위한 섬세한 시술로 아름다움을 완성합니다.",
      period: "상시 진행",
      image: "/placeholder-xowdq.png",
      categories: [
        {
          title: "보톡스 시술",
          items: [
            { name: "이마 보톡스", originalPrice: 150000, discountPrice: 120000, unit: "원" },
            { name: "눈가 보톡스", originalPrice: 120000, discountPrice: 100000, unit: "원" },
            { name: "턱 보톡스", originalPrice: 180000, discountPrice: 150000, unit: "원" },
          ],
        },
        {
          title: "필러 시술",
          items: [
            { name: "히알루론산 필러 1cc", originalPrice: 300000, discountPrice: 250000, unit: "원" },
            { name: "볼륨 필러 1cc", originalPrice: 350000, discountPrice: 300000, unit: "원" },
          ],
        },
        {
          title: "스킨부스터",
          items: [
            { name: "리쥬란 힐러 1cc", originalPrice: 200000, discountPrice: 180000, unit: "원" },
            { name: "스킨부스터 1회", originalPrice: 150000, discountPrice: 130000, unit: "원" },
          ],
        },
      ],
    },
    "lifting-toning-laser": {
      title: "리프팅·토닝 레이저",
      subtitle: "LIFTING & TONING LASER",
      description: "최신 레이저 장비로 탄력과 톤을 개선하여 젊은 피부를 만들어드립니다.",
      period: "상시 진행",
      image: "/placeholder-xowdq.png",
      categories: [
        {
          title: "리프팅 레이저",
          items: [
            { name: "엠페이스 1회", originalPrice: 200000, discountPrice: 180000, unit: "원" },
            { name: "소프웨이브 1회", originalPrice: 250000, discountPrice: 220000, unit: "원" },
            { name: "올리지오 300샷", originalPrice: 180000, discountPrice: 150000, unit: "원" },
          ],
        },
        {
          title: "토닝 레이저",
          items: [
            { name: "피코토닝 1회", originalPrice: 120000, discountPrice: 100000, unit: "원" },
            { name: "제네시스 1회", originalPrice: 100000, discountPrice: 80000, unit: "원" },
          ],
        },
      ],
    },
    "skincare-acne-care": {
      title: "스킨케어·여드름 관리",
      subtitle: "SKINCARE & ACNE CARE",
      description: "개인 맞춤형 스킨케어와 여드름 치료로 건강한 피부를 만들어드립니다.",
      period: "상시 진행",
      image: "/placeholder-xowdq.png",
      categories: [
        {
          title: "여드름 치료",
          items: [
            { name: "여드름 압출 + 진정관리", originalPrice: 80000, discountPrice: 60000, unit: "원" },
            { name: "아쿠아필 1회", originalPrice: 120000, discountPrice: 100000, unit: "원" },
            { name: "피코프락셀 1회", originalPrice: 150000, discountPrice: 130000, unit: "원" },
          ],
        },
        {
          title: "스킨케어 관리",
          items: [
            { name: "라라필 관리 1회", originalPrice: 100000, discountPrice: 80000, unit: "원" },
            { name: "블랙필 1회", originalPrice: 120000, discountPrice: 100000, unit: "원" },
          ],
        },
      ],
    },
    "hair-removal": {
      title: "제모",
      subtitle: "HAIR REMOVAL",
      description: "부위별 맞춤 아이스 제모로 매끄럽고 깔끔한 피부를 선사합니다.",
      period: "상시 진행",
      image: "/placeholder-xowdq.png",
      categories: [
        {
          title: "여성 제모",
          items: [
            { name: "겨드랑이 제모 1회", originalPrice: 50000, discountPrice: 40000, unit: "원" },
            { name: "다리 전체 제모 1회", originalPrice: 150000, discountPrice: 120000, unit: "원" },
            { name: "인중 제모 1회", originalPrice: 30000, discountPrice: 25000, unit: "원" },
          ],
        },
        {
          title: "남성 제모",
          items: [
            { name: "수염 제모 1회", originalPrice: 80000, discountPrice: 70000, unit: "원" },
            { name: "가슴 제모 1회", originalPrice: 120000, discountPrice: 100000, unit: "원" },
          ],
        },
      ],
    },
    "dermatology-treatment": {
      title: "피부질환 치료",
      subtitle: "DERMATOLOGY TREATMENT",
      description: "다양한 피부질환을 전문적으로 진단하고 치료합니다.",
      period: "상시 진행",
      image: "/placeholder-xowdq.png",
      categories: [
        {
          title: "피부질환 진료",
          items: [
            { name: "아토피 진료 + 처방", discountPrice: 50000, unit: "원" },
            { name: "지루피부염 치료", discountPrice: 60000, unit: "원" },
            { name: "무좀 치료", discountPrice: 40000, unit: "원" },
          ],
        },
        {
          title: "탈모 치료",
          items: [
            { name: "탈모 진단 + 상담", discountPrice: 30000, unit: "원" },
            { name: "탈모 치료 1개월", discountPrice: 150000, unit: "원" },
          ],
        },
      ],
    },
    "pore-pigment-care": {
      title: "모공·색소 치료",
      subtitle: "PORE & PIGMENT CARE",
      description: "모공 축소와 색소 개선으로 깨끗하고 매끄러운 피부를 만들어드립니다.",
      period: "상시 진행",
      image: "/placeholder-xowdq.png",
      categories: [
        {
          title: "모공 치료",
          items: [
            { name: "모공 축소 레이저 1회", originalPrice: 150000, discountPrice: 120000, unit: "원" },
            { name: "프락셀 레이저 1회", originalPrice: 200000, discountPrice: 180000, unit: "원" },
          ],
        },
        {
          title: "색소 치료",
          items: [
            { name: "기미 레이저 1회", originalPrice: 120000, discountPrice: 100000, unit: "원" },
            { name: "IPL 광치료 1회", originalPrice: 150000, discountPrice: 130000, unit: "원" },
            { name: "잡티 제거 1회", originalPrice: 80000, discountPrice: 70000, unit: "원" },
          ],
        },
      ],
    },
  }

  // 정확한 매치 시도
  const program = programs[normalizedSlug]
  if (program) {
    console.log("Found program data for slug:", normalizedSlug)
    return program
  }

  // 대체 매치 시도 (하이픈 변형)
  const alternativeKeys = Object.keys(programs).filter(
    (key) => key.replace(/-/g, "").toLowerCase() === normalizedSlug.replace(/-/g, "").toLowerCase(),
  )

  if (alternativeKeys.length > 0) {
    console.log("Found alternative match:", alternativeKeys[0])
    return programs[alternativeKeys[0]]
  }

  console.error("No program data found for slug:", normalizedSlug)
  console.log("Available program slugs:", Object.keys(programs))
  return null
}
