"use client"

import React, { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowUp,
  ChevronLeft,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react"
import NewsletterForm from "@/features/newsletter/components/NewsletterForm"

function InstagramIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function TelegramIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="m20.665 3.717-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l-.313 4.693c.46 0 .663-.211.921-.46l2.211-2.15 4.6 3.398c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z" />
    </svg>
  )
}

function BaleIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="-100 -100 1200 1200" className={className} fill="currentColor">
      <g transform="translate(-12, -12.14)">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M1010.36,547.36c-.73,17.77-2.6,36-6.85,53.41-1.54,16.48-6.36,32.54-10.76,48.52-5.14,19.5-12.48,38.33-19.9,57.17-6.77,15.66-14.35,30.91-22.26,46.08C942.92,766,934.93,779.2,926.29,792q-14.32,21-30.5,40.45c-11.18,13.13-22.68,26.09-35.15,37.92a503.68,503.68,0,0,1-51.3,43.55,453.44,453.44,0,0,1-48.44,31.56C742.06,956.74,722.16,966,702,974.6a548,548,0,0,1-65.89,21.86c-19.49,4.32-39,9.21-58.88,10.76-37,5.71-74.86,5.79-112.13,2.2-33.6-2.61-66.87-9.78-99.25-19.32l-.08-.58C210.19,944.18,82.32,816.07,34.94,661.2c-10.36-33.35-17.62-67.93-20.31-102.83-3.83-33.85-2-68-2.2-102q-.37-40.74-.08-81.64-.26-41.83,0-83.83c-.17-24-.08-47.95-.08-71.93s-.17-48.19.16-72.25c-.33-23.82-.08-47.63-.16-71.44-1.64-17.94,4.24-36.7,17.86-48.85C44.48,13.44,65.68,8.55,84,14.91c11.09,3.75,20.71,10.6,30.58,16.72,36,23.4,70.54,48.85,104.71,74.78a86.74,86.74,0,0,0,10.68-6.77A426.86,426.86,0,0,1,272.58,73.3a483.59,483.59,0,0,1,45.75-22.1c16.39-6.85,33.19-12.8,50.15-18.1,18.1-5,36.29-10.11,55-12.72a392.65,392.65,0,0,1,61.82-7.26,451.46,451.46,0,0,1,76.41,1.71A413.36,413.36,0,0,1,619,24c128.53,27,244.08,108.3,314.46,219a493,493,0,0,1,66.47,159.76c4.73,20.95,8.48,42.32,9.7,63.77A411.89,411.89,0,0,1,1010.36,547.36ZM705.69,273.2a107.59,107.59,0,0,1,62.37,1.3c25.62,9.82,46.29,29.94,57.5,54.9,8.34,22.86,9.31,48.42.91,71.44-6.06,16.2-16.76,30.09-29.4,41.74q-16.7,16.49-33.21,33.14c-11.79,11.79-23.64,23.5-35.33,35.35-11.3,11.28-22.62,22.49-33.85,33.81-12.32,12.34-24.68,24.61-36.95,37-14,14-28.06,27.94-42,42-13.24,13.29-26.55,26.49-39.8,39.78s-26.77,26.71-40.1,40.11c-12.27,11.85-23.51,24.94-37.35,35.06a106.69,106.69,0,0,1-57.95,16C417,753.28,393.79,744,376.87,727.33q-78.53-78.44-157-156.94c-12.82-12.66-21.38-29.07-26-46.38-4.75-23.86-1.94-49.51,10.31-70.75,9.37-16.54,23.79-29.65,40.19-39a107.52,107.52,0,0,1,57.86-9.73c21.38,3.21,42,13,56.91,28.76Q401.7,476,444.37,518.5c8.63-8.18,16.9-16.73,25.19-25.27q18-17.31,35.24-35.35c11.36-10.68,22.33-21.82,33.07-33.12,7.74-6.88,14.75-14.51,22.07-21.8,12-11.68,23.75-23.59,35.49-35.51,11.21-10.83,22.11-21.95,33.07-33,11.79-11.5,23.28-23.28,35-34.87a105.75,105.75,0,0,1,42.21-26.37Z"
        />
      </g>
    </svg>
  )
}

function PaletteBadgeIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10c1.38 0 2.5-1.12 2.5-2.5 0-.61-.23-1.2-.64-1.67a.528.528 0 0 1-.13-.33c0-.28.22-.5.5-.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9zM6.5 13a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
    </svg>
  )
}

