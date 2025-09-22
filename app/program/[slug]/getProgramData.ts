interface ProgramData {
  slug: string
  title: string
  subtitle: string
  description: string
  price: number
  duration: string
  image: string
  features: string[]
  process: string[]
  beforeAfter: {
    before: string
    after: string
  }
  precautions: string[]
  targetAudience: string[]
}

const programData: Record<string, ProgramData> = {
  "acne-treatment": {
    slug: "acne-treatment",
    title: "여드름 집중 치료 프로그램",
    subtitle: "체계적인 여드름 치료로 깨끗한 피부 완성",
    description: "개인별 여드름 유형에 맞춘 맞춤형 치료 프로그램으로 근본적인 여드름 개선을 도와드립니다.",
    price: 250000,
    duration: "4주 과정 (주 1회)",
    image: "/service-acne.png",
    features: [
      "개인별 맞춤 여드름 분석",
      "염증성 여드름 집중 치료",
      "모공 케어 및 피지 조절",
      "흉터 예방 및 개선",
      "홈케어 가이드 제공",
    ],
    process: [
      "1주차: 피부 진단 및 염증 진정 치료",
      "2주차: 깊은 클렌징 및 각질 제거",
      "3주차: 모공 수축 및 피지 조절",
      "4주차: 마무리 케어 및 유지 관리법 교육",
    ],
    beforeAfter: {
      before: "/placeholder.svg?height=300&width=300&text=Before+Acne",
      after: "/placeholder.svg?height=300&width=300&text=After+Clear",
    },
    precautions: [
      "치료 기간 중 임의로 여드름을 짜지 마세요",
      "처방받은 약물을 정확히 복용해주세요",
      "자극적인 화장품 사용을 피해주세요",
      "충분한 수면과 균형잡힌 식단을 유지해주세요",
    ],
    targetAudience: [
      "반복적인 여드름으로 고민인 분",
      "염증성 여드름이 심한 분",
      "여드름 흉터가 걱정되는 분",
      "근본적인 여드름 치료를 원하는 분",
    ],
  },
  "anti-aging-care": {
    slug: "anti-aging-care",
    title: "프리미엄 안티에이징 케어",
    subtitle: "젊고 탄력있는 피부를 위한 종합 관리",
    description: "최신 안티에이징 기술과 프리미엄 케어로 피부 노화를 예방하고 개선하는 종합 프로그램입니다.",
    price: 400000,
    duration: "6주 과정 (주 1회)",
    image: "/service-antiaging.png",
    features: [
      "고주파 리프팅 시술",
      "콜라겐 생성 촉진 케어",
      "주름 개선 집중 관리",
      "탄력 증진 마사지",
      "프리미엄 안티에이징 제품 사용",
    ],
    process: [
      "1-2주차: 피부 상태 분석 및 기초 리프팅",
      "3-4주차: 집중 안티에이징 케어",
      "5-6주차: 탄력 증진 및 마무리 관리",
    ],
    beforeAfter: {
      before: "/placeholder.svg?height=300&width=300&text=Before+Aging",
      after: "/placeholder.svg?height=300&width=300&text=After+Lifting",
    },
    precautions: [
      "시술 후 충분한 보습이 필요합니다",
      "자외선 차단제를 필수로 사용해주세요",
      "시술 당일 사우나, 찜질방 이용을 피해주세요",
      "권장하는 홈케어 제품을 사용해주세요",
    ],
    targetAudience: [
      "피부 노화가 시작된 분",
      "주름과 탄력 저하가 고민인 분",
      "프리미엄 케어를 원하는 분",
      "지속적인 안티에이징 관리를 원하는 분",
    ],
  },
  "pigment-care": {
    slug: "pigment-care",
    title: "색소 집중 케어 프로그램",
    subtitle: "맑고 균일한 피부톤�� 위한 전문 케어",
    description: "기미, 주근깨, 잡티 등 다양한 색소 문제를 체계적으로 개선하는 전문 프로그램입니다.",
    price: 320000,
    duration: "8주 과정 (주 1회)",
    image: "/service-pigment.png",
    features: [
      "정밀 색소 분석 및 진단",
      "단계별 색소 제거 레이저",
      "미백 집중 케어",
      "색소 재생 방지 관리",
      "맞춤형 홈케어 처방",
    ],
    process: [
      "1-2주차: 색소 분석 및 기초 레이저 치료",
      "3-5주차: 집중 색소 제거 시술",
      "6-8주차: 미백 케어 및 유지 관리",
    ],
    beforeAfter: {
      before: "/placeholder.svg?height=300&width=300&text=Before+Pigment",
      after: "/placeholder.svg?height=300&width=300&text=After+Clear",
    },
    precautions: [
      "치료 기간 중 자외선 노출을 최소화해주세요",
      "시술 후 딱지가 생기면 자연스럽게 떨어질 때까지 기다려주세요",
      "미백 화장품 사용 시 의료진과 상담 후 사용해주세요",
      "충분한 수분 공급과 보습이 중요합니다",
    ],
    targetAudience: [
      "기미, 주근깨로 고민인 분",
      "불균일한 피부톤을 개선하고 싶은 분",
      "색소 침착이 심한 분",
      "맑고 깨끗한 피부를 원하는 분",
    ],
  },
  "pore-care": {
    slug: "pore-care",
    title: "모공 집중 케어 프로그램",
    subtitle: "깨끗하고 매끄러운 피부를 위한 모공 관리",
    description: "확대된 모공과 블랙헤드, 화이트헤드를 체계적으로 관리하여 매끄러운 피부로 개선합니다.",
    price: 200000,
    duration: "4주 과정 (주 1회)",
    image: "/service-pore.png",
    features: [
      "모공 상태 정밀 분석",
      "딥클렌징 및 각질 제거",
      "모공 수축 레이저 시술",
      "피지 조절 관리",
      "모공 케어 홈케어 가이드",
    ],
    process: [
      "1주차: 모공 분석 및 딥클렌징",
      "2주차: 각질 제거 및 모공 압출",
      "3주차: 모공 수축 레이저 시술",
      "4주차: 피지 조절 및 마무리 케어",
    ],
    beforeAfter: {
      before: "/placeholder.svg?height=300&width=300&text=Before+Pores",
      after: "/placeholder.svg?height=300&width=300&text=After+Smooth",
    },
    precautions: [
      "시술 후 모공에 이물질이 들어가지 않도록 주의해주세요",
      "과도한 세안은 피하고 순한 세안제를 사용해주세요",
      "시술 부위를 손으로 만지지 마세요",
      "처방받은 모공 케어 제품을 꾸준히 사용해주세요",
    ],
    targetAudience: [
      "확대된 모공으로 고민인 분",
      "블랙헤드, 화이트헤드가 많은 분",
      "피지 분비가 과다한 분",
      "매끄러운 피부 질감을 원하는 분",
    ],
  },
  "skin-regeneration": {
    slug: "skin-regeneration",
    title: "피부 재생 프로그램",
    subtitle: "손상된 피부의 근본적 재생과 회복",
    description: "다양한 피부 손상을 근본적으로 개선하고 건강한 피부로 재생시키는 종합 프로그램입니다.",
    price: 350000,
    duration: "6주 과정 (주 1회)",
    image: "/service-regeneration.png",
    features: [
      "피부 손상 정도 정밀 진단",
      "재생 레이저 시술",
      "콜라겐 생성 촉진 케어",
      "피부 장벽 강화 관리",
      "맞춤형 재생 케어 제품",
    ],
    process: [
      "1주차: 피부 상태 진단 및 기초 재생 케어",
      "2-3주차: 집중 재생 레이저 시술",
      "4-5주차: 콜라겐 생성 및 탄력 케어",
      "6주차: 피부 장벽 강화 및 마무리",
    ],
    beforeAfter: {
      before: "/placeholder.svg?height=300&width=300&text=Before+Damage",
      after: "/placeholder.svg?height=300&width=300&text=After+Regeneration",
    },
    precautions: [
      "재생 기간 중 충분한 휴식과 수면이 필요합니다",
      "자극적인 화장품이나 시술을 피해주세요",
      "처방받은 재생 크림을 꾸준히 사용해주세요",
      "재생 과정에서 일시적인 각질이 생길 수 있습니다",
    ],
    targetAudience: [
      "여드름 흉터로 고민인 분",
      "피부 손상이 심한 분",
      "피부 재생이 필요한 분",
      "건강한 피부로 회복하고 싶은 분",
    ],
  },
  "body-care": {
    slug: "body-care",
    title: "바디 케어 프로그램",
    subtitle: "전신 피부 관리를 위한 종합 케어",
    description: "얼굴뿐만 아니라 전신 피부의 건강과 아름다움을 위한 전문적인 바디 케어 프로그램입니다.",
    price: 280000,
    duration: "4주 과정 (주 1회)",
    image: "/service-body.png",
    features: [
      "전신 피부 상태 진단",
      "바디 딥클렌징 및 각질 제거",
      "보습 및 영양 공급 케어",
      "바디 마사지 및 순환 개선",
      "바디 케어 제품 처방",
    ],
    process: [
      "1주차: 전신 피부 진단 및 딥클렌징",
      "2주차: 집중 각질 제거 및 보습 케어",
      "3주차: 영양 공급 및 탄력 케어",
      "4주차: 마무리 케어 및 홈케어 교육",
    ],
    beforeAfter: {
      before: "/placeholder.svg?height=300&width=300&text=Before+Body",
      after: "/placeholder.svg?height=300&width=300&text=After+Smooth",
    },
    precautions: [
      "시술 후 충분한 수분 섭취가 필요합니다",
      "꽉 끼는 옷보다는 여유있는 옷을 착용해주세요",
      "시술 당일 과도한 운동은 피해주세요",
      "처방받은 바디 로션을 꾸준히 사용해주세요",
    ],
    targetAudience: [
      "전신 피부 관리가 필요한 분",
      "건조하고 거친 피부로 고민인 분",
      "바디 케어에 관심이 많은 분",
      "매끄럽고 부드러운 피부를 원하는 분",
    ],
  },
}

export function getProgramData(slug: string): ProgramData | null {
  console.log("Getting program data for slug:", slug)
  console.log("Available program slugs:", Object.keys(programData))

  // 정확한 매치 시도
  if (programData[slug]) {
    console.log("Found exact match for slug:", slug)
    return programData[slug]
  }

  // 슬러그 정규화 후 재시도
  const normalizedSlug = slug
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-")
  console.log("Normalized slug:", normalizedSlug)

  if (programData[normalizedSlug]) {
    console.log("Found normalized match for slug:", normalizedSlug)
    return programData[normalizedSlug]
  }

  // 부분 매치 시도
  const partialMatch = Object.keys(programData).find((key) => key.includes(slug) || slug.includes(key))

  if (partialMatch) {
    console.log("Found partial match:", partialMatch)
    return programData[partialMatch]
  }

  console.log("No program data found for slug:", slug)
  return null
}

export function getAllProgramSlugs(): string[] {
  return Object.keys(programData)
}
