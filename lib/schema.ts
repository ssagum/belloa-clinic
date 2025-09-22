export const baseUrl = "https://www.beloaclinic.com"

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  "@id": `${baseUrl}/#organization`,
  name: "벨로아 의원",
  url: baseUrl,
  logo: `${baseUrl}/belloa-logo-transparent.png`,
  sameAs: [
    "http://pf.kakao.com/_GMran", // 올바른 카카오톡 채널 URL로 수정
    // 추가 소셜 미디어 링크
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "양재대로89가길 29 3층 301호",
    addressLocality: "강동구",
    addressRegion: "서울특별시",
    postalCode: "05398",
    addressCountry: "KR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "37.5234567",
    longitude: "127.1234567",
  },
  telephone: "0507-1328-7579",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Thursday"],
      opens: "09:00",
      closes: "20:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Friday"],
      opens: "10:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:30",
      closes: "14:30",
    },
  ],
  medicalSpecialty: ["Dermatology"],
}

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${baseUrl}/#website`,
  url: baseUrl,
  name: "벨로아 의원",
  description: "벨로아의 부드러움으로, 당신의 피부를 완성합니다",
  publisher: {
    "@id": `${baseUrl}/#organization`,
  },
}

export const breadcrumbSchema = (items: { name: string; item: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: `${baseUrl}${item.item}`,
  })),
})