const quickLinks = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/products", label: "آثار هنری" },
  { href: "/blog", label: "مجله هنر" },
  { href: "/faq", label: "سوالات متداول" },
  { href: "/about-us", label: "درباره ما" },
  { href: "/contact-us", label: "تماس با ما" },
]

export default function Footer() {
  const [enamadLiveLoaded, setEnamadLiveLoaded] = useState(false)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative w-full mt-20 overflow-hidden pb-20 md:pb-0 text-[#2D241C] dark:text-foreground">
      {/* Main Painterly Footer Body with Top Organic Wave Mask */}
      <div className="relative w-full bg-gradient-to-l from-[#F2E6D6] via-[#F5E8D8] to-[#F1E4D3] dark:from-[#1F1C19] dark:via-[#231F1B] dark:to-[#1E1B18]">
        {/* Top Organic Wave Mask (clips painting & background cleanly along the curve) */}
        <div className="relative z-20 w-full pointer-events-none select-none">
          {/* Top page-bg strip holding the centered hairline + palette circle */}
          <div className="w-full bg-[#F7F5F2] dark:bg-background pt-6 pb-1">
            <div className="relative z-30 max-w-2xl mx-auto px-6 flex items-center justify-center">
              <div className="flex-1 h-px bg-gradient-to-l from-[#D4C3AE] to-transparent dark:from-border" />
              <div className="mx-3 flex size-12 items-center justify-center rounded-full bg-[#FAF6F0] dark:bg-card border border-white/90 dark:border-border shadow-[0_6px_20px_rgba(92,70,42,0.12)] text-[#B48E45]">
                <PaletteBadgeIcon className="size-6" />
              </div>
              <div className="flex-1 h-px bg-gradient-to-r from-[#D4C3AE] to-transparent dark:from-border" />
            </div>
          </div>

          {/* Inverted top wave mask: fills ABOVE the curve with page background */}
          <div className="relative -mt-6 w-full overflow-hidden leading-none">
            <svg
              viewBox="0 0 1440 86"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              className="w-full h-12 sm:h-16 md:h-20 block"
            >
              <path
                d="M0 0H1440V12C1255 18 1050 56 760 72C460 88 190 78 0 32V0Z"
                className="fill-[#F7F5F2] dark:fill-background"
              />
              <path
                d="M0 32C190 78 460 88 760 72C1050 56 1255 18 1440 12"
                stroke="rgba(255,255,255,0.75)"
                strokeWidth="2"
                className="dark:stroke-white/10"
              />
            </svg>
          </div>
        </div>

        {/* Decorative Framed Painting on Left (Desktop) — sits cleanly beneath top & bottom waves */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none select-none absolute left-0 bottom-0 top-12 w-[30%] xl:w-[31%] max-w-[490px] z-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/footer-painting.png"
            alt=""
            className="w-full h-full object-cover object-left-bottom dark:opacity-75"
          />
        </div>

        {/* Decorative Blurred Foliage on Bottom-Right (Desktop) */}
        <div
          aria-hidden="true"
          className="hidden xl:block pointer-events-none select-none absolute right-0 bottom-0 w-24 h-40 z-0 opacity-90 dark:opacity-45"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/footer-leaf-right.png"
            alt=""
            className="w-full h-full object-contain object-right-bottom"
          />
        </div>

        {/* Content Columns (RTL: Brand Right -> Quick Links Mid -> Newsletter Card Left-Center) */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16 lg:pt-8 lg:pb-20 lg:pl-[28%] xl:pl-[30%]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-7 items-center">
            {/* Column 1: Brand Identity & Socials */}
            <div className="flex flex-col items-center md:items-start text-center md:text-right lg:col-span-4 gap-4">
              <Link href="/" className="inline-flex items-center gap-3 group">
                <div className="relative flex items-center justify-center shrink-0 rounded-xl overflow-hidden dark:bg-white/95 dark:p-1">
                  <Image
                    src="/images/logo-transparent.png"
                    alt="لوگوی آرتیسا"
                    width={80}
                    height={98}
                    className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="text-3xl font-black tracking-tight text-[#2B221A] dark:text-foreground">
                  آرتیسا
                </span>
              </Link>

              <p className="text-xs sm:text-[13px] text-[#5F5246] dark:text-muted-foreground leading-7 max-w-xs">
                تجربه‌ای متفاوت از هنر، فراتر از یک گالری ساده؛ پل ارتباطی میان
                هنرمندان ایرانی و هنردوستان سراسر کشور.
              </p>

              {/* Social Icons */}
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href="https://t.me/galleryartisa"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="تلگرام آرتیسا"
                  className="flex size-10 items-center justify-center rounded-full bg-[#E5D7C2]/90 dark:bg-muted text-[#2D241C] dark:text-foreground hover:bg-[#B48E45] hover:text-white transition-all duration-200 shadow-xs"
                >
                  <TelegramIcon className="size-4" />
                </a>
                <a
                  href="https://www.instagram.com/galleryartisa?igsi=MXJsNmZoZGEwM3IxNA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="اینستاگرام آرتیسا"
                  className="flex size-10 items-center justify-center rounded-full bg-[#E5D7C2]/90 dark:bg-muted text-[#2D241C] dark:text-foreground hover:bg-[#B48E45] hover:text-white transition-all duration-200 shadow-xs"
                >
                  <InstagramIcon className="size-4" />
                </a>
                <a
                  href="https://ble.ir/galleryartisa"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="پیام‌رسان بله آرتیسا"
                  className="flex size-10 items-center justify-center rounded-full bg-[#E5D7C2]/90 dark:bg-muted text-[#2D241C] dark:text-foreground hover:bg-[#B48E45] hover:text-white transition-all duration-200 shadow-xs"
                >
                  <BaleIcon className="size-4" />
                </a>
                <a
                  href="tel:09194440839"
                  aria-label="تماس تلفنی با آرتیسا"
                  className="flex size-10 items-center justify-center rounded-full bg-[#E5D7C2]/90 dark:bg-muted text-[#2D241C] dark:text-foreground hover:bg-[#B48E45] hover:text-white transition-all duration-200 shadow-xs"
                >
                  <Phone className="size-4" />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="flex flex-col lg:col-span-3 lg:border-r lg:border-[#D7C8B4]/80 dark:lg:border-border lg:pr-7">
              <div className="mb-4">
                <h3 className="text-base sm:text-lg font-extrabold text-[#2B221A] dark:text-foreground">
                  لینک‌های سریع
                </h3>
                <span className="block w-7 h-[2px] rounded-full bg-[#B48E45] mt-1.5" />
              </div>

              <ul className="flex flex-col gap-3">
                {quickLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center justify-between text-xs sm:text-sm font-medium text-[#4A3E33] dark:text-muted-foreground hover:text-[#B48E45] dark:hover:text-primary transition-colors group"
                    >
                      <span>{item.label}</span>
                      <ChevronLeft className="size-3.5 text-[#7A6B5B] dark:text-muted-foreground group-hover:text-[#B48E45] group-hover:-translate-x-1 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Elevated Newsletter Card */}
            <div className="md:col-span-2 lg:col-span-5 pt-4 lg:pt-0">
              <div className="relative bg-[#F8F0E5]/95 dark:bg-card/95 backdrop-blur-sm rounded-[26px] border border-white/85 dark:border-border shadow-[0_18px_45px_-14px_rgba(92,70,42,0.18)] px-5 sm:px-7 pt-10 pb-7 text-center">
                {/* Floating Gold Mail Badge */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-[#C49A52] to-[#A67C37] text-white shadow-[0_6px_16px_rgba(180,142,69,0.42)] ring-4 ring-[#F3E7D7]/70 dark:ring-background">
                  <Mail className="size-5" />
                </div>

                <h3 className="text-base sm:text-lg font-extrabold text-[#2B221A] dark:text-foreground">
                  با ما در ارتباط باشید
                </h3>
                <p className="text-xs text-[#6B5E51] dark:text-muted-foreground leading-6 mt-2 mb-5 max-w-[260px] mx-auto">
                  برای دریافت جدیدترین آثار و رویدادهای هنری، در خبرنامه ما عضو
                  شوید.
                </p>

                <NewsletterForm />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Organic Wave Divider */}
        <div className="relative z-10 w-full overflow-hidden leading-none pointer-events-none select-none -mt-8 sm:-mt-10">
          <svg
            viewBox="0 0 1440 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="w-full h-9 sm:h-12 md:h-14 block"
          >
            <path
              d="M0 44C120 10 260 12 460 22C740 36 1040 4 1280 12C1360 15 1410 28 1440 44V60H0V44Z"
              className="fill-[#F8F1E6] dark:fill-[#191714]"
            />
            <path
              d="M0 44C120 10 260 12 460 22C740 36 1040 4 1280 12C1360 15 1410 28 1440 44"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="2"
              className="dark:stroke-white/10"
            />
          </svg>
        </div>
      </div>

      {/* Bottom Utility Strip: Enamad (Right) | Copyright (Center) | Back to Top (Left) */}
      <div className="relative z-10 w-full bg-[#F8F1E6] dark:bg-[#191714] pb-5 pt-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Right: Real Enamad Trust Seal Badge with Starless Default Fallback */}
          <a
            referrerPolicy="origin"
            target="_blank"
            rel="noopener noreferrer"
            href="https://trustseal.enamad.ir/?id=7352328&Code=7BqlwwHJpl8BrEYtSYJy57I9ZTYMjBPg"
            title="نماد اعتماد الکترونیکی گالری آرتیسا"
            className="inline-flex items-center gap-3 rounded-2xl border border-[#D8CBB8] dark:border-border bg-[#FCF8F2] dark:bg-card px-3.5 py-2 shadow-xs hover:border-[#B48E45] hover:shadow-md transition-all group"
          >
            <span className="relative flex size-14 shrink-0 items-center justify-center rounded-xl bg-white p-1 border border-[#E6DAC8] shadow-2xs overflow-hidden">
              {/* Default starless Enamad image — always visible until live image succeeds */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/enamad-default.png"
                alt="نماد اعتماد الکترونیکی"
                className={`size-full object-contain transition-opacity duration-300 ${
                  enamadLiveLoaded ? "opacity-0" : "opacity-100"
                }`}
                width={52}
                height={52}
              />
              {/* Live official Enamad logo layered on top; only shown if it actually loads */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                referrerPolicy="origin"
                src="https://trustseal.enamad.ir/logo.aspx?id=7352328&Code=7BqlwwHJpl8BrEYtSYJy57I9ZTYMjBPg"
                alt="نماد اعتماد الکترونیکی"
                style={{ cursor: "pointer" }}
                {...{ code: "7BqlwwHJpl8BrEYtSYJy57I9ZTYMjBPg" }}
                onLoad={(e) => {
                  if (e.currentTarget.naturalWidth > 10 && e.currentTarget.naturalHeight > 10) {
                    setEnamadLiveLoaded(true)
                  }
                }}
                onError={() => setEnamadLiveLoaded(false)}
                className={`absolute inset-1 size-[calc(100%-0.5rem)] object-contain transition-all duration-300 group-hover:scale-105 ${
                  enamadLiveLoaded ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                width={52}
                height={52}
              />
            </span>
            <span className="flex flex-col text-right">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2D241C] dark:text-foreground">
                <ShieldCheck className="size-3.5 text-[#B48E45] shrink-0" />
                <span>نماد اعتماد الکترونیکی</span>
              </span>
              <span className="text-[10px] text-[#7A6B5B] dark:text-muted-foreground mt-0.5">
                تایید شده توسط وزارت صمت
              </span>
            </span>
          </a>

          {/* Center: Copyright with Subtle Side Dividers */}
          <div className="flex items-center gap-5 text-center">
            <span
              aria-hidden="true"
              className="hidden md:block h-5 w-px bg-[#D8CBB8] dark:bg-border"
            />
            <p className="text-[11px] sm:text-xs text-[#5E5144] dark:text-muted-foreground">
              © ۱۴۰۵ تمامی حقوق محفوظ است.
            </p>
            <span
              aria-hidden="true"
              className="hidden md:block h-5 w-px bg-[#D8CBB8] dark:bg-border"
            />
          </div>

          {/* Left: Back to Top */}
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2.5 text-xs font-bold text-[#3B2F23] dark:text-foreground hover:text-[#B48E45] dark:hover:text-primary transition-colors cursor-pointer group"
          >
            <span>بازگشت به بالا</span>
            <span className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-[#C49A52] to-[#A67C37] text-white shadow-[0_4px_12px_rgba(180,142,69,0.38)] group-hover:-translate-y-0.5 transition-transform">
              <ArrowUp className="size-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
