"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { CredentialResponse, GoogleLogin } from "@react-oauth/google"
import {
  Mail,
  Lock,
  User,
  Phone,
  Eye,
  EyeOff,
  ChevronLeft,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
} from "lucide-react"
import {
  useLogin,
  useRegister,
  useGoogleLoginAuth,
  useVerifyEmail,
  useResendVerification,
} from "@/features/auth/hooks/useAuth"
import OTPInput from "@/features/auth/components/OTPInput"
import ResendTimer from "@/features/auth/components/ResendTimer"
import GoogleAuthProvider from "@/core/providers/GoogleAuthProvider"

interface AuthPageViewProps {
  initialMode?: "login" | "register"
}

function GoogleIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  )
}

function BotanicalLeavesSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M10 4C48 28 84 62 128 104"
        stroke="#C7B293"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M36 22C24 44 26 68 42 84C52 64 50 40 36 22Z"
        fill="#C9B393"
        opacity="0.45"
      />
      <path
        d="M62 42C84 30 110 34 126 50C106 60 80 56 62 42Z"
        fill="#BFA785"
        opacity="0.4"
      />
      <path
        d="M78 58C64 78 66 102 82 116C94 96 92 74 78 58Z"
        fill="#C9B393"
        opacity="0.38"
      />
      <path
        d="M102 74C122 64 146 66 164 80C144 90 120 88 102 74Z"
        fill="#BFA785"
        opacity="0.35"
      />
      <path
        d="M120 96C136 90 156 94 170 108C152 114 134 110 120 96Z"
        fill="#C9B393"
        opacity="0.32"
      />
    </svg>
  )
}

