"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import { initKakaoChannel, openKakaoChannelChat, openKakaoChannelChatFallback } from "@/lib/kakaoChannel"

export default function FloatingKakaoButton() {
  const [isKakaoLoaded, setIsKakaoLoaded] = useState(false)

  useEffect(() => {
    // 카카오 SDK 로드
    const script = document.createElement("script")
    script.src = "https://t1.kakaocdn.net/kakao_js_sdk/2.7.2/kakao.min.js"
    script.integrity = "sha384-TiCUE00h649CAMonG018J2ujOgDKW/kVWlChEuu4jK2vxfAAD0eZxzCKakxg55G4"
    script.crossOrigin = "anonymous"
    script.async = true

    script.onload = () => {
      initKakaoChannel()
      setIsKakaoLoaded(true)
    }

    script.onerror = () => {
      console.error("Failed to load Kakao SDK")
      setIsKakaoLoaded(false)
    }

    document.head.appendChild(script)

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script)
      }
    }
  }, [])

  const handleKakaoChat = () => {
    if (isKakaoLoaded) {
      try {
        openKakaoChannelChat()
      } catch (error) {
        console.error("Failed to open chat via SDK, using fallback", error)
        openKakaoChannelChatFallback()
      }
    } else {
      openKakaoChannelChatFallback()
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        size="lg"
        onClick={handleKakaoChat}
        className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-full w-16 h-16 shadow-lg p-0 border-2 border-yellow-300"
        title="카카오톡 상담"
      >
        <MessageCircle className="w-8 h-8" />
      </Button>
    </div>
  )
}
