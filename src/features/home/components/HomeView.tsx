"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { useSearch } from "@/core/providers/SearchContext";
import HeroSlider from "@/features/home/components/HeroSlider";
import CategoriesGrid from "@/features/home/components/CategoriesGrid";
import SpecialOffers from "@/features/home/components/SpecialOffers";
import type { ProductsPaginatedResponse } from "@/features/products/hooks/useProducts";
import type { BannerItem } from "@/features/banners/hooks/useBanners";
import type { SpecialOffer } from "@/features/special-offers/hooks/useSpecialOffers";
import type { ArticleItem } from "@/features/blog/hooks/useBlog";

const NewProductsSection = dynamic(
  () => import("@/features/home/components/NewProductsSection"),
);
const BestSellersSection = dynamic(
  () => import("@/features/home/components/BestSellersSection"),
);
const BlogSection = dynamic(
  () => import("@/features/home/components/BlogSection"),
);

export interface HomeInitialData {
  banners?: BannerItem[];
  bestSellers?: ProductsPaginatedResponse;
  activeOffers?: SpecialOffer[];
  specialProducts?: ProductsPaginatedResponse;
  newProducts?: ProductsPaginatedResponse;
  blogArticles?: ArticleItem[];
}

interface HomeViewProps {
  initialData?: HomeInitialData;
}

export default function HomeView({ initialData }: HomeViewProps = {}) {
  const { setSearchQuery } = useSearch();

  // Reset any leftover search query when mounting the home page
  useEffect(() => {
    setSearchQuery("");
  }, [setSearchQuery]);

  return (
    <div className="flex flex-col gap-12">
      <HeroSlider initialBanners={initialData?.banners} />
      <CategoriesGrid />
      <SpecialOffers
        initialOffers={initialData?.activeOffers}
      />

      {/* New Products of Artisa Section (Swiper with Scrollbar) */}
      <NewProductsSection initialProducts={initialData?.newProducts} />

      {/* Best Sellers of Artisa Section (Swiper Carousel) */}
      <BestSellersSection initialProducts={initialData?.bestSellers} />

      <BlogSection initialArticles={initialData?.blogArticles} />
    </div>
  );
}
