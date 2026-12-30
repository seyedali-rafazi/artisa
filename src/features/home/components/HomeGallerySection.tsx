import React, { useId } from "react"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

export type GallerySectionVariant = "arch" | "sunbeam" | "atelier" | "editorial"

interface HomeGallerySectionProps {
  headingId: string
  badgeLabel: string
  badgeIcon: React.ReactNode
  title: string
  subtitle?: string
  viewAllHref?: string
  viewAllLabel?: string
  variant?: GallerySectionVariant
  children: React.ReactNode
}

export default function HomeGallerySection({
  headingId,
  badgeLabel,
  badgeIcon,
  title,
  subtitle,
  viewAllHref,
  viewAllLabel = "مشاهده همه",
  variant = "arch",
  children,
}: HomeGallerySectionProps) {
  const uid = useId().replace(/:/g, "")

  return (
    <section
      aria-labelledby={headingId}
      className="relative w-full overflow-hidden bg-background pt-14 pb-14 sm:pt-16 sm:pb-16 md:pt-20 md:pb-18"
    >
      {/* ─── Variant 1: ARCH (CategoriesGrid) ─── */}
      {variant === "arch" && (
        <>
          <svg
            viewBox="0 0 1440 520"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 h-full w-full"
          >
            <path
              d="M1440 0H760C550 85 410 215 320 350C255 445 155 498 0 520H1440V0Z"
              className="fill-[#FCFBF9]/85 dark:fill-white/[0.025]"
            />
            <path
              d="M0 0H540C470 115 360 220 225 310C140 366 65 405 0 430V0Z"
              className="fill-[#EFECE6]/65 dark:fill-black/15"
            />
          </svg>

          {/* Architectural double-arch niche on top-left */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-4 -left-6 sm:left-0 w-[260px] sm:w-[340px] md:w-[390px] h-[300px] sm:h-[350px] opacity-80 dark:opacity-15"
          >
            <svg viewBox="0 0 400 360" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <path
                d="M42 360V140C42 75 94 24 158 24C222 24 274 75 274 140V360"
                fill={`url(#archOuter-${uid})`}
              />
              <path
                d="M78 360V152C78 106 114 70 158 70C202 70 238 106 238 152V360"
                fill={`url(#archInner-${uid})`}
              />
              <path
                d="M115 -10C225 22 308 112 318 228C322 275 312 318 295 352"
                stroke="#B8934E"
                strokeOpacity="0.42"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id={`archOuter-${uid}`} x1="158" y1="24" x2="158" y2="360" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#E6E1D9" stopOpacity="0.7" />
                  <stop offset="1" stopColor="#F7F5F2" stopOpacity="0" />
                </linearGradient>
                <linearGradient id={`archInner-${uid}`} x1="158" y1="70" x2="158" y2="360" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#DCD6CC" stopOpacity="0.52" />
                  <stop offset="1" stopColor="#F7F5F2" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Top-left olive botanical branch */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none hidden sm:block absolute top-3 -left-2 md:left-0 w-28 md:w-36 opacity-80 dark:opacity-30"
          >
            <svg viewBox="0 0 150 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto drop-shadow-[0_6px_12px_rgba(42,36,28,0.08)]">
              <path d="M-8 10C18 46 28 110 8 198" stroke="#787153" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M12 52C22 30 42 14 62 12C58 34 40 50 12 52Z" fill={`url(#olive1-${uid})`} />
              <path d="M22 72C48 56 82 58 104 72C78 86 48 86 22 72Z" fill={`url(#olive2-${uid})`} />
              <path d="M22 96C50 92 84 102 108 122C78 126 46 118 22 96Z" fill={`url(#olive1-${uid})`} />
              <path d="M18 134C44 134 68 148 84 170C56 168 34 156 18 134Z" fill={`url(#olive2-${uid})`} />
              <path d="M14 166C32 174 48 192 54 214C34 206 20 188 14 166Z" fill={`url(#olive1-${uid})`} />
              <path d="M8 194C22 208 28 228 24 248C10 236 4 214 8 194Z" fill={`url(#olive2-${uid})`} />
              <defs>
                <linearGradient id={`olive1-${uid}`} x1="12" y1="12" x2="100" y2="160" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#8A835C" />
                  <stop offset="1" stopColor="#656041" />
                </linearGradient>
                <linearGradient id={`olive2-${uid}`} x1="20" y1="60" x2="104" y2="210" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#9C946B" />
                  <stop offset="1" stopColor="#726C4A" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Bottom-right golden arc + warm leaves */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none hidden sm:block absolute bottom-0 right-0 w-44 md:w-52 opacity-75 dark:opacity-25"
          >
            <svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
              <path d="M10 150C52 96 122 66 218 76" stroke="#B8934E" strokeOpacity="0.45" strokeWidth="1.2" />
              <path d="M204 148C194 114 196 74 208 42C216 74 216 112 204 148Z" fill={`url(#gold1-${uid})`} />
              <path d="M196 140C176 118 154 104 128 96C152 88 182 104 196 140Z" fill={`url(#gold2-${uid})`} />
              <path d="M204 148C188 134 166 128 144 132C164 144 186 150 204 148Z" fill={`url(#gold1-${uid})`} />
              <defs>
                <linearGradient id={`gold1-${uid}`} x1="140" y1="42" x2="215" y2="148" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#CEB589" />
                  <stop offset="1" stopColor="#A68B5B" />
                </linearGradient>
                <linearGradient id={`gold2-${uid}`} x1="128" y1="90" x2="205" y2="148" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#DAC59E" />
                  <stop offset="1" stopColor="#B39868" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </>
      )}

      {/* ─── Variant 2: SUNBEAM (NewProductsSection) ─── */}
      {variant === "sunbeam" && (
        <>
          {/* Soft warm alabaster radial wash & gentle diagonal ribbon */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 60% at 82% 28%, rgba(235, 229, 218, 0.72) 0%, rgba(247, 245, 242, 0) 72%)",
            }}
          />
          <svg
            viewBox="0 0 1440 480"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 h-full w-full"
          >
            {/* Soft horizontal wave ribbon */}
            <path
              d="M0 110C290 45 580 175 910 120C1140 82 1320 42 1440 70V480H0V110Z"
              className="fill-[#F2EFE9]/55 dark:fill-white/[0.02]"
            />
            {/* Delicate twin champagne-gold sweeping lines */}
            <path
              d="M-40 165C260 65 560 155 860 88C1090 36 1280 58 1480 115"
              stroke="#B8934E"
              strokeOpacity="0.28"
              strokeWidth="1.15"
            />
            <path
              d="M-40 185C280 88 585 178 885 110C1110 58 1295 82 1480 138"
              stroke="#B8934E"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
          </svg>

          {/* Subtle golden botanical sprig peeking from top-right */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none hidden sm:block absolute top-4 right-0 w-32 md:w-40 opacity-65 dark:opacity-25"
          >
            <svg viewBox="0 0 160 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
              <path d="M168 12C136 42 118 82 108 134" stroke="#A68B5B" strokeWidth="1.35" strokeLinecap="round" />
              <path d="M142 36C116 28 92 36 74 52C98 58 122 54 142 36Z" fill={`url(#sunLeaf1-${uid})`} />
              <path d="M126 66C100 66 76 80 62 100C88 100 112 88 126 66Z" fill={`url(#sunLeaf2-${uid})`} />
              <path d="M116 98C96 106 82 122 76 144C96 136 110 120 116 98Z" fill={`url(#sunLeaf1-${uid})`} />
              <defs>
                <linearGradient id={`sunLeaf1-${uid}`} x1="74" y1="28" x2="142" y2="140" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#D6BE92" />
                  <stop offset="1" stopColor="#A98C59" />
                </linearGradient>
                <linearGradient id={`sunLeaf2-${uid}`} x1="62" y1="66" x2="126" y2="110" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#C9B288" />
                  <stop offset="1" stopColor="#9A7F4F" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </>
      )}

      {/* ─── Variant 3: ATELIER (BestSellersSection) ─── */}
      {variant === "atelier" && (
        <>
          {/* Soft ivory-stone halo in the center-left */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 58% 65% at 20% 45%, rgba(232, 226, 216, 0.7) 0%, rgba(247, 245, 242, 0) 75%)",
            }}
          />

          {/* Sculpted gallery nested corner frame + diamond ornament on top-left */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none hidden md:block absolute top-6 left-8 w-56 h-40 opacity-70 dark:opacity-25"
          >
            <svg viewBox="0 0 220 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <path
                d="M14 148V34C14 22.9543 22.9543 14 34 14H198"
                stroke="#B8934E"
                strokeOpacity="0.38"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <path
                d="M28 134V42C28 34.268 34.268 28 42 28H170"
                stroke="#B8934E"
                strokeOpacity="0.22"
                strokeWidth="1"
                strokeLinecap="round"
              />
              <rect
                x="11"
                y="11"
                width="6"
                height="6"
                transform="rotate(45 14 14)"
                fill="#B8934E"
                fillOpacity="0.55"
              />
            </svg>
          </div>

          {/* Subtle curved lower-left alabaster hill & olive leaves */}
          <svg
            viewBox="0 0 1440 480"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 h-full w-full"
          >
            <path
              d="M0 360C280 280 610 340 960 410C1160 450 1320 440 1440 400V480H0V360Z"
              className="fill-[#FCFBF9]/90 dark:fill-white/[0.025]"
            />
          </svg>

          <div
            aria-hidden="true"
            className="pointer-events-none select-none hidden sm:block absolute bottom-2 left-0 w-32 md:w-40 opacity-70 dark:opacity-25"
          >
            <svg viewBox="0 0 160 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
              <path d="M-4 142C24 114 54 96 96 86" stroke="#7A7355" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M22 122C16 96 26 70 44 54C48 80 42 104 22 122Z" fill={`url(#atLeaf1-${uid})`} />
              <path d="M46 106C52 82 70 64 94 56C88 80 72 98 46 106Z" fill={`url(#atLeaf2-${uid})`} />
              <path d="M58 100C78 106 98 118 112 136C88 134 68 122 58 100Z" fill={`url(#atLeaf1-${uid})`} />
              <defs>
                <linearGradient id={`atLeaf1-${uid}`} x1="16" y1="54" x2="110" y2="136" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#8F8760" />
                  <stop offset="1" stopColor="#696343" />
                </linearGradient>
                <linearGradient id={`atLeaf2-${uid}`} x1="46" y1="56" x2="94" y2="106" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#A29A72" />
                  <stop offset="1" stopColor="#77714E" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </>
      )}

      {/* ─── Variant 4: EDITORIAL (BlogSection) ─── */}
      {variant === "editorial" && (
        <>
          <svg
            viewBox="0 0 1440 500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 h-full w-full"
          >
            {/* Gentle calm editorial bone-stone band */}
            <path
              d="M0 40C340 120 710 10 1060 72C1230 102 1350 96 1440 76V460C1140 410 780 490 420 445C220 420 90 432 0 455V40Z"
              className="fill-[#F1EEE8]/65 dark:fill-white/[0.02]"
            />
          </svg>

          {/* Subtle golden editorial diamond medallion watermark on top-left */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none hidden md:block absolute top-8 left-12 w-44 h-44 opacity-55 dark:opacity-20"
          >
            <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <circle cx="90" cy="90" r="76" stroke="#B8934E" strokeOpacity="0.32" strokeWidth="1" strokeDasharray="4 6" />
              <circle cx="90" cy="90" r="56" stroke="#B8934E" strokeOpacity="0.22" strokeWidth="1" />
              <path d="M90 44L136 90L90 136L44 90L90 44Z" stroke="#B8934E" strokeOpacity="0.28" strokeWidth="1" />
            </svg>
          </div>
        </>
      )}

      {/* Graceful Top Crescent (هلالی) Wave Mask — eliminates any straight horizontal seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-0 z-[2] w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block w-full h-9 sm:h-12 md:h-14"
        >
          <path
            d={
              variant === "sunbeam" || variant === "editorial"
                ? "M0 0H1440V18C1180 58 840 62 520 34C280 13 120 18 0 42V0Z"
                : "M0 0H1440V42C1220 12 960 6 680 34C420 60 180 56 0 18V0Z"
            }
            className="fill-background"
          />
          <path
            d={
              variant === "sunbeam" || variant === "editorial"
                ? "M0 42C120 18 280 13 520 34C840 62 1180 58 1440 18"
                : "M0 18C180 56 420 60 680 34C960 6 1220 12 1440 42"
            }
            stroke="#B8934E"
            strokeOpacity="0.22"
            strokeWidth="1.25"
          />
        </svg>
      </div>

      {/* Graceful Bottom Crescent (هلالی) Wave Mask — flows seamlessly into the next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 z-[2] w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block w-full h-9 sm:h-12 md:h-14"
        >
          <path
            d={
              variant === "sunbeam" || variant === "editorial"
                ? "M0 64H1440V22C1200 54 900 58 600 28C340 2 140 12 0 40V64Z"
                : "M0 64H1440V40C1260 10 1020 4 740 32C460 60 200 54 0 20V64Z"
            }
            className="fill-background"
          />
          <path
            d={
              variant === "sunbeam" || variant === "editorial"
                ? "M0 40C140 12 340 2 600 28C900 58 1200 54 1440 22"
                : "M0 20C200 54 460 60 740 32C1020 4 1260 10 1440 40"
            }
            stroke="#B8934E"
            strokeOpacity="0.16"
            strokeWidth="1.15"
          />
        </svg>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* RTL Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6 sm:mb-9">
          {/* Right-Aligned Title Stack */}
          <div className="flex flex-col items-start text-start w-full sm:w-auto">
            {/* Top Row: Pill Badge (Right) + Compact View All on Mobile (Left) */}
            <div className="flex items-center justify-between gap-2 w-full sm:w-auto mb-2.5">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EFECE6] dark:bg-primary/15 border border-border/80 dark:border-primary/25 text-[#8A6D35] dark:text-primary text-xs font-bold shadow-[0_2px_8px_rgba(42,36,28,0.04)]">
                {badgeIcon}
                <span>{badgeLabel}</span>
              </div>

              {viewAllHref && (
                <Link
                  href={viewAllHref}
                  className="group/btn sm:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/90 dark:bg-card border border-border/80 hover:border-primary text-[11px] font-bold text-heading hover:text-primary-dark dark:hover:text-primary shadow-[0_4px_12px_-4px_rgba(42,36,28,0.08)] transition-all duration-300 whitespace-nowrap shrink-0"
                >
                  <span>{viewAllLabel}</span>
                  <span className="flex items-center justify-center size-5 rounded-full bg-background dark:bg-secondary border border-border group-hover/btn:bg-primary group-hover/btn:border-primary group-hover/btn:text-white transition-all duration-300">
                    <ChevronLeft className="size-3 stroke-[2.2] transition-transform duration-300 group-hover/btn:-translate-x-0.5" />
                  </span>
                </Link>
              )}
            </div>

            {/* Section Title */}
            <h2
              id={headingId}
              className="text-2xl sm:text-3xl md:text-[32px] font-black text-heading leading-tight"
            >
              {title}
            </h2>

            {/* Ornamental Gold Divider with Centered Diamond */}
            <div className="flex items-center gap-2.5 w-52 sm:w-64 my-2.5">
              <div className="h-px flex-1 bg-gradient-to-l from-primary/65 to-transparent" />
              <span className="size-2 rotate-45 bg-primary rounded-[1px] shrink-0" />
              <div className="h-px flex-1 bg-gradient-to-r from-primary/65 to-transparent" />
            </div>

            {/* Subtitle */}
            {subtitle && (
              <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                {subtitle}
              </p>
            )}
          </div>

          {/* Desktop Left-Side View All Action */}
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="group/btn hidden sm:inline-flex self-end items-center gap-2 px-4 py-2 rounded-full bg-card/90 dark:bg-card border border-border/80 hover:border-primary text-sm font-bold text-heading hover:text-primary-dark dark:hover:text-primary shadow-[0_4px_14px_-4px_rgba(42,36,28,0.08)] hover:shadow-[0_6px_18px_-4px_rgba(184,147,78,0.22)] transition-all duration-300 whitespace-nowrap shrink-0"
            >
              <span>{viewAllLabel}</span>
              <span className="flex items-center justify-center size-6 rounded-full bg-background dark:bg-secondary border border-border group-hover/btn:bg-primary group-hover/btn:border-primary group-hover/btn:text-white transition-all duration-300">
                <ChevronLeft className="size-3.5 stroke-[2.2] transition-transform duration-300 group-hover/btn:-translate-x-0.5" />
              </span>
            </Link>
          )}
        </div>

        {children}
      </div>
    </section>
  )
}
