interface EventItem {
  name: string
  originalPrice?: number
  discountPrice: number
  unit?: string // e.g., "회", "샷", "cc"
  note?: string // e.g., "부가세 포함"
}

interface EventCategory {
  title: string
  items: EventItem[]
}

interface EventDetail {
  title: string
  subtitle: string
  description: string
  period: string
  image: string
  benefits?: string[]
  conditions?: string[]
  target?: string
  categories?: EventCategory[] // New structure for detailed event
}

export const getEventData = (slug: string | undefined): EventDetail | null => {
  // slug 안전성 검사 강화
  if (!slug || typeof slug !== "string" || slug.trim() === "") {
    console.error("Invalid slug provided:", slug)
    return null
  }

  // slug 정규화
  const normalizedSlug = slug.toLowerCase().trim()
  console.log("Processing event slug:", normalizedSlug)

  const events: { [key: string]: EventDetail } = {
    "first-visit-event": {
      title: "첫 방문 이벤트",
      subtitle: "OPEN ~ 7/31까지 *1회 한정",
      description: "벨로아 의원 첫 방문 고객을 위한 특별한 혜택을 놓치지 마세요!",
      period: "OPEN ~ 2025.07.31",
      image: "/placeholder-0kn86.png",
      categories: [
        {
          title: "피부 코어 강화 리프팅 엠페이스 런칭 강동 유일",
          items: [
            {
              name: "VIP 쿠폰 결제 시 사용권 제공",
              discountPrice: 10000,
              unit: "원",
              note: "100만원/150만원/200만원 결제 시",
            },
            { name: "엠페이스 1회 + 핏팅 6만 J", originalPrice: 70000, discountPrice: 55000, unit: "원" },
          ],
        },
        {
          title: "리프테라 빠르게 부담없이 HIFU",
          items: [
            { name: "리프테라 펜타입 1000샷 / 3000샷", discountPrice: 30000, unit: "원" },
            { name: "리프테라 바타입 100샷", discountPrice: 50000, unit: "원" },
          ],
        },
        {
          title: "고주파 리프팅",
          items: [{ name: "올리지오 200샷 / 300샷", discountPrice: 30000, unit: "원" }],
        },
        {
          title: "콜라겐 채움",
          items: [
            { name: "울트라콜 부위당(마리오넷, 눈 밑, 옆 볼)", originalPrice: 30000, discountPrice: 25000, unit: "원" },
          ],
        },
        {
          title: "여름 준비",
          items: [
            { name: "압출 & 염증 + 골드PTT + 제네시스 1회", discountPrice: 90000, unit: "원" },
            { name: "피코프락셀 + 리쥬란 + 크라이오", originalPrice: 65000, discountPrice: 49000, unit: "원" },
            { name: "벨로아 얼굴 윤곽주사 6cc", discountPrice: 90000, unit: "원" },
            {
              name: "페이스핏팅 6만줄 (이중턱) + 윤곽주사 3cc 1회",
              originalPrice: 29000,
              discountPrice: 25000,
              unit: "원",
            },
            { name: "바디 핏팅 8만 J 1회", originalPrice: 69000, discountPrice: 48000, unit: "원" },
            { name: "위고비", originalPrice: 55000, discountPrice: 43000, unit: "원", note: "부가세 포함" },
          ],
        },
        {
          title: "보톡스 / 부스터",
          items: [
            { name: "주름 보톡스 1부위 코어톡스 / 제오민", originalPrice: 30000, discountPrice: 80000, unit: "원" },
            { name: "리쥬톡스 (리쥬란 HB 1cc, 스킨보톡스)", discountPrice: 27000, unit: "원" },
          ],
        },
        {
          title: "나를 위한 맞춤 관리",
          items: [
            {
              name: "관리 선택 1회 / 5회+1회 [아쿠아필 / 비타민 관리 / 크라이오 / 이온자임]",
              discountPrice: 50000,
              unit: "원",
            },
            {
              name: "항노화 / 영양 주사 1회 50% 할인 [백옥슈팅 주사 / 신데렐라 주사]",
              discountPrice: 25000,
              unit: "원",
            },
            { name: "비타민 D 주사", discountPrice: 30000, unit: "원" },
            { name: "탈모 / 비만 4주 처방전", discountPrice: 15000, unit: "원" },
            { name: "토닝 + 크라이오 / 비타민 5회", discountPrice: 5000, unit: "원" },
          ],
        },
        {
          title: "제모",
          items: [
            { name: "여자 겨드랑이 + 인중 1회", originalPrice: 28000, discountPrice: 20000, unit: "원" },
            { name: "남자 턱 전체", originalPrice: 90000, discountPrice: 80000, unit: "원" },
          ],
        },
      ],
    },
    "acne-scaling-discount": {
      title: "여드름 스케일링 할인 이벤트",
      subtitle: "신규 고객 5% 특별 할인",
      description:
        "여드름으로 고민이신 분들을 위한 특별한 혜택! 전문적인 여드름 스케일링 치료를 30% 할인된 가격으로 만나보세요.",
      period: "2025.07.09 - 2025.07.31",
      image: "/event-acne.png",
      benefits: [
        "딥클렌징 스케일링",
        "여드름 압출 및 소독",
        "진정 마스크팩",
        "홈케어 가이드 제공",
        "1개월 후 무료 재진",
      ],
      conditions: ["신규 고객에 한함", "1인 1회 한정", "당일 예약 불가", "타 이벤트와 중복 적용 불가"],
      target: "여드름, 블랙헤드, 화이트헤드로 고민인 분",
    },
    "anti-aging-package": {
      title: "안티에이징 패키지",
      subtitle: "보톡스 + 필러 특가 프로모션",
      description:
        "젊고 탄력있는 피부를 위한 프리미엄 안티에이징 패키지! 보톡스와 필러를 함께 받으시면 특별한 가격으로 제공합니다.",
      period: "2025.07.15 - 2025.08.15",
      image: "/event-antiaging.png",
      benefits: [
        "보톡스 50유닛",
        "히알루론산 필러 1cc",
        "전문의 1:1 상담",
        "시술 후 관리법 안내",
        "3개월 후 무료 체크업",
      ],
      conditions: ["패키지 동시 시술 시에만 적용", "분할 시술 불가", "예약 필수", "당일 취소 시 수수료 발생"],
      target: "주름, 탄력 저하로 고민인 30대 이상",
    },
    "pigment-treatment-promo": {
      title: "색소 치료 프로모션",
      subtitle: "IPL + 토닝 결합 치료 특가",
      description:
        "기미, 주근깨, 잡티 등 색소 고민을 한 번에! IPL과 토닝 치료를 결합한 효과적인 색소 치료 프로그램입니다.",
      period: "2025.10.01 - 2025.11.31",
      image: "/event-pigment.png",
      benefits: ["IPL 광치료 3회", "토닝 레이저 3회", "비타민C 이온토포레시스", "미백 마스크팩", "홈케어 제품 증정"],
      conditions: ["3회 패키지 기준", "2주 간격으로 시술", "임신, 수유 중 시술 불가", "시술 전 상담 필수"],
      target: "기미, 주근깨, 색소침착으로 고민인 분",
    },
  }

  // 정확한 매치 시도
  const event = events[normalizedSlug]
  if (event) {
    console.log("Found event data for slug:", normalizedSlug)
    return event
  }

  // 대체 매치 시도 (하이픈 변형)
  const alternativeKeys = Object.keys(events).filter(
    (key) => key.replace(/-/g, "").toLowerCase() === normalizedSlug.replace(/-/g, "").toLowerCase(),
  )

  if (alternativeKeys.length > 0) {
    console.log("Found alternative match:", alternativeKeys[0])
    return events[alternativeKeys[0]]
  }

  console.error("No event data found for slug:", normalizedSlug)
  console.log("Available event slugs:", Object.keys(events))
  return null
}
