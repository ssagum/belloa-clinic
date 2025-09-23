import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { AuthProvider } from "@/contexts/AuthContext"

export const metadata: Metadata = {
  title: {
    default: "벨로아 의원 - 강동구 피부과",
    template: "%s | 벨로아 의원",
  },
  description:
    "강동구 최고의 피부과 벨로아입니다. 여드름, 안티에이징, 색소치료, 레이저시술 등 전문적인 피부 관리 서비스를 제공합니다.",
  keywords: "벨로아의원, 강동구피부과, 엠페이스, 여드름치료, 안티에이징, 색소치료, 레이저시술, 소프웨이브, 필러",
  authors: [{ name: "벨로아 의원" }],
  creator: "벨로아 의원",
  publisher: "벨로아 의원",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://www.beloaclinic.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "벨로아 의원 - 강동구 피부과",
    description:
      "강동구 최고의 피부과 벨로아입니다. 여드름, 안티에이징, 색소치료, 레이저시술 등 전문적인 피부 관리 서비스를 제공합니다.",
    url: "https://www.beloaclinic.com",
    siteName: "벨로아 의원",
    images: [
      {
        url: "/belloa-logo-transparent.png",
        width: 280,
        height: 100,
        alt: "벨로아 의원 로고",
      },
    ],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "벨로아 의원 - 강동구 피부과",
    description:
      "강동구 최고의 피부과 벨로아입니다. 여드름, 안티에이징, 색소치료, 레이저시술 등 피부 전문적인 관리 서비스를 제공합니다.",
    images: ["/belloa-logo-transparent.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "J6sjuWl8ELZaxvejyxb6pQhB68t9MFV_MSpQXHHJozQ",
    other: {
      "naver-site-verification": "1192beba1fb467d6faa6398d3be01bbb1f391476",
    },
  },
  icons: {
    icon: [
      {
        url: "/belloa-logo-transparent.png",
        sizes: "any",
        type: "image/png",
      },
    ],
    shortcut: "/belloa-logo-transparent.png",
    apple: "/belloa-logo-transparent.png",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <meta name="theme-color" content="#ffffff" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="font-toss antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
