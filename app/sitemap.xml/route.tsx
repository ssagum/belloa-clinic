import { getNewsData } from "../news/[slug]/getNewsData"
import { getAllEquipmentSlugs } from "../equipment/[slug]/getEquipmentData"

export async function GET() {
  const baseUrl = "https://www.beloaclinic.com"

  // 뉴스 슬러그 목록
  const newsSlugs = ["consumer-coupon-2025", "emface-sofwave-introduction", "belloa-clinic-grand-opening"]

  // 각 슬러그에 대한 뉴스 데이터 가져오기
  const newsItems = newsSlugs
    .map((slug) => {
      const newsData = getNewsData(slug)
      return newsData ? { ...newsData, slug } : null
    })
    .filter(Boolean)

  // 장비 슬러그 목록
  const equipmentSlugs = getAllEquipmentSlugs()

  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date().toISOString(),
      changeFreq: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/news`,
      lastModified: new Date().toISOString(),
      changeFreq: "weekly",
      priority: 0.6,
    },
  ]

  const newsPages = newsItems.map((news) => ({
    url: `${baseUrl}/news/${news.slug}`,
    lastModified: new Date(news.date.replace(/\./g, "-")).toISOString(),
    changeFreq: "monthly",
    priority: 0.5,
  }))

  const equipmentPages = equipmentSlugs.map((slug) => ({
    url: `${baseUrl}/equipment/${slug}`,
    lastModified: new Date().toISOString(),
    changeFreq: "weekly",
    priority: 0.7,
  }))

  const allPages = [...staticPages, ...newsPages, ...equipmentPages]

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${allPages
    .map(
      (page) => `
  <url>
    <loc>${page.url}</loc>
    <lastmod>${page.lastModified}</lastmod>
    <changefreq>${page.changeFreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
    )
    .join("")}
</urlset>`

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  })
}
