"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle, UserPlus } from "lucide-react"
import {
  initKakaoChannel,
  addKakaoChannel,
  openKakaoChannelChat,
  addKakaoChannelFallback,
  openKakaoChannelChatFallback,
} from "@/lib/kakaoChannel"

interface KakaoChannelButtonsProps {
  showAddChannel?: boolean
  showChat?: boolean
  size?: "sm" | "default" | "lg"
  variant?: "default" | "outline" | "ghost"
}

export default function KakaoChannelButtons({
  showAddChannel = true,
  showChat = true,
  size = "default",
  variant = "default",
}: KakaoChannelButtonsProps) {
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

  const handleAddChannel = () => {
    if (isKakaoLoaded) {
      try {
        addKakaoChannel()
      } catch (error) {
        console.error("Failed to add channel via SDK, using fallback", error)
        addKakaoChannelFallback()
      }
    } else {
      addKakaoChannelFallback()
    }
  }

  const handleOpenChat = () => {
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
    <div className="flex gap-2">
      {showAddChannel && (
        <Button
          onClick={handleAddChannel}
          size={size}
          variant={variant}
          className={variant === "default" ? "bg-yellow-400 hover:bg-yellow-500 text-gray-900" : ""}
        >
          <UserPlus className="w-4 h-4 mr-2" />
          채널 추가
        </Button>
      )}

      {showChat && (
        <Button
          onClick={handleOpenChat}
          size={size}
          variant={variant}
          className={variant === "default" ? "bg-yellow-400 hover:bg-yellow-500 text-gray-900" : ""}
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          카카오톡 상담
        </Button>
      )}
    </div>
  )
}
