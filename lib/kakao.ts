declare global {
  interface Window {
    Kakao: any
  }
}

export interface KakaoUserInfo {
  id: number
  properties: {
    nickname: string
    profile_image?: string
  }
  kakao_account: {
    profile: {
      nickname: string
      profile_image_url?: string
    }
    email?: string
    age_range?: string
    gender?: "female" | "male"
    birthday?: string
  }
}

let isKakaoInitialized = false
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

export const initKakao = async (): Promise<void> => {
  return new Promise(async (resolve, reject) => {
    if (isKakaoInitialized && window.Kakao?.isInitialized()) {
      resolve()
      return
    }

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
            console.log("Kakao App Key loaded securely")
            console.log("Current domain:", window.location.origin)
            console.log("Current pathname:", window.location.pathname)

            if (!window.Kakao.isInitialized()) {
              window.Kakao.init(appKey)
              console.log("Kakao SDK initialized successfully")
            }

            if (window.Kakao.isInitialized()) {
              isKakaoInitialized = true
              console.log("Kakao SDK is ready")
              resolve()
            } else {
              reject(new Error("Kakao SDK initialization failed"))
            }
          } catch (error) {
            console.error("Kakao initialization error:", error)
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
        script.onload = () => {
          console.log("Kakao SDK script loaded")
          loadKakaoSDK()
        }
        script.onerror = (error) => {
          console.error("Failed to load Kakao SDK script:", error)
          reject(new Error("Failed to load Kakao SDK"))
        }
        document.head.appendChild(script)
      }
    } catch (error) {
      console.error("Failed to get Kakao configuration:", error)
      reject(error)
    }
  })
}

export const loginWithKakao = (): Promise<KakaoUserInfo> => {
  return new Promise((resolve, reject) => {
    if (!window.Kakao?.isInitialized()) {
      console.error("Kakao SDK is not initialized")
      reject(new Error("Kakao SDK is not initialized"))
      return
    }

    console.log("Starting Kakao login...")
    console.log("Current URL:", window.location.href)
    console.log("Current origin:", window.location.origin)

    window.Kakao.Auth.login({
      success: (authObj: any) => {
        console.log("Kakao auth success:", authObj)

        window.Kakao.API.request({
          url: "/v2/user/me",
          success: (userInfo: KakaoUserInfo) => {
            console.log("Kakao user info received:", userInfo)
            resolve(userInfo)
          },
          fail: (error: any) => {
            console.error("Failed to get user info:", error)
            reject(new Error(`사용자 정보 조회 실패: ${error.msg || error.code}`))
          },
        })
      },
      fail: (error: any) => {
        console.error("Kakao login failed:", error)
        console.error("Error code:", error.code)
        console.error("Error message:", error.msg)
        console.error("Current URL when error occurred:", window.location.href)

        if (error.code === "KOE101") {
          reject(new Error("도메인 설정 오류: 카카오 개발자 콘솔에서 현재 도메인이 등록되어 있는지 확인해주세요."))
        } else if (error.code === "KOE006") {
          reject(new Error("사용자가 로그인을 취소했습니다."))
        } else {
          reject(new Error(`로그인 실패 (${error.code}): ${error.msg || "알 수 없는 오류"}`))
        }
      },
    })
  })
}

export const logoutKakao = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (!window.Kakao?.isInitialized()) {
      resolve()
      return
    }

    window.Kakao.Auth.logout((response: any) => {
      console.log("Kakao logout response:", response)
      resolve()
    })
  })
}

export const getKakaoLoginStatus = (): Promise<any> => {
  return new Promise((resolve, reject) => {
    if (!window.Kakao?.isInitialized()) {
      reject(new Error("Kakao SDK is not initialized"))
      return
    }

    window.Kakao.Auth.getStatusInfo((statusInfo: any) => {
      console.log("Kakao status info:", statusInfo)
      resolve(statusInfo)
    })
  })
}
