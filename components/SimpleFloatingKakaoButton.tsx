"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import { openKakaoAppChat } from "@/lib/kakaoChannel"

export default function SimpleFloatingKakaoButton() {
  const handleKakaoChat = () => {
    openKakaoAppChat()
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
