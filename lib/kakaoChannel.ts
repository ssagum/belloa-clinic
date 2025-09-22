// 카카오 채널 관련 상수 - 올바른 채널 정보로 업데이트
export const KAKAO_CHANNEL_ID = "_GMran"
export const KAKAO_CHANNEL_URL = "http://pf.kakao.com/_GMran"
export const KAKAO_CHAT_URL = "http://pf.kakao.com/_GMran/chat"

let kakaoAppKey: string | null = null

// 서버에서 카카오 설정을 안전하게 가져오는 함수
const getKakaoConfig = async (): Promise<string> => {
  if (kakaoAppKey) {
    return kakaoAppKey
  }

  try {
    const response = await fetch("/api/kakao/config")
    if (!response.ok) {
      throw new Error("Failed to get Kakao config")
    }

    const config = await response.json()
    kakaoAppKey = config.javascriptKey
    return kakaoAppKey
  } catch (error) {
    console.error("Failed to get Kakao config:", error)
    throw new Error("Kakao configuration not available")
  }
}

// 카카오 채널 SDK 초기화
export const initKakaoChannel = async (): Promise<void> => {
  return new Promise(async (resolve, reject) => {
    if (typeof window === "undefined") {
      reject(new Error("Window is not defined"))
      return
    }

    try {
      // 서버에서 안전하게 API 키 가져오기
      const appKey = await getKakaoConfig()

      const loadKakaoSDK = () => {
        if (window.Kakao) {
          try {
            if (!window.Kakao.isInitialized()) {
              window.Kakao.init(appKey)
            }

            console.log("Kakao Channel SDK initialized")
            resolve()
          } catch (error) {
            console.error("Kakao Channel initialization error:", error)
            reject(error)
          }
        } else {
          setTimeout(loadKakaoSDK, 100)
        }
      }

      if (window.Kakao) {
        loadKakaoSDK()
      } else {
        const script = document.createElement("script")
        script.src = "https://developers.kakao.com/sdk/js/kakao.js"
        script.async = true
        script.onload = loadKakaoSDK
        script.onerror = () => reject(new Error("Failed to load Kakao SDK"))
        document.head.appendChild(script)
      }
    } catch (error) {
      console.error("Failed to get Kakao configuration:", error)
      reject(error)
    }
  })
}

// SDK를 사용한 카카오 채널 채팅 열기
export const openKakaoChannelChat = async (): Promise<void> => {
  try {
    await initKakaoChannel()

    if (window.Kakao && window.Kakao.Channel) {
      window.Kakao.Channel.chat({
        channelPublicId: KAKAO_CHANNEL_ID,
      })
    } else {
      throw new Error("Kakao Channel API not available")
    }
  } catch (error) {
    console.error("Failed to open Kakao channel chat:", error)
    // Fallback to URL method
    openKakaoChannelChatFallback()
  }
}

// URL 방식 카카오 채널 채팅 열기 (fallback) - 더 안정적인 방법으로 수정
export const openKakaoChannelChatFallback = (): void => {
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)

  if (isMobile) {
    // 모바일에서는 카카오톡 앱으로 연결 시도
    const kakaoAppUrl = `kakaotalk://plusfriend/chat/${KAKAO_CHANNEL_ID}`

    // 앱 실행 시도
    const startTime = Date.now()
    window.location.href = kakaoAppUrl

    // 2초 후 앱이 실행되지 않으면 웹으로 이동
    setTimeout(() => {
      if (Date.now() - startTime < 2500) {
        window.open(KAKAO_CHAT_URL, "_blank")
      }
    }, 2000)
  } else {
    // 데스크톱에서는 새 창으로 열기
    window.open(KAKAO_CHAT_URL, "_blank", "width=400,height=600")
  }
}

// SDK를 사용한 카카오 채널 추가
export const addKakaoChannel = async (): Promise<void> => {
  try {
    await initKakaoChannel()

    if (window.Kakao && window.Kakao.Channel) {
      window.Kakao.Channel.addChannel({
        channelPublicId: KAKAO_CHANNEL_ID,
      })
    } else {
      throw new Error("Kakao Channel API not available")
    }
  } catch (error) {
    console.error("Failed to add Kakao channel:", error)
    // Fallback to URL method
    addKakaoChannelFallback()
  }
}

// URL 방식 카카오 채널 추가 (fallback) - 더 안정적인 방법으로 수정
export const addKakaoChannelFallback = (): void => {
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)

  if (isMobile) {
    // 모바일에서는 카카오톡 앱으로 연결 시도
    const kakaoAppUrl = `kakaotalk://plusfriend/home/${KAKAO_CHANNEL_ID}`

    // 앱 실행 시도
    const startTime = Date.now()
    window.location.href = kakaoAppUrl

    // 2초 후 앱이 실행되지 않으면 웹으로 이동
    setTimeout(() => {
      if (Date.now() - startTime < 2500) {
        window.open(KAKAO_CHANNEL_URL, "_blank")
      }
    }, 2000)
  } else {
    // 데스크톱에서는 새 창으로 열기
    window.open(KAKAO_CHANNEL_URL, "_blank", "width=400,height=600")
  }
}

// 더 안정적인 카카오톡 상담 연결 함수들
export const openKakaoChannel = (): void => {
  // 직접 URL로 연결하는 가장 안정적인 방법
  window.open(KAKAO_CHANNEL_URL, "_blank")
}

export const openKakaoChat = (): void => {
  // 직접 채팅 URL로 연결하는 가장 안정적인 방법
  window.open(KAKAO_CHAT_URL, "_blank")
}

export const openKakaoAppChat = (): void => {
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)

  if (isMobile) {
    // 모바일에서는 앱 연결 시도 후 웹 fallback
    const kakaoAppUrl = `kakaotalk://plusfriend/chat/${KAKAO_CHANNEL_ID}`

    try {
      window.location.href = kakaoAppUrl

      // 3초 후 앱이 열리지 않으면 웹으로 이동
      setTimeout(() => {
        window.open(KAKAO_CHAT_URL, "_blank")
      }, 3000)
    } catch (error) {
      // 앱 연결 실패 시 바로 웹으로 이동
      window.open(KAKAO_CHAT_URL, "_blank")
    }
  } else {
    // 데스크톱에서는 바로 웹으로 연결
    window.open(KAKAO_CHAT_URL, "_blank")
  }
}
