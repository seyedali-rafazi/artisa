"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/core/providers/LanguageProvider";
import { Button } from "@/shared/components/ui/button";
import { ArrowLeft, ChevronLeft, ChevronRight, Palette } from "lucide-react";
import {
  useBanners,
  BannerItem,
  BannerTextElement,
} from "@/features/banners/hooks/useBanners";

interface SlideItem {
  id?: string;
  title: string;
  subtitle: string;
  image: string;
  buttonText: string;
  badge?: string;
  texts?: BannerTextElement[];
  link?: string;
  linkOpenInNewTab?: boolean;
}

interface HeroSliderProps {
  initialBanners?: BannerItem[];
}

export default function HeroSlider({ initialBanners }: HeroSliderProps = {}) {
  const { t } = useLanguage();
  const { data: banners, isLoading } = useBanners(
    initialBanners ? { initialData: initialBanners } : undefined
  );
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Touch gesture coordinates
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  // Mouse drag coordinates
  const [isMouseDown, setIsMouseDown] = useState<boolean>(false);
  const [mouseStartX, setMouseStartX] = useState<number | null>(null);
  const [mouseEndX, setMouseEndX] = useState<number | null>(null);
  const [draggedFar, setDraggedFar] = useState(false);

  const wheelTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const slides: SlideItem[] =
    banners && banners.length > 0
      ? banners.map((b) => ({
          id: b.id,
          title: b.title,
          subtitle: b.subtitle || "",
          image: b.image,
          buttonText: b.buttonText || t("sliderBtn"),
          badge: b.badge,
          texts: b.texts || [],
          link: b.link || "",
          linkOpenInNewTab: b.linkOpenInNewTab,
        }))
      : [];

  const handlePrev = useCallback(() => {
    if (slides.length === 0) return;
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const handleNext = useCallback(() => {
    if (slides.length === 0) return;
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1 || isHovered) return;
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length, isHovered, handleNext]);

  // ─── Touch gesture handlers ───
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
    setTouchEndX(null);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return;
    const diff = touchStartX - touchEndX;

    // Swipe RIGHT -> LEFT (diff > 40): Next slide in RTL
    // Swipe LEFT -> RIGHT (diff < -40): Prev slide in RTL
    if (diff > 40) {
      handleNext();
    } else if (diff < -40) {
      handlePrev();
    }
    setTouchStartX(null);
    setTouchEndX(null);
  };

  // ─── Mouse drag handlers ───
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsMouseDown(true);
    setMouseStartX(e.clientX);
    setMouseEndX(null);
    setDraggedFar(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown) return;
    setMouseEndX(e.clientX);
    if (mouseStartX !== null && Math.abs(mouseStartX - e.clientX) > 10) {
      setDraggedFar(true);
    }
  };

  const handleMouseUp = () => {
    if (isMouseDown && mouseStartX !== null && mouseEndX !== null) {
      const diff = mouseStartX - mouseEndX;
      if (diff > 40) {
        handleNext();
      } else if (diff < -40) {
        handlePrev();
      }
    }
    setIsMouseDown(false);
    setMouseStartX(null);
    setMouseEndX(null);
    setTimeout(() => setDraggedFar(false), 50);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (isMouseDown && mouseStartX !== null && mouseEndX !== null) {
      const diff = mouseStartX - mouseEndX;
      if (diff > 40) {
        handleNext();
      } else if (diff < -40) {
        handlePrev();
      }
    }
    setIsMouseDown(false);
    setMouseStartX(null);
    setMouseEndX(null);
    setTimeout(() => setDraggedFar(false), 50);
  };

  // ─── Horizontal wheel / trackpad scroll handler ───
  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > 25 && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      if (wheelTimeoutRef.current) return;
      if (e.deltaX > 25) {
        handleNext();
      } else if (e.deltaX < -25) {
        handlePrev();
      }
      wheelTimeoutRef.current = setTimeout(() => {
        wheelTimeoutRef.current = null;
      }, 300);
    }
  };

  if (isLoading && slides.length === 0) {
    return (
      <div className="relative w-full h-[510px] sm:h-[540px] md:h-[440px] lg:h-[490px] xl:h-[520px] rounded-[28px] md:rounded-[38px] bg-[#EFE7DC]/80 dark:bg-[#23201C] animate-pulse" />
    );
  }

  if (slides.length === 0) {
    return null;
  }

  return (
    <div
      className="relative w-full h-[510px] sm:h-[540px] md:h-[440px] lg:h-[490px] xl:h-[520px] select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Main Rounded Banner Viewport */}
      <div
        className="relative w-full h-full overflow-hidden rounded-[28px] md:rounded-[38px] shadow-[0_18px_50px_-20px_rgba(74,59,44,0.22)] bg-[#F3ECE2] dark:bg-[#23201C] cursor-grab active:cursor-grabbing"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onWheel={handleWheel}
      >
        {/* Slides wrapper */}
        <div className="w-full h-full relative">
          {slides.map((slide, idx) => {
            const isCurrent = idx === currentSlide;
            const hasCustomTexts = slide.texts && slide.texts.length > 0;

            const handleSlideClick = (e: React.MouseEvent) => {
              if (draggedFar) {
                e.preventDefault();
                return;
              }
              if (slide.link) {
                if (slide.linkOpenInNewTab) {
                  window.open(slide.link, "_blank", "noopener,noreferrer");
                } else {
                  window.location.href = slide.link;
                }
              }
            };

            return (
              <div
                key={slide.id ?? idx}
                onClick={slide.link ? handleSlideClick : undefined}
                className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out overflow-hidden ${
                  isCurrent
                    ? "opacity-100 scale-100 z-10"
                    : "opacity-0 scale-[1.03] z-0 pointer-events-none"
                } ${slide.link ? "cursor-pointer" : ""} ${
                  !hasCustomTexts ? "flex flex-col md:block" : ""
                }`}
              >
                {/* Artwork Image: on mobile (< md) tall gallery showcase with seamless bottom fade; on desktop (md+) full-bleed */}
                <div
                  className={
                    hasCustomTexts
                      ? "absolute inset-0 w-full h-full"
                      : "relative w-full h-[260px] sm:h-[290px] shrink-0 md:absolute md:inset-0 md:h-full"
                  }
                >
                  <Image
                    src={slide.image}
                    alt={slide.title || t("brandName")}
                    fill
                    priority={idx === 0}
                    loading={idx === 0 ? "eager" : "lazy"}
                    sizes="(max-width: 768px) 100vw, 1400px"
                    quality={90}
                    className={
                      hasCustomTexts
                        ? "object-cover object-center"
                        : "object-cover object-[12%_42%] md:object-[20%_45%] lg:object-[center_45%]"
                    }
                  />
                  {/* Soft seamless gradient fade into editorial canvas on mobile */}
                  {!hasCustomTexts && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F3ECE2] via-[#F3ECE2]/60 to-transparent dark:from-[#23201C] dark:via-[#23201C]/60 md:hidden" />
                  )}
                </div>

                {/* Custom positioned text elements (from Admin Banner Editor) */}
                {hasCustomTexts ? (
                  <>
                    <div className="absolute inset-0 bg-black/15 pointer-events-none" />

                    {slide.texts!.map((elem) => {
                      const posX = elem.position?.x ?? 50;
                      const posY = elem.position?.y ?? 50;
                      const minSize = Math.max(
                        11,
                        Math.round(elem.fontSize * 0.6)
                      );
                      const responsiveClamp = `clamp(${minSize}px, calc(${elem.fontSize} * 0.08vw + 10px), ${elem.fontSize}px)`;

                      return (
                        <div
                          key={elem.id}
                          className="absolute pointer-events-none transition-all duration-150"
                          style={{
                            left: `${posX}%`,
                            top: `${posY}%`,
                            transform: `translate(-50%, -50%) scale(${elem.scaleX ?? 1}, ${elem.scaleY ?? 1})`,
                            transformOrigin: "center center",
                            width: "max-content",
                            maxWidth: "none",
                            fontFamily:
                              elem.fontFamily === "inherit"
                                ? "var(--font-vazirmatn), sans-serif"
                                : elem.fontFamily,
                            fontSize: responsiveClamp,
                            fontWeight: elem.fontWeight || "normal",
                            color: elem.color || "#FFFFFF",
                            textAlign: elem.textAlign || "center",
                            lineHeight: elem.lineHeight || 1.3,
                            letterSpacing: elem.letterSpacing
                              ? `${elem.letterSpacing}px`
                              : undefined,
                            textShadow:
                              elem.textShadow || "0 2px 10px rgba(0,0,0,0.7)",
                            whiteSpace: "pre",
                          }}
                        >
                          {elem.text}
                        </div>
                      );
                    })}
                  </>
                ) : (
                  /* Editorial Luxury Gallery Layout: centered poetic composition on mobile, overlaid on sunlit right wall on desktop */
                  <div className="font-banner relative flex-1 flex items-center justify-center md:justify-start bg-[#F3ECE2] dark:bg-[#23201C] md:bg-transparent md:dark:bg-transparent md:absolute md:inset-y-0 md:right-0 w-full md:w-[52%] lg:w-[48%] px-6 pt-1 pb-11 sm:px-8 sm:pt-2 sm:pb-12 md:py-0 md:pr-20 lg:pr-24 md:pl-8 text-center md:text-right">
                    <div className="relative z-10 flex flex-col items-center md:items-start gap-2.5 sm:gap-3 md:gap-4 w-full max-w-md md:max-w-lg">
                      {/* Desktop Brand Badge Pill */}
                      <div className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#FAF6F0]/95 dark:bg-[#2A2622]/90 border border-[#DFD2C0]/80 dark:border-[#443D36] backdrop-blur-md px-3.5 py-1.5 text-[13px] font-bold text-[#4A3B2C] dark:text-[#F0E6D8] shadow-xs">
                        <Palette className="size-3.5 shrink-0 text-[#A58146] dark:text-[#C8A45A]" />
                        <span>{slide.badge || t("brandName")}</span>
                      </div>

                      {/* Main Editorial Headline */}
                      <h2
                        className="text-[22px] sm:text-[26px] md:text-3xl lg:text-[42px] font-extrabold text-[#3B2E24] dark:text-[#F7F2EA] leading-[1.35] md:leading-[1.28] tracking-tight"
                        style={{ fontFamily: '"IRANSans", var(--font-vazirmatn), sans-serif' }}
                      >
                        {slide.title}
                      </h2>

                      {/* Mobile Flanked Gold Hairline Badge Pill */}
                      <div className="flex md:hidden items-center justify-center gap-2.5 w-full max-w-[260px]">
                        <span className="h-px flex-1 bg-gradient-to-l from-[#B8934E]/60 to-transparent" />
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B8934E]/55 bg-[#FAF6F0]/75 dark:bg-[#2A2622]/80 px-3.5 py-0.5 text-[11px] font-semibold text-[#5A4634] dark:text-[#E6DAC8]">
                          <span>{slide.badge || t("brandName")}</span>
                        </span>
                        <span className="h-px flex-1 bg-gradient-to-r from-[#B8934E]/60 to-transparent" />
                      </div>

                      {/* Subtitle */}
                      {slide.subtitle && (
                        <p className="text-[11px] sm:text-xs md:text-sm lg:text-base text-[#6A5A4A] dark:text-[#CFC4B6] font-medium leading-relaxed max-w-[280px] sm:max-w-sm md:max-w-md line-clamp-2 md:line-clamp-none">
                          {slide.subtitle}
                        </p>
                      )}

                      {/* CTA Button: Circular gold arrow + label on mobile, classic pill on desktop */}
                      <div className="pt-1 md:pt-1.5">
                        <Link
                          href={slide.link || "/products"}
                          target={slide.linkOpenInNewTab ? "_blank" : "_self"}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (draggedFar) {
                              e.preventDefault();
                            }
                          }}
                          className="group/cta inline-flex items-center"
                        >
                          {/* Mobile Chic Editorial CTA */}
                          <span className="inline-flex md:hidden items-center gap-3 cursor-pointer">
                            <span className="text-[13px] sm:text-sm font-bold text-[#3B2E24] dark:text-[#F7F2EA] group-hover/cta:text-[#A58146] transition-colors">
                              {slide.buttonText}
                            </span>
                            <span className="flex size-10 items-center justify-center rounded-full bg-[#A58146] dark:bg-[#C8A45A] text-white dark:text-[#181716] shadow-md shadow-[#A58146]/25 group-hover/cta:scale-105 group-active/cta:scale-95 transition-transform">
                              <ArrowLeft className="size-4" strokeWidth={2} />
                            </span>
                          </span>

                          {/* Desktop Pill CTA */}
                          <Button className="hidden md:inline-flex h-11 rounded-full px-7 text-[15px] font-bold text-white bg-[#A58146] hover:bg-[#8E6C36] dark:bg-[#B8934E] dark:hover:bg-[#A37E3A] shadow-md shadow-[#A58146]/25 hover:shadow-lg hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer gap-1.5">
                            <span>{slide.buttonText}</span>
                            <ChevronLeft className="size-4 stroke-[2.5]" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile Delicate Gold Sweeping Arc & Bottom Warm Organic Curve (editorial banners only) */}
        {!(slides[currentSlide]?.texts && slides[currentSlide].texts!.length > 0) && (
          <>
            <svg
              aria-hidden="true"
              viewBox="0 0 120 180"
              fill="none"
              className="md:hidden pointer-events-none absolute right-0 top-[200px] z-20 w-[86px] h-[130px]"
            >
              <path
                d="M120 6 C68 24 38 78 36 168"
                stroke="#A68246"
                strokeWidth="1.15"
                strokeLinecap="round"
                opacity="0.55"
              />
            </svg>

            <svg
              aria-hidden="true"
              viewBox="0 0 400 72"
              fill="none"
              preserveAspectRatio="none"
              className="md:hidden pointer-events-none absolute inset-x-0 bottom-0 z-20 w-full h-[54px]"
            >
              <path
                d="M400 72 H286 C332 52 368 26 400 0 Z"
                className="fill-[#E4D6C4]/70 dark:fill-[#2D2823]/80"
              />
              <path
                d="M0 72 H400 V54 C330 70 250 70 180 62 C110 54 45 50 0 58 Z"
                className="fill-background/90"
              />
            </svg>
          </>
        )}

        {/* Decorative Left Delicate Gold Arch (Desktop) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 230 340"
          fill="none"
          className="hidden lg:block pointer-events-none absolute top-6 left-0 z-20 w-[200px] h-[300px]"
        >
          <path
            d="M0 32 C108 12 204 82 214 210 C219 266 212 310 202 340"
            stroke="#A68246"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.65"
          />
        </svg>

        {/* Top-Right Organic Curved Wave Cutout */}
        <svg
          aria-hidden="true"
          viewBox="0 0 340 110"
          fill="none"
          className="hidden md:block pointer-events-none absolute -top-px -right-px z-20 w-[230px] lg:w-[310px] h-[74px] lg:h-[100px]"
        >
          <path
            d="M0 0 H340 V110 C295 106 268 78 228 48 C186 16 142 2 62 0 Z"
            className="fill-background"
          />
        </svg>

        {/* Bottom-Right Organic Curved Wave + Thin Gold Decorative Arcs */}
        <svg
          aria-hidden="true"
          viewBox="0 0 380 180"
          fill="none"
          className="hidden md:block pointer-events-none absolute -bottom-px -right-px z-20 w-[260px] lg:w-[350px] h-[125px] lg:h-[165px]"
        >
          <path
            d="M380 180 H40 C120 180 190 166 258 144 C308 128 348 134 380 156 Z"
            className="fill-background"
          />
          <path
            d="M65 178 C145 174 210 158 272 138 C318 123 354 132 380 152"
            stroke="#A68246"
            strokeWidth="1.75"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M276 155 C284 78 326 24 380 10"
            stroke="#A68246"
            strokeWidth="1.35"
            strokeLinecap="round"
            opacity="0.65"
          />
        </svg>

        {/* Navigation Arrows (Desktop) & Slide Indicators */}
        {slides.length > 1 && (
          <>
            {/* Right Arrow (Previous in RTL) — Desktop only; mobile uses clean swipe */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="hidden md:flex absolute right-7 top-1/2 -translate-y-1/2 z-30 size-10 items-center justify-center rounded-full bg-[#8B7D6B]/55 hover:bg-[#8B7D6B]/80 text-white border border-white/25 backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
              aria-label="اسلاید قبلی"
            >
              <ChevronRight className="size-5" />
            </button>

            {/* Left Arrow (Next in RTL) — Desktop only */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="hidden md:flex absolute left-7 top-1/2 -translate-y-1/2 z-30 size-10 items-center justify-center rounded-full bg-white/80 hover:bg-white text-[#4A3B2C] dark:bg-black/45 dark:hover:bg-black/70 dark:text-white border border-white/50 backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
              aria-label="اسلاید بعدی"
            >
              <ChevronLeft className="size-5" />
            </button>

            {/* Slide Indicators: minimal dots on mobile, pill bars on desktop */}
            <div className="absolute bottom-3.5 md:bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentSlide(idx);
                  }}
                  className={`rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentSlide
                      ? "size-2.5 md:h-2 md:w-10 bg-[#A58146] dark:bg-[#C8A45A] shadow-xs"
                      : "size-2 md:h-2 md:w-4 bg-[#D8CBB9] hover:bg-[#B8934E]/60 md:bg-white/80 md:hover:bg-white dark:bg-white/30 dark:hover:bg-white/60"
                  }`}
                  aria-label={`رفتن به اسلاید ${idx + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
