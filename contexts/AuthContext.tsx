"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"
import { initKakao, loginWithKakao, logoutKakao, getKakaoLoginStatus, type KakaoUserInfo } from "@/lib/kakao"

interface UserProfile {
  id: number
  name: string
  email?: string
  profileImage?: string
  ageRange?: string
  gender?: "female" | "male"
  birthday?: string
}

interface AuthContextType {
  user: UserProfile | null
  isLoading: boolean
  login: () => Promise<void>
  logout: () => Promise<void>
  isLoggedIn: boolean
  error: string | null
  isInitialized: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    let isMounted = true
    let timeoutId: NodeJS.Timeout

    const initializeKakao = async () => {
      try {
        console.log("Initializing Kakao SDK...")
        setError(null)

        timeoutId = setTimeout(() => {
          if (isMounted) {
            console.log("Kakao SDK initialization timeout, proceeding anyway")
            setIsInitialized(true)
          }
        }, 10000)

        await initKakao()

        if (!isMounted) return

        console.log("Kakao SDK initialized in AuthContext")

        const savedUser = localStorage.getItem("kakao_user")
        if (savedUser) {
          try {
            const parsedUser = JSON.parse(savedUser)
            console.log("Found saved user:", parsedUser)

            try {
              const status = await getKakaoLoginStatus()
              console.log("Kakao login status:", status)

              if (status.status === "connected" && isMounted) {
                console.log("User is still connected, restoring session")
                setUser(parsedUser)
              } else if (isMounted) {
                console.log("User is not connected, clearing saved data")
                localStorage.removeItem("kakao_user")
              }
            } catch (statusError) {
              console.warn("Failed to check Kakao status, clearing saved data:", statusError)
              if (isMounted) {
                localStorage.removeItem("kakao_user")
              }
            }
          } catch (parseError) {
            console.error("Failed to parse saved user data:", parseError)
            localStorage.removeItem("kakao_user")
          }
        }
      } catch (error) {
        console.error("Failed to initialize Kakao:", error)
        if (isMounted) {
          setError("카카오 SDK 초기화에 실패했습니다. 페이지를 새로고침해주세요.")
        }
      } finally {
        if (timeoutId) {
          clearTimeout(timeoutId)
        }
        if (isMounted) {
          setIsInitialized(true)
        }
      }
    }

    const checkKakaoSDK = () => {
      if (typeof window !== "undefined") {
        initializeKakao()
      } else {
        setTimeout(checkKakaoSDK, 100)
      }
    }

    checkKakaoSDK()

    return () => {
      isMounted = false
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
    }
  }, [])

  const login = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)

      console.log("Starting login process...")
      const kakaoUser: KakaoUserInfo = await loginWithKakao()

      const userProfile: UserProfile = {
        id: kakaoUser.id,
        name: kakaoUser.properties.nickname || kakaoUser.kakao_account.profile.nickname,
        email: kakaoUser.kakao_account.email,
        profileImage: kakaoUser.properties.profile_image || kakaoUser.kakao_account.profile.profile_image_url,
        ageRange: kakaoUser.kakao_account.age_range,
        gender: kakaoUser.kakao_account.gender,
        birthday: kakaoUser.kakao_account.birthday,
      }

      setUser(userProfile)
      localStorage.setItem("kakao_user", JSON.stringify(userProfile))

      console.log("Login successful:", userProfile)
    } catch (error) {
      console.error("Login failed:", error)
      const errorMessage = error instanceof Error ? error.message : "로그인에 실패했습니다. 다시 시도해주세요."
      setError(errorMessage)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)

      console.log("Starting logout process...")
      await logoutKakao()
      setUser(null)
      localStorage.removeItem("kakao_user")

      console.log("Logout successful")
    } catch (error) {
      console.error("Logout failed:", error)
      setUser(null)
      localStorage.removeItem("kakao_user")
    } finally {
      setIsLoading(false)
    }
  }, [])

  const value: AuthContextType = {
    user,
    isLoading,
    login,
    logout,
    isLoggedIn: !!user,
    error,
    isInitialized,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
