"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, UserPlus } from "lucide-react"
import { openKakaoChannel, openKakaoChat, openKakaoAppChat } from "@/lib/kakaoChannel"

interface SimpleKakaoButtonsProps {
  showAddChannel?: boolean
  showChat?: boolean
  size?: "sm" | "default" | "lg"
  variant?: "default" | "outline" | "ghost"
  useAppLink?: boolean // 모바일에서 앱 연결 시도 여부
}

export default function SimpleKakaoButtons({
  showAddChannel = true,
  showChat = true,
  size = "default",
  variant = "default",
  useAppLink = true,
}: SimpleKakaoButtonsProps) {
  const handleAddChannel = () => {
    openKakaoChannel()
  }

  const handleOpenChat = () => {
    if (useAppLink) {
      openKakaoAppChat()
    } else {
      openKakaoChat()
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
