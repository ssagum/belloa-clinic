import { getNewsData } from "../news/[slug]/getNewsData"

export async function GET() {
  const baseUrl = "https://www.beloaclinic.com"

  // 뉴스 슬러그 목록 (최신순)
  const newsSlugs = ["consumer-coupon-2025", "emface-sofwave-introduction", "belloa-clinic-grand-opening"]

  // 각 슬러그에 대한 뉴스 데이터 가져오기
  const newsItems = newsSlugs
    .map((slug) => {
      const newsData = getNewsData(slug)
      return newsData ? { ...newsData, slug } : null
    })
    .filter(Boolean)

  // 날짜순으로 정렬 (최신순)
  const sortedNewsItems = newsItems.sort((a, b) => {
    const dateA = new Date(a.date.replace(/\./g, "-"))
    const dateB = new Date(b.date.replace(/\./g, "-"))
    return dateB.getTime() - dateA.getTime()
  })

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>벨로아 의원 소식</title>
    <description>벨로아 의원의 최신 뉴스와 피부 건강 정보</description>
    <link>${baseUrl}</link>
    <language>ko-KR</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml"/>
    <image>
      <url>${baseUrl}/belloa-logo-transparent.png</url>
      <title>벨로아 의원</title>
      <link>${baseUrl}</link>
      <width>280</width>
      <height>100</height>
    </image>
    ${sortedNewsItems
      .map(
        (news) => `
    <item>
      <title><![CDATA[${news.title}]]></title>
      <description><![CDATA[${news.excerpt}]]></description>
      <link>${baseUrl}/news/${news.slug}</link>
      <guid isPermaLink="true">${baseUrl}/news/${news.slug}</guid>
      <pubDate>${new Date(news.date.replace(/\./g, "-")).toUTCString()}</pubDate>
      <author>noreply@beloaclinic.com (${news.author})</author>
      <category>${news.category}</category>
      <enclosure url="${baseUrl}${news.image}" type="image/png" length="0"/>
    </item>`,
      )
      .join("")}
  </channel>
</rss>`

  return new Response(rssXml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  })
}
