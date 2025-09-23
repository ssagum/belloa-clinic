interface EventData {
  slug: string
  title: string
  subtitle: string
  description: string
  originalPrice: number
  discountPrice: number
  discountRate: number
  image: string
  features: string[]
  process: string[]
  beforeAfter: {
    before: string
    after: string
  }
  precautions: string[]
}

const eventData: Record<string, EventData> = {
  "first-visit-event": {
    slug: "first-visit-event",
    title: "첫 방문 이벤트",
    subtitle: "벨로아의원 첫 방문 고객을 위한 특별 혜택",
    description:
      "벨로아의원을 처음 방문하시는 고객님께 드리는 특별한 혜택입니다. 다양한 시술을 합리적인 가격으로 경험해보세요.",
    originalPrice: 200000,
    discountPrice: 99000,
    discountRate: 50,
    image: "/first-visit-event-icon.png",
    features: ["피부 상담 및 진단", "기본 케어 시술", "맞춤형 홈케어 가이드", "다음 방문 할인 쿠폰 제공"],
    process: ["상담 및 피부 진단 (30분)", "맞춤형 시술 진행 (60분)", "애프터케어 및 관리법 안내 (15분)"],
    beforeAfter: {
      before: "/placeholder.svg?height=300&width=300&text=Before",
      after: "/placeholder.svg?height=300&width=300&text=After",
    },
    precautions: [
      "시술 전 메이크업을 완전히 제거해주세요",
      "시술 후 24시간 동안 사우나, 찜질방 이용을 피해주세요",
      "시술 부위에 강한 자극을 주지 마세요",
      "충분한 수분 섭취와 보습을 해주세요",
    ],
  },
  "acne-scaling-discount": {
    slug: "acne-scaling-discount",
    title: "여드름 스케일링 할인",
    subtitle: "깨끗하고 건강한 피부를 위한 전문 여드름 케어",
    description: "전문적인 여드름 스케일링으로 막힌 모공을 깨끗하게 정리하고 건강한 피부로 가꿔드립니다.",
    originalPrice: 150000,
    discountPrice: 89000,
    discountRate: 40,
    image: "/event-acne.png",
    features: ["딥클렌징 및 각질 제거", "여드름 압출 및 진정 케어", "모공 수축 관리", "항염 마스크 팩"],
    process: [
      "피부 상태 진단 및 상담 (15분)",
      "딥클렌징 및 스팀 케어 (20분)",
      "여드름 압출 및 스케일링 (40분)",
      "진정 케어 및 마스크 팩 (30분)",
    ],
    beforeAfter: {
      before: "/placeholder.svg?height=300&width=300&text=Before+Acne",
      after: "/placeholder.svg?height=300&width=300&text=After+Clear",
    },
    precautions: [
      "시술 전 항염제 복용을 중단해주세요",
      "시술 후 3일간 화장품 사용을 최소화해주세요",
      "직사광선 노출을 피하고 자외선 차단제를 사용해주세요",
      "시술 부위를 손으로 만지지 마세요",
    ],
  },
  "anti-aging-package": {
    slug: "anti-aging-package",
    title: "안티에이징 패키지",
    subtitle: "젊고 탄력있는 피부를 위한 종합 안티에이징 케어",
    description: "다양한 안티에이징 시술을 패키지로 구성하여 보다 효과적이고 경제적으로 젊은 피부를 되찾아드립니다.",
    originalPrice: 500000,
    discountPrice: 299000,
    discountRate: 40,
    image: "/event-antiaging.png",
    features: ["리프팅 레이저 시술", "콜라겐 부스터 주사", "고주파 리프팅", "프리미엄 안티에이징 마스크"],
    process: [
      "피부 노화 상태 정밀 진단 (20분)",
      "리프팅 레이저 시술 (40분)",
      "콜라겐 부스터 주사 (20분)",
      "고주파 리프팅 및 마무리 케어 (30분)",
    ],
    beforeAfter: {
      before: "/placeholder.svg?height=300&width=300&text=Before+Aging",
      after: "/placeholder.svg?height=300&width=300&text=After+Lifting",
    },
    precautions: [
      "시술 전 혈액순환 개선제 복용을 중단해주세요",
      "시술 후 1주일간 사우나, 찜질방 이용을 금해주세요",
      "충분한 보습과 자외선 차단이 필요합니다",
      "시술 후 일시적인 부종이 있을 수 있습니다",
    ],
  },
  "pigment-removal-special": {
    slug: "pigment-removal-special",
    title: "색소 제거 특가",
    subtitle: "깨끗하고 균일한 피부톤을 위한 전문 색소 제거",
    description: "기미, 주근깨, 잡티 등 다양한 색소 침착을 효과적으로 제거하여 맑고 깨끗한 피부로 만들어드립니다.",
    originalPrice: 300000,
    discountPrice: 199000,
    discountRate: 33,
    image: "/event-pigment.png",
    features: ["IPL 색소 제거 레이저", "토닝 레이저 시술", "미백 앰플 관리", "색소 재생 방지 케어"],
    process: [
      "색소 침착 상태 정밀 분석 (15분)",
      "IPL 레이저 시술 (30분)",
      "토닝 레이저 추가 시술 (20분)",
      "미백 앰플 및 진정 케어 (25분)",
    ],
    beforeAfter: {
      before: "/placeholder.svg?height=300&width=300&text=Before+Pigment",
      after: "/placeholder.svg?height=300&width=300&text=After+Clear",
    },
    precautions: [
      "시술 전 2주간 미백 화장품 사용을 중단해주세요",
      "시술 후 딱지가 생길 수 있으니 억지로 떼지 마세요",
      "자외선 차단제를 필수로 사용해주세요",
      "시술 후 일시적으로 색소가 진해질 수 있습니다",
    ],
  },
}

export function getEventData(slug: string): EventData | null {
  console.log("Getting event data for slug:", slug)
  console.log("Available event slugs:", Object.keys(eventData))

  // 정확한 매치 시도
  if (eventData[slug]) {
    console.log("Found exact match for slug:", slug)
    return eventData[slug]
  }

  // 슬러그 정규화 후 재시도
  const normalizedSlug = slug
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-")
  console.log("Normalized slug:", normalizedSlug)

  if (eventData[normalizedSlug]) {
    console.log("Found normalized match for slug:", normalizedSlug)
    return eventData[normalizedSlug]
  }

  // 부분 매치 시도
  const partialMatch = Object.keys(eventData).find((key) => key.includes(slug) || slug.includes(key))

  if (partialMatch) {
    console.log("Found partial match:", partialMatch)
    return eventData[partialMatch]
  }

  console.log("No event data found for slug:", slug)
  return null
}

export function getAllEventSlugs(): string[] {
  return Object.keys(eventData)
}
