export interface NewsData {
  title: string
  excerpt: string
  content: string
  date: string
  author: string
  category: string
  image: string
  tags: string[]
}

export function getNewsData(slug: string): NewsData | null {
  const newsDatabase: Record<string, NewsData> = {
    "consumer-coupon-2025": {
      title: "2025 민생회복 소비쿠폰, 벨로아의원에서 똑똑하게 사용하세요",
      excerpt:
        "정부의 2025 민생회복 소비쿠폰으로 피부 고민도 해결하고 경제적인 혜택도 누려보세요. 벨로아의원은 공식 사용처로 등록되어 있어, 다양한 피부 시술을 할인된 비용으로 이용하실 수 있습니다.",
      content: `
     
      <h2>✔ 소비쿠폰 사용 가능한 주요 시술</h2>
      <ul>
        <li><strong>여드름 치료</strong> – 피부 트러블을 근본적으로 관리</li>
        <li><strong>엠페이스(EMFACE)</strong> – 얼굴에 직접 닿지 않고 리프팅과 탄력 개선</li>
        <li><strong>소프웨이브(Sofwave)</strong> – 진피층까지 도달하는 고강도 초음파 리프팅</li>
        <li><strong>콜라겐 및 탄력 재생 프로그램</strong> – 윤곽 관리 및 노화 방지</li>
      </ul>
      
      <p>벨로아의원은 <span class="highlight">강동구 최초로 엠페이스와 소프웨이브를 도입</span>하였으며, 고가 장비를 합리적인 가격에 체험할 수 있도록 소비쿠폰과 연계된 맞춤 패키지를 제공합니다.</p>
      
      <h2>💡 소비쿠폰, 벨로아에서 더 알차게 쓰는 법</h2>
      <ul>
        <li>상담 시 쿠폰 적용 가능한 시술과 금액을 상세히 안내드립니다.</li>
        <li>여러 시술을 조합한 <strong>패키지 구성</strong>으로 더 큰 혜택 제공</li>
        <li>일부 시술은 <strong>추가 할인 또는 사은 혜택</strong> 제공</li>
      </ul>
      
      <h2>💳 사용 안내</h2>
      <ul>
        <li><strong>결제 수단:</strong> 서울페이 플러스, 제로페이, 신용카드 (자동 적용)</li>
        <li><strong>사용 기한:</strong> 2025년 11월 30일까지</li>
        <li><strong>적용 기준:</strong> 2025년 6월 18일 기준 주소지 기준</li>
      </ul>
      
      <p>민생회복 소비쿠폰을 어떻게 활용해야 가장 효과적일지 고민되신다면, 지금 벨로아의원에 문의주세요. <span class="highlight">전문 상담과 피부 진단 후 최적의 시술을 제안드립니다.</span></p>
    `,
      date: "2025.07.25",
      author: "벨로아의원",
      category: "이벤트",
      image: "/news-consumer-coupon.png",
      tags: ["소비쿠폰", "할인", "정부지원", "피부시술", "엠페이스", "소프웨이브"],
    },
    "emface-sofwave-introduction": {
      title: "강동구 최초 엠페이스·소프웨이브 도입, 프리미엄 리프팅의 새로운 기준",
      excerpt:
        "벨로아의원이 강동구 최초로 EMFACE와 Sofwave를 도입하여 기존 리프팅의 한계를 넘는 프리미엄 솔루션을 제공합니다. 무통증, 무회복기로 자연스러운 리프팅 효과를 경험해보세요.",
      content: `
      
      <h2>지금까지의 리프팅, 만족하셨나요?</h2>
      <p>울쎄라, 슈링크… 수많은 리프팅 시술을 받아보았지만 효과의 지속력, 얼굴선의 변화, 주름의 근본 개선까지 모두 만족하셨던 분은 많지 않습니다.</p>
      
      <p><strong>벨로아의원</strong>은 강동구 최초로 <strong>EMFACE(엠페이스)</strong>와 <strong>Sofwave(소프웨이브)</strong>를 동시 도입하여 "<strong>결과가 구조에서 비롯되는 리프팅</strong>"을 시작합니다.</p>
      
      <h2>☑️ 왜 EMFACE인가?</h2>
      <p><strong>"표정근이 올라가야, 얼굴선이 달라집니다."</strong></p>
      <ul>
        <li>세계 최초 고주파(RF) + 고강도 전기자극(HIFESTM) 결합</li>
        <li>표정근과 진피층을 동시에 리프팅</li>
        <li>무통증, 무회복기, 무절개</li>
        <li>1~2주 간격, 4회 시술로 구조적 변화 유도</li>
      </ul>
      
      <h2>☑️ 왜 Sofwave인가?</h2>
      <p><strong>"주름 깊이 1.5mm, 그곳만 정확히 자극합니다."</strong></p>
      <ul>
        <li>12MHz 병렬 초음파 기술(SUPERB™)</li>
        <li>진피층만 정밀 타겟 → 잔주름 + 밀도 개선</li>
        <li>FDA·CE 승인, 안전성 입증</li>
        <li>회복기 없이 단 30분, 즉시 일상 복귀 가능</li>
      </ul>
      
      <h2>🎯 연령별 시술 포인트</h2>
      <ul>
        <li><strong>30대:</strong> 미세 잔주름 & 초기 탄력 저하 → Sofwave 추천</li>
        <li><strong>40대:</strong> 볼처짐, 눈가 주름 본격화 → EMFACE + Sofwave 병행</li>
        <li><strong>50대 이상:</strong> 얼굴 구조 리프팅 중심 → EMFACE 집중 플랜</li>
      </ul>
      
      <h2>벨로아의 리프팅은 다릅니다</h2>
      <ul>
        <li>✅ 강동구 최초 EMFACE · Sofwave 정식 도입</li>
        <li>✅ 단순한 '효과'가 아닌, '지속 가능한 구조 변화' 중심 설계</li>
        <li>✅ 정밀 진단 → 맞춤형 플랜 → 복합 시술 전략</li>
        <li>✅ 회복기 없는 프리미엄 리프팅만 집중</li>
      </ul>
      
      <p><strong>강동구 최초 EMFACE · Sofwave 도입</strong><br>지금까지의 리프팅과는 완전히 다른 결과, 벨로아의원에서 경험해보세요.</p>
    `,
      date: "2025.07.15",
      author: "벨로아의원",
      category: "시술정보",
      image: "/news-emface-sofwave-equipment.png",
      tags: ["엠페이스", "소프웨이브", "리프팅", "강동구최초", "무통증", "무회복기"],
    },
    "belloa-clinic-grand-opening": {
      title: "벨로아의원 개원 소식",
      excerpt:
        "강동구에 새롭게 문을 연 벨로아의원을 소개합니다. 1인 진료 시스템으로 더욱 세심하고 정밀한 피부 치료를 제공합니다.",
      content: `
      <h1>벨로아의원 개원을 축하해주세요</h1>
      
      <p>안녕하세요, <strong>벨로아의원</strong>입니다.</p>
      
      <p>강동구 둔촌동에 새롭게 문을 연 벨로아의원을 소개합니다. 저희는 <strong>'벨로아의 부드러움으로, 당신의 피부를 완성합니다'</strong>라는 슬로건 아래, 편안하고 부담 없는 진료 환경에서 결과로 증명하는 치료를 제공하고자 합니다.</p>
      
      <h2>🏥 벨로아의원만의 특별함</h2>
      
      <h3>1인 진료 시스템</h3>
      <p>유지현 원장의 1인 진료 시스템으로 처음부터 끝까지 일관된 치료를 받으실 수 있습니다. 매번 다른 의사를 만나는 불편함 없이, 개인별 피부 상태를 정확히 파악한 맞춤 치료를 제공합니다.</p>
      
      <h3>최신 장비와 시설</h3>
      <p>최신 피부 치료 장비를 도입하여 안전하고 효과적인 시술을 제공합니다. 쾌적하고 편안한 환경에서 치료받으실 수 있도록 세심하게 준비했습니다.</p>
      
      <h3>전문적인 상담</h3>
      <p>충분한 상담 시간을 통해 개인의 피부 고민을 자세히 듣고, 가장 적합한 치료 방법을 제안드립니다. 과도한 시술 권유 없이 정직한 진료를 약속드립니다.</p>
      
      <h2>🎯 주요 진료 분야</h2>
      <ul>
        <li><strong>여드름 및 흉터 치료</strong> - 근본적인 여드름 치료와 흉터 개선</li>
        <li><strong>안티에이징</strong> - 주름, 탄력 개선을 위한 다양한 시술</li>
        <li><strong>색소 치료</strong> - 기미, 잡티, 색소침착 개선</li>
        <li><strong>모공 관리</strong> - 모공 축소와 피부 질감 개선</li>
        <li><strong>리프팅 시술</strong> - 얼굴선 개선과 탄력 증진</li>
        <li><strong>피부질환 치료</strong> - 각종 피부 트러블 전문 치료</li>
      </ul>
      
      <h2>📍 오시는 길</h2>
      <p><strong>주소:</strong> 서울특별시 강동구 양재대로89가길 29, 3층 301호<br>
      <strong>전화:</strong> 0507-1328-7579<br>
      <strong>교통:</strong> 둔촌동역 3번 출구 도보 5분</p>
      
      <p>벨로아의원과 함께 건강하고 아름다운 피부를 만들어가세요. 많은 관심과 사랑 부탁드립니다.</p>
    `,
      date: "2025.07.09",
      author: "벨로아의원",
      category: "공지사항",
      image: "/news-grand-opening-belloa.png",
      tags: ["개원", "벨로아의원", "강동구", "둔촌동", "피부과", "1인진료"],
    },
  }

  return newsDatabase[slug] || null
}
