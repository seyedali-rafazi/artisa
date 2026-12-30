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
    <div className="flex flex-col">
      <section className="w-full max-w-[1400px] mx-auto px-2 sm:px-4 md:px-6 pt-2.5 md:pt-3">
        <HeroSlider initialBanners={initialData?.banners} />
      </section>

      <div className="mt-4 md:mt-6">
        <CategoriesGrid />
      </div>

      <div
        id="home-content"
        className="w-full flex flex-col"
      >
        <div className="w-full max-w-7xl mx-auto px-4 py-4 md:py-6">
          <SpecialOffers
            initialOffers={initialData?.activeOffers}
          />
        </div>

        {/* New Products of Artisa Section */}
        <NewProductsSection initialProducts={initialData?.newProducts} />

        {/* Best Sellers of Artisa Section */}
        <BestSellersSection initialProducts={initialData?.bestSellers} />

        {/* Artisa Art Magazine Section */}
        <BlogSection initialArticles={initialData?.blogArticles} />
      </div>
    </div>
  );
}
