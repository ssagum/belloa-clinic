"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import Image from "next/image"

interface KakaoLoginButtonProps {
  onLoginSuccess?: () => void
  className?: string
}

export default function KakaoLoginButton({ onLoginSuccess, className = "" }: KakaoLoginButtonProps) {
  const { login, isLoading, error, isInitialized } = useAuth()
  const [isLoginLoading, setIsLoginLoading] = useState(false)

  const handleLogin = async () => {
    try {
      setIsLoginLoading(true)
      console.log("Login button clicked")
      await login()
      console.log("Login completed successfully")
      onLoginSuccess?.()
    } catch (error) {
      console.error("Login button error:", error)
    } finally {
      setIsLoginLoading(false)
    }
  }

  const isButtonLoading = isLoading || isLoginLoading
  const isButtonDisabled = !isInitialized || isButtonLoading

  return (
    <div className="space-y-2">
      <Button
        onClick={handleLogin}
        disabled={isButtonDisabled}
        className={`w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-3 px-4 rounded-lg transition-colors ${className}`}
      >
        {isButtonLoading ? (
          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
        ) : (
          <Image src="/kakaotalk-logo.png" alt="카카오톡" width={20} height={20} className="mr-2" />
        )}
        {!isInitialized ? "초기화 중..." : isButtonLoading ? "로그인 중..." : "카카오톡으로 로그인"}
      </Button>

      {error && (
        <div className="text-sm text-red-600 text-center p-2 bg-red-50 rounded">
          {error}
          <div className="mt-1 text-xs text-gray-600">
            문제가 지속되면 브라우저 캐시를 삭제하거나 시크릿 모드에서 시도해보세요.
          </div>
        </div>
      )}
    </div>
  )
}
