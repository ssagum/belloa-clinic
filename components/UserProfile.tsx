"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { User, LogOut, Loader2 } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import Image from "next/image"

export default function UserProfile() {
  const { user, logout, isLoggedIn } = useAuth()
  const [isLogoutLoading, setIsLogoutLoading] = useState(false)

  if (!isLoggedIn || !user) {
    return null
  }

  const getAgeFromRange = (ageRange?: string) => {
    if (!ageRange) return "정보 없음"

    switch (ageRange) {
      case "10~19":
        return "10대"
      case "20~29":
        return "20대"
      case "30~39":
        return "30대"
      case "40~49":
        return "40대"
      case "50~59":
        return "50대"
      case "60~69":
        return "60대"
      default:
        return ageRange
    }
  }

  const getGenderText = (gender?: "female" | "male") => {
    if (!gender) return "정보 없음"
    return gender === "female" ? "여성" : "남성"
  }

  const handleLogout = async () => {
    if (confirm("로그아웃 하시겠습니까?")) {
      try {
        setIsLogoutLoading(true)
        await logout()
      } catch (error) {
        console.error("Logout error:", error)
      } finally {
        setIsLogoutLoading(false)
      }
    }
  }

  return (
    <Card className="border border-rose-100 bg-rose-50">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {user.profileImage ? (
              <Image
                src={user.profileImage || "/placeholder.svg"}
                alt="프로필"
                width={40}
                height={40}
                className="rounded-full"
                onError={(e) => {
                  // 이미지 로드 실패 시 기본 아이콘으로 대체
                  const target = e.target as HTMLImageElement
                  target.style.display = "none"
                }}
              />
            ) : (
              <div className="w-10 h-10 bg-rose-200 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-rose-600" />
              </div>
            )}
            <div>
              <p className="font-semibold text-gray-900">{user.name}님</p>
              <div className="text-sm text-gray-600">
                <span>{getGenderText(user.gender)}</span>
                {user.ageRange && <span> • {getAgeFromRange(user.ageRange)}</span>}
              </div>
              {user.email && <div className="text-xs text-gray-500">{user.email}</div>}
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            disabled={isLogoutLoading}
            className="border-rose-200 text-rose-600 hover:bg-rose-100 bg-transparent"
          >
            {isLogoutLoading ? <Loader2 className="w-4 h-4 mr-1 animate-spin" /> : <LogOut className="w-4 h-4 mr-1" />}
            로그아웃
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
