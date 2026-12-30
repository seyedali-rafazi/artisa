"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { useLanguage } from "@/core/providers/LanguageProvider";
import ProductBox from "@/features/products/components/ProductBox";
import { useProducts, ProductsPaginatedResponse } from "@/features/products/hooks/useProducts";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { NewArrivalsIcon } from "@/shared/components/ui/ArtisaIcons";
import HomeGallerySection from "@/features/home/components/HomeGallerySection";

// Swiper imports matching SpecialOffers
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, FreeMode } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";
import "swiper/css";
import "swiper/css/free-mode";

interface NewProductsSectionProps {
  initialProducts?: ProductsPaginatedResponse;
}

export default function NewProductsSection({
  initialProducts,
}: NewProductsSectionProps = {}) {
  const { t } = useLanguage();
  const swiperRef = useRef<SwiperClass | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const { data: productsData, isLoading } = useProducts(
    {
      sort_by: "created_at",
      sort_order: "desc",
      limit: 12,
    },
    initialProducts ? { initialData: initialProducts } : undefined,
  );

  const products = useMemo(() => productsData?.items || [], [productsData]);

  const handleSlidePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const handleSlideNext = () => {
    swiperRef.current?.slideNext();
  };

  // If loading without initial data
  if (isLoading && !initialProducts) {
    return (
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col items-start gap-1.5 mb-8">
          <div className="h-6 w-28 bg-muted rounded-full animate-pulse" />
          <div className="h-8 w-56 bg-muted rounded-lg animate-pulse mt-1" />
          <div className="h-3 w-72 bg-muted/60 rounded-md animate-pulse mt-2" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="h-72 rounded-2xl bg-muted/40 animate-pulse border border-border/40"
            />
          ))}
        </div>
      </section>
    );
  }

  // If no products found
  if (products.length === 0) {
    return null;
  }

  return (
    <HomeGallerySection
      headingId="new-products-heading"
      badgeLabel="تازه‌ترین‌ها"
      badgeIcon={<NewArrivalsIcon className="size-4 text-primary" />}
      title={t("newProductsTitle") || "محصولات جدید آرتیسا"}
      subtitle="جدیدترین آثار هنری اضافه‌شده به گالری آرتیسا"
      viewAllHref="/products?sort_by=created_at&sort_order=desc"
      viewAllLabel={t("viewAll") || "مشاهده همه"}
      variant="sunbeam"
    >
      {/* ─── Swiper Carousel Area (Product Cards + Floating Navigation Arrows + Dots) ─── */}
      <div className="relative w-full z-10">
        {/* Floating Right Navigation Button (RTL: Previous / Back to start) */}
        {isMounted && !isBeginning && (
          <button
            type="button"
            onClick={handleSlidePrev}
            aria-label="مشاهده محصولات قبلی"
            className="hidden sm:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 size-10 rounded-full bg-card text-foreground shadow-lg border border-border/80 hover:border-primary hover:text-primary items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer"
          >
            <ChevronRight className="size-5" />
          </button>
        )}

        {/* Floating Left Navigation Button (RTL: Next / Show more) */}
        {isMounted && !isEnd && (
          <button
            type="button"
            onClick={handleSlideNext}
            aria-label="مشاهده محصولات بعدی"
            className="hidden sm:flex absolute -left-3.5 top-1/2 -translate-y-1/2 z-20 size-10 rounded-full bg-card text-foreground shadow-lg border border-border/80 hover:border-primary hover:text-primary items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="size-5" />
          </button>
        )}

        {!isMounted ? (
          /* Pre-mount / SSR clean track: fixed-width cards prevent 100% width and full-screen height expansion on initial page load */
          <div className="w-full flex gap-2.5 sm:gap-3.5 overflow-hidden py-1 items-stretch">
            {products.slice(0, 6).map((product) => (
              <div
                key={product.id}
                className="w-[165px] sm:w-[195px] md:w-[220px] shrink-0 flex flex-col"
              >
                <ProductBox
                  product={product}
                  className="h-full flex-1"
                />
              </div>
            ))}
          </div>
        ) : (
          /* Swiper Slider Component matching SpecialOffers */
          <Swiper
            dir="rtl"
            modules={[A11y, FreeMode]}
            slidesPerView={1.8}
            spaceBetween={10}
            freeMode={{
              enabled: true,
              momentum: true,
              momentumRatio: 0.75,
              sticky: true,
            }}
            watchSlidesProgress={true}
            touchReleaseOnEdges={true}
            resistance={true}
            resistanceRatio={0.7}
            speed={400}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              setIsBeginning(swiper.isBeginning);
              setIsEnd(swiper.isEnd);
            }}
            onSlideChange={(swiper) => {
              setIsBeginning(swiper.isBeginning);
              setIsEnd(swiper.isEnd);
            }}
            grabCursor={true}
            breakpoints={{
              320: {
                slidesPerView: 1.8,
                spaceBetween: 10,
              },
              420: {
                slidesPerView: 2.2,
                spaceBetween: 12,
              },
              640: {
                slidesPerView: 3.2,
                spaceBetween: 14,
              },
              768: {
                slidesPerView: 3.8,
                spaceBetween: 16,
              },
              1024: {
                slidesPerView: 4.6,
                spaceBetween: 16,
              },
              1280: {
                slidesPerView: 5.5,
                spaceBetween: 18,
              },
            }}
            className="w-full py-1 new-products-swiper [&_.swiper-wrapper]:items-stretch"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id} className="!h-auto flex flex-col">
                <ProductBox
                  product={product}
                  className="h-full flex-1"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        )}


      </div>
    </HomeGallerySection>
  );
}