export default function AuthPageView({ initialMode = "login" }: AuthPageViewProps) {
  const router = useRouter()
  const loginMutation = useLogin()
  const registerMutation = useRegister()
  const googleAuthMutation = useGoogleLoginAuth()
  const verifyMutation = useVerifyEmail()
  const resendMutation = useResendVerification()

  const [isSignup, setIsSignup] = useState(initialMode === "register")
  const [isOtpStep, setIsOtpStep] = useState(false)
  const [otpCode, setOtpCode] = useState("")

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)

  // Login states
  const [loginIdentifier, setLoginIdentifier] = useState("")
  const [loginPassword, setLoginPassword] = useState("")

  // Signup states
  const [signupName, setSignupName] = useState("")
  const [signupEmail, setSignupEmail] = useState("")
  const [signupPhone, setSignupPhone] = useState("")
  const [signupPassword, setSignupPassword] = useState("")
  const [signupConfirmPassword, setSignupConfirmPassword] = useState("")

  const [errorMsg, setErrorMsg] = useState("")
  const [successMsg, setSuccessMsg] = useState("")

  const hasGoogleClientId = Boolean(process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID)

  useEffect(() => {
    setIsSignup(initialMode === "register")
  }, [initialMode])

  // Load remembered email if saved previously
  useEffect(() => {
    if (typeof window === "undefined") return
    try {
      const savedEmail = localStorage.getItem("artisa_remembered_email")
      if (savedEmail) {
        setLoginIdentifier(savedEmail)
        setRememberMe(true)
      }
    } catch {
      // ignore storage errors
    }
  }, [])

  const isPending =
    loginMutation.isPending ||
    registerMutation.isPending ||
    googleAuthMutation.isPending ||
    verifyMutation.isPending

  const handleRedirect = (res: any) => {
    const user = res?.user || res?.data?.user || res?.data || res
    const role = (user?.role || "").toLowerCase()
    const isSuperUser = Boolean(user?.is_superuser)

    if (typeof window !== "undefined") {
      const searchParams = new URLSearchParams(window.location.search)
      const redirectUrl = searchParams.get("redirect")
      if (redirectUrl) {
        router.push(redirectUrl)
        return
      }
    }

    if (
      role === "admin" ||
      role === "superadmin" ||
      role === "super_admin" ||
      isSuperUser
    ) {
      router.push("/admin/dashboard")
    } else {
      router.push("/")
    }
  }

  const handleGoogleSuccess = (credentialResponse: CredentialResponse) => {
    if (!credentialResponse.credential) {
      setErrorMsg("توکن گوگل دریافت نشد.")
      return
    }
    setErrorMsg("")
    setSuccessMsg("")
    googleAuthMutation.mutate(credentialResponse.credential, {
      onSuccess: (res: any) => {
        setSuccessMsg("ورود با موفقیت انجام شد. در حال انتقال...")
        setTimeout(() => {
          handleRedirect(res)
        }, 600)
      },
      onError: (err: any) => {
        setErrorMsg(err?.message || "خطا در ورود با حساب گوگل")
      },
    })
  }

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg("")
    setSuccessMsg("")

    if (!loginIdentifier.trim() || !loginPassword.trim()) {
      setErrorMsg("لطفاً ایمیل و رمز عبور خود را وارد کنید.")
      return
    }

    try {
      if (rememberMe) {
        localStorage.setItem("artisa_remembered_email", loginIdentifier.trim())
      } else {
        localStorage.removeItem("artisa_remembered_email")
      }
    } catch {
      // ignore storage errors
    }

    loginMutation.mutate(
      { email: loginIdentifier.trim(), password: loginPassword },
      {
        onSuccess: (res: any) => {
          setSuccessMsg("ورود با موفقیت انجام شد. در حال انتقال...")
          setTimeout(() => {
            handleRedirect(res)
          }, 600)
        },
        onError: (err: any) => {
          const detail = err?.data?.detail
          const isRequiresVerification = Boolean(
            detail?.requires_verification ||
              err?.data?.requires_verification ||
              (Array.isArray(err?.errors) &&
                err.errors.some((item: any) => item?.requires_verification))
          )

          if (isRequiresVerification) {
            const unverifiedEmail =
              detail?.email ||
              err?.data?.email ||
              (Array.isArray(err?.errors) &&
                err.errors.find((item: any) => item?.email)?.email) ||
              loginIdentifier.trim()
            setSignupEmail(unverifiedEmail)
            setIsOtpStep(true)
            setSuccessMsg(
              err?.message ||
                "حساب کاربری شما هنوز فعال نشده است. کد تایید جدید به ایمیل شما ارسال شد."
            )
            setErrorMsg("")
          } else {
            setErrorMsg(err?.message || "ایمیل یا رمز عبور اشتباه است.")
          }
        },
      }
    )
  }

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg("")
    setSuccessMsg("")

    if (!signupName.trim() || !signupEmail.trim() || !signupPassword.trim()) {
      setErrorMsg("لطفاً تمامی فیلدهای الزامی ثبت‌نام را تکمیل کنید.")
      return
    }

    if (signupName.trim().length < 2) {
      setErrorMsg("نام و نام خانوادگی باید حداقل ۲ کاراکتر باشد.")
      return
    }

    if (signupPassword.length < 6) {
      setErrorMsg("رمز عبور باید حداقل ۶ کاراکتر باشد.")
      return
    }

    if (signupConfirmPassword && signupPassword !== signupConfirmPassword) {
      setErrorMsg("رمز عبور و تکرار آن یکسان نیستند.")
      return
    }

    registerMutation.mutate(
      {
        name: signupName.trim(),
        email: signupEmail.trim(),
        password: signupPassword,
        phone: signupPhone.trim() || undefined,
      },
      {
        onSuccess: () => {
          setSuccessMsg("کد تایید ۴ رقمی به ایمیل شما ارسال شد.")
          setIsOtpStep(true)
        },
        onError: (err: any) => {
          setErrorMsg(
            err?.message || "خطا در ثبت‌نام. ممکن است این ایمیل قبلاً ثبت شده باشد."
          )
        },
      }
    )
  }

  const handleOtpVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg("")
    setSuccessMsg("")

    if (!otpCode || otpCode.length !== 4) {
      setErrorMsg("لطفاً کد ۴ رقمی تایید را به طور کامل وارد کنید.")
      return
    }

    const targetEmail = signupEmail || loginIdentifier

    verifyMutation.mutate(
      { email: targetEmail.trim(), code: otpCode },
      {
        onSuccess: (res: any) => {
          setSuccessMsg("ایمیل شما با موفقیت تایید شد! در حال انتقال...")
          setTimeout(() => {
            handleRedirect(res)
          }, 600)
        },
        onError: (err: any) => {
          setErrorMsg(err?.message || "کد تایید وارد شده اشتباه است.")
        },
      }
    )
  }

  const handleResendCode = () => {
    const targetEmail = signupEmail || loginIdentifier
    if (!targetEmail) return
    setErrorMsg("")
    setSuccessMsg("")

    resendMutation.mutate(
      { email: targetEmail.trim() },
      {
        onSuccess: (res) => {
          setSuccessMsg(res?.message || "کد تایید جدید به ایمیل شما ارسال شد.")
        },
        onError: (err: any) => {
          setErrorMsg(err?.message || "خطا در ارسال مجدد کد تایید.")
        },
      }
    )
  }

  const switchMode = (signup: boolean) => {
    setIsSignup(signup)
    setErrorMsg("")
    setSuccessMsg("")
  }

  return (
    <GoogleAuthProvider>
      <div
        dir="rtl"
        className="min-h-screen w-full bg-[#FAF2E8] text-[#3A2B1D] flex flex-col lg:flex-row relative overflow-x-clip selection:bg-[#A67F3F]/20"
      >
        {/* ═══════════════════════════════════════════════════════════════════════
            MOBILE HERO HEADER (< lg): Arched Statue on Left + Artisa Logo on Right
           ═══════════════════════════════════════════════════════════════════════ */}
        <div className="lg:hidden relative w-full h-[225px] sm:h-[260px] shrink-0 overflow-hidden bg-[#FAF2E8]">
          {/* Left Statue Photo inside organic arch */}
          <div className="absolute top-0 left-0 w-[62%] h-full">
            {/* Soft secondary cream wave behind the arch */}
            <div
              className="absolute inset-0 bg-[#EFE1CE] translate-x-2.5 translate-y-1.5"
              style={{ borderBottomRightRadius: "130px" }}
            />
            {/* Main clipped statue image */}
            <div
              className="relative w-full h-full overflow-hidden border-b border-r border-[#C9A66B]/60 shadow-sm"
              style={{ borderBottomRightRadius: "124px" }}
            >
              <Image
                src="/images/auth-gallery-mobile.jpg"
                alt="گالری هنر آرتیسا"
                fill
                priority
                sizes="(max-width: 1024px) 65vw, 0vw"
                className="object-cover object-top"
              />
              {/* Subtle warm vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2A1E14]/25 via-transparent to-transparent" />
            </div>
          </div>

          {/* Top-Right Back to Home + Artisa Logo on clean cream background */}
          <Link
            href="/"
            className="inline-flex items-center gap-1 absolute top-3.5 right-4 sm:right-6 z-20 text-[11px] font-semibold text-[#7A6652] hover:text-[#9E7637] transition-colors"
          >
            <ArrowRight className="size-3.5" />
            <span>صفحه اصلی</span>
          </Link>

          <div className="absolute top-12 right-4 sm:right-8 z-10 flex flex-col items-center">
            <Link href="/" aria-label="بازگشت به صفحه اصلی آرتیسا" className="group block">
              <Image
                src="/images/logo-transparent.png"
                alt="آرتیسا گالری"
                width={140}
                height={172}
                priority
                className="h-[88px] sm:h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </div>

          {/* Delicate olive leaves accent on right edge */}
          <BotanicalLeavesSvg className="pointer-events-none absolute -right-5 bottom-2 w-24 h-20 opacity-85 -scale-x-100 rotate-12" />
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════
            RIGHT PANEL (Desktop: ~48% width | Mobile: Full width below header)
           ═══════════════════════════════════════════════════════════════════════ */}
        <section className="relative flex-1 lg:w-[48%] xl:w-[47%] lg:flex-none bg-[#FAF2E8] flex flex-col justify-start items-center px-5 sm:px-8 lg:px-10 xl:px-14 pt-5 pb-8 sm:pt-7 lg:pt-[7vh] xl:pt-[9vh] lg:pb-8 min-h-[calc(100vh-225px)] lg:min-h-screen overflow-hidden">
          {/* Desktop Top-Right Logo (Artisa own logo) */}
          <div className="hidden lg:flex absolute top-5 right-6 xl:top-7 xl:right-10 z-20 items-center">
            <Link href="/" aria-label="بازگشت به صفحه اصلی آرتیسا" className="group block">
              <Image
                src="/images/logo-transparent.png"
                alt="آرتیسا گالری"
                width={160}
                height={196}
                priority
                className="h-24 xl:h-28 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </div>

          {/* Subtle Back to Home link on Desktop top-left of form panel */}
          <Link
            href="/"
            className="hidden lg:inline-flex items-center gap-1.5 absolute top-7 left-6 xl:left-8 z-20 text-xs font-medium text-[#7A6652] hover:text-[#9E7637] transition-colors"
          >
            <ArrowRight className="size-3.5" />
            <span>صفحه اصلی</span>
          </Link>

          {/* Desktop Top-Left Botanical Leaves (near the curved seam) */}
          <BotanicalLeavesSvg className="hidden lg:block pointer-events-none absolute -top-2 -left-4 w-44 h-32 opacity-75" />

          {/* Desktop & Mobile Right-Side Classical Column & Golden Arch Accent */}
          <div className="pointer-events-none hidden lg:block absolute right-0 bottom-0 w-[115px] xl:w-[138px] h-[52%] overflow-hidden select-none">
            {/* Thin golden arch frame */}
            <div className="absolute inset-y-0 right-[-28px] left-2 border-t border-l border-[#C9A66B]/65 rounded-tl-[80px]" />
            {/* Column photography blended seamlessly */}
            <div className="relative w-full h-full mt-12">
              <Image
                src="/images/auth-column-accent.jpg"
                alt=""
                fill
                sizes="140px"
                className="object-cover object-left mix-blend-multiply opacity-60"
              />
              {/* Soft fade mask on left and top edges */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#FAF2E8] via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#FAF2E8] via-transparent to-transparent h-16" />
            </div>
            {/* Bottom-right warm diagonal accent corner */}
            <div
              className="absolute bottom-0 right-0 w-24 h-20 bg-[#E8D5BC]/55 border-t border-[#C9A66B]/50"
              style={{ clipPath: "polygon(100% 0, 0 100%, 100% 100%)" }}
            />
          </div>

          {/* Mobile subtle bottom-right column peek */}
          <div className="pointer-events-none lg:hidden absolute right-0 bottom-0 w-16 h-28 overflow-hidden opacity-45 select-none">
            <Image
              src="/images/auth-column-accent.jpg"
              alt=""
              fill
              sizes="64px"
              className="object-cover object-left mix-blend-multiply"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#FAF2E8] via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#FAF2E8] via-transparent to-transparent" />
          </div>

          {/* ─────────────────── AUTH FORM CONTAINER ─────────────────── */}
          <div className="w-full max-w-[390px] relative z-10">
            {/* Heading & Subtitle */}
            <div className="text-center mb-6">
              <h1 className="text-[28px] sm:text-[32px] xl:text-[35px] font-black text-[#3B2A1A] tracking-tight leading-tight">
                {isOtpStep
                  ? "تایید آدرس ایمیل"
                  : isSignup
                  ? "خوش آمدید!"
                  : "خوش آمدید!"}
              </h1>
              <p className="text-xs sm:text-[13.5px] text-[#6E5C4B] mt-2 font-medium">
                {isOtpStep
                  ? "کد تایید ۴ رقمی ارسال شده به ایمیل خود را وارد کنید"
                  : isSignup
                  ? "برای عضویت در گالری آرتیسا، حساب کاربری بسازید"
                  : "برای ادامه، وارد حساب کاربری خود شوید"}
              </p>

              {isOtpStep && (signupEmail || loginIdentifier) && (
                <span
                  dir="ltr"
                  className="inline-block mt-3 px-3.5 py-1 rounded-full bg-[#EFE3D3] border border-[#D8C4AA] text-[#8A6429] text-xs font-bold"
                >
                  {signupEmail || loginIdentifier}
                </span>
              )}
            </div>

            {/* Pill Tab Switcher (ورود | ثبت‌نام) with Smooth Sliding Indicator */}
            {!isOtpStep && (
              <div className="relative grid grid-cols-2 rounded-full bg-[#F1E6D7] p-1 mb-6 border border-[#E5D6C2]/70">
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1 bottom-1 right-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-l from-[#B48C4C] via-[#A67F3F] to-[#987032] shadow-md shadow-[#987032]/20 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isSignup ? "-translate-x-full" : "translate-x-0"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => switchMode(false)}
                  className={`relative z-10 py-2.5 text-[13px] font-bold rounded-full transition-colors duration-300 cursor-pointer ${
                    !isSignup
                      ? "text-white"
                      : "text-[#4A3828] hover:text-[#2A1D12]"
                  }`}
                >
                  ورود
                </button>
                <button
                  type="button"
                  onClick={() => switchMode(true)}
                  className={`relative z-10 py-2.5 text-[13px] font-bold rounded-full transition-colors duration-300 cursor-pointer ${
                    isSignup
                      ? "text-white"
                      : "text-[#4A3828] hover:text-[#2A1D12]"
                  }`}
                >
                  ثبت‌نام
                </button>
              </div>
            )}

            {/* Feedback Alerts */}
            {errorMsg && (
              <div className="mb-4 rounded-2xl bg-[#DC2626]/10 border border-[#DC2626]/25 px-4 py-3 text-xs font-bold text-[#B91C1C] flex items-center gap-2">
                <AlertCircle className="size-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="mb-4 rounded-2xl bg-emerald-600/10 border border-emerald-600/25 px-4 py-3 text-xs font-bold text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* ─────────────────── OTP VERIFICATION STEP ─────────────────── */}
            {isOtpStep ? (
              <form onSubmit={handleOtpVerifySubmit} className="flex flex-col gap-5">
                <div className="flex flex-col items-center gap-3 py-1">
                  <label className="text-xs font-bold text-[#6E5C4B]">
                    کد ۴ رقمی تایید
                  </label>
                  <OTPInput
                    value={otpCode}
                    onChange={(val) => setOtpCode(val)}
                    disabled={isPending}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isPending || otpCode.length !== 4}
                  className="w-full h-[50px] rounded-full bg-gradient-to-l from-[#B48C4C] via-[#A67F3F] to-[#987032] hover:from-[#A88040] hover:to-[#896327] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-sm shadow-md shadow-[#987032]/20 transition-all cursor-pointer relative flex items-center justify-center gap-2"
                >
                  {verifyMutation.isPending ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : null}
                  <span>
                    {verifyMutation.isPending
                      ? "در حال اعتبارسنجی..."
                      : "تایید ایمیل و ورود"}
                  </span>
                  <ChevronLeft className="size-4 absolute left-5" />
                </button>

                <div className="text-center border-t border-[#E3D3BE] pt-4">
                  <ResendTimer onResend={handleResendCode} disabled={isPending} />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsOtpStep(false)
                    setErrorMsg("")
                    setSuccessMsg("")
                  }}
                  className="text-xs text-[#6E5C4B] hover:text-[#3B2A1A] font-semibold text-center cursor-pointer transition-colors"
                >
                  ویرایش اطلاعات / بازگشت
                </button>
              </form>
            ) : (
              <>
                {/* ─────────────────── LOGIN FORM ─────────────────── */}
                {!isSignup && (
                  <form key="login-form" onSubmit={handleLoginSubmit} className="flex flex-col gap-3.5 animate-auth-enter">
                    {/* Email / Phone Pill Input */}
                    <div className="relative flex items-center">
                      <span className="pointer-events-none absolute right-4 text-[#4B3A2A]">
                        <Mail className="size-[18px] stroke-[1.7]" />
                      </span>
                      <input
                        type="text"
                        value={loginIdentifier}
                        onChange={(e) => setLoginIdentifier(e.target.value)}
                        placeholder="ایمیل یا شماره موبایل"
                        required
                        dir="ltr"
                        className="w-full h-[50px] rounded-full border border-[#D8C5AC] bg-[#FCF7F1]/80 hover:border-[#C2A886] focus:border-[#A67F3F] focus:bg-[#FFFDF9] focus:outline-none focus:ring-2 focus:ring-[#A67F3F]/20 pr-12 pl-5 text-sm text-[#3A2B1D] placeholder:text-[#9A8774] placeholder:text-right text-right transition-all"
                      />
                    </div>

                    {/* Password Pill Input */}
                    <div className="relative flex items-center">
                      <span className="pointer-events-none absolute right-4 text-[#4B3A2A]">
                        <Lock className="size-[18px] stroke-[1.7]" />
                      </span>
                      <input
                        type={showPassword ? "text" : "password"}
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="رمز عبور"
                        required
                        dir="ltr"
                        className="w-full h-[50px] rounded-full border border-[#D8C5AC] bg-[#FCF7F1]/80 hover:border-[#C2A886] focus:border-[#A67F3F] focus:bg-[#FFFDF9] focus:outline-none focus:ring-2 focus:ring-[#A67F3F]/20 pr-12 pl-12 text-sm text-[#3A2B1D] placeholder:text-[#9A8774] placeholder:text-right text-right transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"}
                        className="absolute left-4 text-[#5A4838] hover:text-[#3A2B1D] transition-colors cursor-pointer"
                      >
                        {showPassword ? (
                          <Eye className="size-[18px] stroke-[1.7]" />
                        ) : (
                          <EyeOff className="size-[18px] stroke-[1.7]" />
                        )}
                      </button>
                    </div>

                    {/* Remember me & Forgot Password Row */}
                    <div className="flex items-center justify-between px-1.5 pt-0.5 pb-1 text-xs">
                      <label className="inline-flex items-center gap-2 text-[#5E4D3E] cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="size-4 rounded-[4px] border border-[#CDB89E] bg-[#FFFDF9] accent-[#A67F3F] cursor-pointer"
                        />
                        <span>مرا به خاطر بسپار</span>
                      </label>

                      <Link
                        href="/forgot-password"
                        className="text-[#5E4D3E] hover:text-[#9E7637] font-medium transition-colors"
                      >
                        رمز عبور را فراموش کرده‌اید؟
                      </Link>
                    </div>

                    {/* Primary Gold Submit Pill Button */}
                    <button
                      type="submit"
                      disabled={isPending}
                      className="w-full h-[50px] rounded-full bg-gradient-to-l from-[#B48C4C] via-[#A67F3F] to-[#987032] hover:from-[#A88040] hover:to-[#896327] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-sm shadow-md shadow-[#987032]/20 transition-all cursor-pointer relative flex items-center justify-center gap-2 mt-1"
                    >
                      {loginMutation.isPending ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : null}
                      <span>
                        {loginMutation.isPending
                          ? "در حال ورود..."
                          : "ورود به حساب کاربری"}
                      </span>
                      <ChevronLeft className="size-4 absolute left-5" />
                    </button>
                  </form>
                )}

                {/* ─────────────────── SIGNUP FORM ─────────────────── */}
                {isSignup && (
                  <form key="signup-form" onSubmit={handleSignupSubmit} className="flex flex-col gap-2.5 animate-auth-enter">
                    {/* Full Name */}
                    <div className="relative flex items-center">
                      <span className="pointer-events-none absolute right-4 text-[#4B3A2A]">
                        <User className="size-[18px] stroke-[1.7]" />
                      </span>
                      <input
                        type="text"
                        value={signupName}
                        onChange={(e) => setSignupName(e.target.value)}
                        placeholder="نام و نام خانوادگی"
                        required
                        dir="rtl"
                        className="w-full h-[46px] rounded-full border border-[#D8C5AC] bg-[#FCF7F1]/80 hover:border-[#C2A886] focus:border-[#A67F3F] focus:bg-[#FFFDF9] focus:outline-none focus:ring-2 focus:ring-[#A67F3F]/20 pr-12 pl-5 text-sm text-[#3A2B1D] placeholder:text-[#9A8774] transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div className="relative flex items-center">
                      <span className="pointer-events-none absolute right-4 text-[#4B3A2A]">
                        <Mail className="size-[18px] stroke-[1.7]" />
                      </span>
                      <input
                        type="email"
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        placeholder="آدرس ایمیل"
                        required
                        dir="ltr"
                        className="w-full h-[46px] rounded-full border border-[#D8C5AC] bg-[#FCF7F1]/80 hover:border-[#C2A886] focus:border-[#A67F3F] focus:bg-[#FFFDF9] focus:outline-none focus:ring-2 focus:ring-[#A67F3F]/20 pr-12 pl-5 text-sm text-[#3A2B1D] placeholder:text-[#9A8774] placeholder:text-right text-right transition-all"
                      />
                    </div>

                    {/* Phone (Optional) */}
                    <div className="relative flex items-center">
                      <span className="pointer-events-none absolute right-4 text-[#4B3A2A]">
                        <Phone className="size-[18px] stroke-[1.7]" />
                      </span>
                      <input
                        type="tel"
                        value={signupPhone}
                        onChange={(e) => setSignupPhone(e.target.value)}
                        placeholder="شماره موبایل (اختیاری)"
                        dir="ltr"
                        className="w-full h-[46px] rounded-full border border-[#D8C5AC] bg-[#FCF7F1]/80 hover:border-[#C2A886] focus:border-[#A67F3F] focus:bg-[#FFFDF9] focus:outline-none focus:ring-2 focus:ring-[#A67F3F]/20 pr-12 pl-5 text-sm text-[#3A2B1D] placeholder:text-[#9A8774] placeholder:text-right text-right transition-all"
                      />
                    </div>

                    {/* Password */}
                    <div className="relative flex items-center">
                      <span className="pointer-events-none absolute right-4 text-[#4B3A2A]">
                        <Lock className="size-[18px] stroke-[1.7]" />
                      </span>
                      <input
                        type={showPassword ? "text" : "password"}
                        value={signupPassword}
                        onChange={(e) => setSignupPassword(e.target.value)}
                        placeholder="رمز عبور (حداقل ۶ کاراکتر)"
                        required
                        dir="ltr"
                        className="w-full h-[46px] rounded-full border border-[#D8C5AC] bg-[#FCF7F1]/80 hover:border-[#C2A886] focus:border-[#A67F3F] focus:bg-[#FFFDF9] focus:outline-none focus:ring-2 focus:ring-[#A67F3F]/20 pr-12 pl-12 text-sm text-[#3A2B1D] placeholder:text-[#9A8774] placeholder:text-right text-right transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"}
                        className="absolute left-4 text-[#5A4838] hover:text-[#3A2B1D] transition-colors cursor-pointer"
                      >
                        {showPassword ? (
                          <Eye className="size-[18px] stroke-[1.7]" />
                        ) : (
                          <EyeOff className="size-[18px] stroke-[1.7]" />
                        )}
                      </button>
                    </div>

                    {/* Confirm Password */}
                    <div className="relative flex items-center">
                      <span className="pointer-events-none absolute right-4 text-[#4B3A2A]">
                        <Lock className="size-[18px] stroke-[1.7]" />
                      </span>
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={signupConfirmPassword}
                        onChange={(e) => setSignupConfirmPassword(e.target.value)}
                        placeholder="تکرار رمز عبور"
                        required
                        dir="ltr"
                        className="w-full h-[46px] rounded-full border border-[#D8C5AC] bg-[#FCF7F1]/80 hover:border-[#C2A886] focus:border-[#A67F3F] focus:bg-[#FFFDF9] focus:outline-none focus:ring-2 focus:ring-[#A67F3F]/20 pr-12 pl-12 text-sm text-[#3A2B1D] placeholder:text-[#9A8774] placeholder:text-right text-right transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        aria-label={
                          showConfirmPassword ? "مخفی کردن تکرار رمز عبور" : "نمایش تکرار رمز عبور"
                        }
                        className="absolute left-4 text-[#5A4838] hover:text-[#3A2B1D] transition-colors cursor-pointer"
                      >
                        {showConfirmPassword ? (
                          <Eye className="size-[18px] stroke-[1.7]" />
                        ) : (
                          <EyeOff className="size-[18px] stroke-[1.7]" />
                        )}
                      </button>
                    </div>

                    {/* Primary Gold Submit Pill Button */}
                    <button
                      type="submit"
                      disabled={isPending}
                      className="w-full h-[48px] rounded-full bg-gradient-to-l from-[#B48C4C] via-[#A67F3F] to-[#987032] hover:from-[#A88040] hover:to-[#896327] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-sm shadow-md shadow-[#987032]/20 transition-all cursor-pointer relative flex items-center justify-center gap-2 mt-1"
                    >
                      {registerMutation.isPending ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : null}
                      <span>
                        {registerMutation.isPending
                          ? "در حال ارسال کد تایید..."
                          : "ثبت‌نام و دریافت کد تایید"}
                      </span>
                      <ChevronLeft className="size-4 absolute left-5" />
                    </button>
                  </form>
                )}

                {/* ─────────────────── DIVIDER ─────────────────── */}
                <div className="relative flex items-center justify-center my-4">
                  <div className="flex-1 h-px bg-[#E3D4C0]" />
                  <span className="px-3 text-xs text-[#6E5C4B] font-medium shrink-0">
                    یا با حساب گوگل ادامه دهید
                  </span>
                  <div className="flex-1 h-px bg-[#E3D4C0]" />
                </div>

                {/* ─────────────────── GOOGLE PILL BUTTON ─────────────────── */}
                <div className="relative w-full">
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => {
                      if (!hasGoogleClientId) {
                        setErrorMsg("ورود با گوگل در حال حاضر پیکربندی نشده است.")
                      }
                    }}
                    className="w-full h-[50px] rounded-full border border-[#D8C5AC] bg-[#FCF7F1]/80 hover:bg-[#F3E8D8] active:scale-[0.99] disabled:opacity-60 text-[#3A2B1D] font-bold text-sm flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                  >
                    {googleAuthMutation.isPending ? (
                      <Loader2 className="size-4 animate-spin text-[#A67F3F]" />
                    ) : (
                      <GoogleIcon className="size-5" />
                    )}
                    <span>
                      {googleAuthMutation.isPending
                        ? "در حال اعتبارسنجی با گوگل..."
                        : "ادامه با گوگل"}
                    </span>
                  </button>

                  {/* Interactive transparent Google OAuth button overlay so real credential login works */}
                  {hasGoogleClientId && !isPending && (
                    <div
                      className="absolute inset-0 opacity-[0.001] overflow-hidden rounded-full flex items-center justify-center cursor-pointer"
                      aria-hidden="true"
                    >
                      <GoogleLogin
                        onSuccess={handleGoogleSuccess}
                        onError={() => setErrorMsg("ارتباط با حساب گوگل ناموفق بود.")}
                        text="continue_with"
                        theme="outline"
                        shape="pill"
                        size="large"
                        width="390"
                      />
                    </div>
                  )}
                </div>

                {/* ─────────────────── BOTTOM SWITCH LINK ─────────────────── */}
                <div className="text-center mt-6 text-xs text-[#6E5C4B] font-medium">
                  {!isSignup ? (
                    <>
                      <span>حساب کاربری ندارید؟ </span>
                      <button
                        type="button"
                        onClick={() => switchMode(true)}
                        className="text-[#A57F3F] hover:text-[#896327] font-bold hover:underline cursor-pointer transition-colors"
                      >
                        ثبت‌نام کنید
                      </button>
                    </>
                  ) : (
                    <>
                      <span>حساب کاربری دارید؟ </span>
                      <button
                        type="button"
                        onClick={() => switchMode(false)}
                        className="text-[#A57F3F] hover:text-[#896327] font-bold hover:underline cursor-pointer transition-colors"
                      >
                        وارد شوید
                      </button>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════════
            LEFT PANEL (Desktop only: ~52%–53% width): Classical Gallery & Statue
           ═══════════════════════════════════════════════════════════════════════ */}
        <section className="hidden lg:block lg:sticky lg:top-0 lg:w-[52%] xl:w-[53%] lg:h-screen lg:shrink-0 overflow-hidden bg-[#FAF2E8] select-none">
          {/* Background Statue & Classical Gallery Image */}
          <div className="absolute inset-0">
            <Image
              src="/images/auth-gallery-desktop.jpg"
              alt="به دنیای هنر خوش آمدید - گالری آرتیسا"
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 0vw"
              className="object-cover object-left"
            />
            {/* Subtle atmospheric vignette for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#24180E]/35 via-transparent to-[#24180E]/15" />
          </div>

          {/* Seamless Curved Cream Transition into the Right Form Panel */}
          <svg
            viewBox="0 0 220 900"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 right-[-2px] h-full w-[170px] xl:w-[215px] z-10"
            aria-hidden="true"
          >
            {/* Outer soft warm cream translucent wave */}
            <path
              d="M65,0 C195,180 205,670 35,900 L220,900 L220,0 Z"
              fill="#EFE1CE"
              fillOpacity="0.6"
            />
            {/* Main crisp cream fill seamlessly matching right panel (#FAF2E8) */}
            <path
              d="M115,0 C225,195 225,685 88,900 L220,900 L220,0 Z"
              fill="#FAF2E8"
            />
            {/* Delicate antique gold double curved lines */}
            <path
              d="M114,0 C224,195 224,685 87,900"
              fill="none"
              stroke="#C9A568"
              strokeWidth="1.4"
              strokeOpacity="0.7"
            />
            <path
              d="M52,0 C186,185 198,665 18,900"
              fill="none"
              stroke="#DFC18A"
              strokeWidth="1.2"
              strokeOpacity="0.55"
            />
          </svg>

          {/* Hero Welcome Typography positioned over the warm gallery backdrop */}
          <div className="absolute inset-y-0 left-[35%] right-[16%] z-20 flex flex-col items-center justify-center pointer-events-none">
            <div className="text-center max-w-[340px]">
              <p className="text-[24px] xl:text-[30px] font-bold text-[#FBF5EC] tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] leading-snug">
                به دنیای هنر
              </p>
              <h2
                className="text-[40px] xl:text-[52px] font-black leading-[1.2] mt-1 drop-shadow-[0_3px_14px_rgba(0,0,0,0.4)]"
                style={{
                  background: "linear-gradient(180deg, #F5DDB0 0%, #D4A960 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                خوش آمدید
              </h2>
              <p className="text-[13px] xl:text-[15px] text-[#F2E9DD]/95 mt-3 font-medium drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
                هنر، الهام‌بخش زندگی است...
              </p>

              {/* Decorative Gold Line + Diamond Divider */}
              <div className="flex items-center justify-center gap-3 mt-5 opacity-90">
                <span className="h-[1px] w-14 xl:w-16 bg-gradient-to-l from-[#E2C285] to-transparent" />
                <span className="size-2 rotate-45 bg-[#E2C285] shadow-[0_0_8px_rgba(226,194,133,0.7)]" />
                <span className="h-[1px] w-14 xl:w-16 bg-gradient-to-r from-[#E2C285] to-transparent" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </GoogleAuthProvider>
  )
}
