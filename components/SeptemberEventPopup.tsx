"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { X } from "lucide-react"
import Image from "next/image"

interface SeptemberEventPopupProps {
  isOpen: boolean
  onClose: () => void
}

export default function SeptemberEventPopup({ isOpen, onClose }: SeptemberEventPopupProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true)
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  const handleClose = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsVisible(false)
    setTimeout(() => {
      onClose()
    }, 300)
  }

  const handleDontShowToday = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    tomorrow.setHours(0, 0, 0, 0)
    localStorage.setItem("belloa-september-popup-hide-until", tomorrow.getTime().toString())
    handleClose({} as React.MouseEvent)
  }

  const handleImageClick = () => {
    // 이미지 클릭 시 카카오톡 상담으로 이동
    window.open("http://pf.kakao.com/_GMran/chat", "_blank")
    handleClose({} as React.MouseEvent)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        onClick={handleClose}
      />

      {/* Popup Content */}
      <div
        className={`relative transition-all duration-300 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 bg-white hover:bg-gray-50 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105"
          aria-label="팝업 닫기"
          type="button"
        >
          <X className="w-6 h-6 text-gray-700" />
        </button>

        {/* Event Image */}
        <div
          className="relative cursor-pointer hover:opacity-95 transition-opacity duration-200"
          onClick={handleImageClick}
        >
          <Image
            src="/september-event-poster.jpeg"
            alt="벨로아 의원 9월 이벤트"
            width={800}
            height={1200}
            className="max-h-[85vh] w-auto rounded-lg shadow-2xl"
            style={{ objectFit: "contain" }}
            priority
          />
        </div>

        {/* Don't show today button */}
        <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
          <button
            onClick={handleDontShowToday}
            className="px-4 py-2 bg-black/70 text-white text-sm rounded-full hover:bg-black/80 transition-colors duration-200 backdrop-blur-sm"
          >
            오늘 하루 보지 않기
          </button>
        </div>
      </div>
    </div>
  )
}
