"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/core/providers/LanguageProvider";
import {
  Calendar,
  User,
  ArrowLeft,
  Search,
  BookOpen,
  Clock,
  ChevronLeft,
  Layers,
  Home,
  X,
} from "lucide-react";
import { useBlogPosts, ArticleItem } from "@/features/blog/hooks/useBlog";
import { formatShamsiDate, toPersianDigits } from "@/shared/utils";
import { Input } from "@/shared/components/ui/input";
import { Button } from "@/shared/components/ui/button";

interface BlogViewProps {
  initialArticles?: ArticleItem[];
}

export default function BlogView({ initialArticles }: BlogViewProps) {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const { data: apiArticles, isLoading, isError, refetch } = useBlogPosts(undefined, {
    initialData: initialArticles,
  });

  const allArticles = useMemo(
    () => apiArticles || initialArticles || [],
    [apiArticles, initialArticles],
  );

  const filteredArticles = useMemo(() => {
    if (!searchTerm.trim()) return allArticles;
    const term = searchTerm.toLowerCase();
    return allArticles.filter(
      (art) =>
        art.title?.toLowerCase().includes(term) ||
        art.desc?.toLowerCase().includes(term) ||
        art.author?.toLowerCase().includes(term),
    );
  }, [allArticles, searchTerm]);

  const getReadTime = (text?: string) => {
    if (!text) return "۳ دقیقه مطالعه";
    const words = text.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.round(words / 150));
    return `${toPersianDigits(minutes)} دقیقه مطالعه`;
  };

  const featuredArticle = filteredArticles.length > 0 ? filteredArticles[0] : null;
  const standardArticles = filteredArticles.length > 1 ? filteredArticles.slice(1) : [];

  return (
    <div
      className="relative w-full min-h-screen bg-background overflow-x-clip pb-24 md:pb-14"
      dir="rtl"
    >
      {/* ═══════════════════════════════════════════════════════════════════
          BONE / IVORY HERO HEADER (UNIFIED WITH /products)
         ═══════════════════════════════════════════════════════════════════ */}
      <header className="relative w-full bg-[#F1EDE7]/80 dark:bg-card/60 border-b border-border/80 pt-6 pb-6 sm:py-8 overflow-hidden">
        {/* Shared Watercolor Olive Leaf Accent */}
        <img
          src="/images/botanical-corner.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden lg:block absolute -top-6 -left-6 w-52 h-52 object-contain mix-blend-multiply opacity-55 dark:opacity-15 -scale-y-100 rotate-12"
        />
        <img
          src="/images/botanical-corner.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none lg:hidden absolute -top-5 -right-8 w-36 h-36 object-contain mix-blend-multiply opacity-55 dark:opacity-15 -scale-x-100 -scale-y-100"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Desktop Breadcrumb (Right, above title) */}
          <nav
            aria-label="راهنمای مسیر"
            className="hidden lg:block text-xs text-muted-foreground mb-3"
          >
            <ol className="flex items-center gap-2">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
                >
                  <Home className="size-3.5" />
                  <span>{t("home")}</span>
                </Link>
              </li>
              <li className="opacity-50">
                <ChevronLeft className="size-3.5" />
              </li>
              <li className="font-bold text-foreground">مجله هنر</li>
            </ol>
          </nav>

          {/* Title + Search Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="text-center lg:text-start">
              <h1 className="text-[22px] lg:text-[28px] font-black text-heading tracking-tight">
                {t("blogTitle") || "مجله هنر آرتیسا"}
              </h1>
              <p className="text-xs lg:text-[13px] text-muted-foreground mt-1.5 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {t("blogSubtitle") ||
                  "جدیدترین مقالات، راهنماهای چیدمان دیوار، معرفی سبک‌های نقاشی و دانستنی‌های گالری‌داری"}
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <Input
                type="text"
                placeholder="جستجو در مقالات و راهنماها..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoComplete="off"
                className="pr-11 pl-10 h-11 text-xs rounded-2xl bg-card border-border/85 shadow-2xs"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground cursor-pointer"
                  aria-label="پاک کردن جستجو"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ═══════════════════════════════════════════════════════════════════
          MAIN BLOG BODY
         ═══════════════════════════════════════════════════════════════════ */}
      <div className="relative w-full">
        {/* Shared Bottom-Right Watercolor Olive Leaf Accent */}
        <img
          src="/images/botanical-corner.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden lg:block absolute -bottom-6 -right-4 w-52 h-52 object-contain mix-blend-multiply opacity-50 dark:opacity-15 -scale-x-100"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 sm:pt-9">
          {isLoading ? (
            <div className="flex flex-col gap-8">
              <div className="h-80 rounded-[24px] bg-muted/50 animate-pulse border border-border/60" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-80 rounded-[22px] bg-muted/50 animate-pulse border border-border/60"
                  />
                ))}
              </div>
            </div>
          ) : isError ? (
            <div className="text-center py-20 border border-border/80 rounded-[24px] bg-card p-8 shadow-[0_4px_18px_rgba(42,35,28,0.04)]">
              <BookOpen className="size-12 text-destructive mx-auto mb-3" />
              <h3 className="text-sm font-black text-heading mb-2">
                خطا در بارگذاری مقالات
              </h3>
              <p className="text-xs text-muted-foreground mb-5">
                ارتباط با سرور برقرار نشد. لطفاً اتصال اینترنت خود را بررسی کرده و مجدداً امتحان نمایید.
              </p>
              <Button
                onClick={() => refetch()}
                variant="outline"
                className="rounded-full px-5 text-xs cursor-pointer"
              >
                تلاش مجدد
              </Button>
            </div>
          ) : filteredArticles.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-border rounded-[24px] bg-card p-8 flex flex-col items-center">
              <BookOpen className="size-12 text-primary/45 mb-3 stroke-1" />
              <h3 className="text-sm font-black text-heading mb-1">
                مقاله‌ای یافت نشد
              </h3>
              <p className="text-xs text-muted-foreground mb-5">
                {searchTerm
                  ? `هیچ مقاله‌ای با عبارت «${searchTerm}» مطابقت نداشت.`
                  : "هنوز مقاله‌ای در این بخش منتشر نشده است."}
              </p>
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="h-9 px-5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-bold cursor-pointer"
                >
                  نمایش همه مقالات
                </button>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-10">
              {/* ─── Featured Article ─── */}
              {featuredArticle && !searchTerm && (
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-heading">
                    <span className="size-2 rounded-full bg-primary" />
                    <span>مقاله برگزیده</span>
                  </div>

                  <Link
                    href={`/blog/${featuredArticle.id || featuredArticle.articleId}`}
                    className="group flex flex-col lg:flex-row gap-6 lg:gap-8 rounded-[24px] border border-border/80 bg-card shadow-[0_4px_18px_rgba(42,35,28,0.04)] hover:border-primary/50 hover:shadow-[0_12px_28px_rgba(184,147,78,0.12)] transition-all duration-300 p-4 sm:p-6 overflow-hidden cursor-pointer"
                  >
                    <div className="relative h-60 sm:h-76 lg:h-auto lg:w-1/2 rounded-[18px] overflow-hidden bg-muted/40 shrink-0">
                      <Image
                        src={featuredArticle.image}
                        alt={featuredArticle.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-primary text-primary-foreground text-[11px] font-bold flex items-center gap-1.5 shadow-xs">
                        <Clock className="size-3" />
                        <span>
                          {getReadTime(featuredArticle.content || featuredArticle.desc)}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col justify-center flex-1 py-1">
                      <div className="flex items-center flex-wrap gap-2.5 text-xs text-muted-foreground mb-3 font-medium">
                        <span className="inline-flex items-center gap-1.5 bg-background px-3 py-1 rounded-full border border-border/70">
                          <Calendar className="size-3.5 text-primary" />
                          <span>{formatShamsiDate(featuredArticle.date)}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 bg-background px-3 py-1 rounded-full border border-border/70">
                          <User className="size-3.5 text-primary" />
                          <span>{featuredArticle.author || "تیم تحریریه آرتیسا"}</span>
                        </span>
                      </div>

                      <h2 className="text-lg sm:text-2xl font-black text-heading mb-3.5 group-hover:text-primary transition-colors leading-relaxed">
                        {featuredArticle.title}
                      </h2>

                      <p className="text-xs sm:text-sm text-muted-foreground leading-7 mb-6 line-clamp-3 font-medium">
                        {featuredArticle.desc}
                      </p>

                      <div className="mt-auto pt-4 flex items-center justify-between border-t border-border/60">
                        <span className="inline-flex items-center gap-2 h-9.5 px-5 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-[0_3px_10px_rgba(184,147,78,0.22)] group-hover:bg-primary-hover transition-colors">
                          <span>مطالعه کامل مقاله</span>
                          <ArrowLeft className="size-3.5" />
                        </span>
                        <span className="text-[11px] text-muted-foreground font-semibold">
                          مجله هنر آرتیسا
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              )}

              {/* ─── Articles Grid ─── */}
              <div>
                {!searchTerm && standardArticles.length > 0 && (
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-sm sm:text-base font-black text-heading flex items-center gap-2">
                      <Layers className="size-4 text-primary" />
                      <span>سایر مقالات و آموزش‌ها</span>
                    </h3>
                    <span className="text-xs text-muted-foreground font-bold">
                      {toPersianDigits(standardArticles.length)} مقاله
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {(searchTerm ? filteredArticles : standardArticles).map((art) => {
                    const targetId = art.id || art.articleId;
                    return (
                      <Link
                        key={targetId}
                        href={`/blog/${targetId}`}
                        className="group flex flex-col rounded-[22px] border border-border/80 bg-card shadow-[0_4px_18px_rgba(42,35,28,0.04)] hover:border-primary/50 hover:shadow-[0_12px_28px_rgba(184,147,78,0.12)] transition-all duration-300 overflow-hidden cursor-pointer"
                      >
                        <div className="relative h-52 w-full bg-muted/40 overflow-hidden">
                          <Image
                            src={art.image}
                            alt={art.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                          />
                          <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center gap-1 shadow-xs">
                            <Clock className="size-3" />
                            <span>{getReadTime(art.content || art.desc)}</span>
                          </div>
                        </div>

                        <div className="p-5 flex flex-col flex-1">
                          <div className="flex items-center gap-2.5 text-[11px] text-muted-foreground mb-2.5 font-medium">
                            <span className="flex items-center gap-1">
                              <Calendar className="size-3 text-primary" />
                              <span>{formatShamsiDate(art.date)}</span>
                            </span>
                            <span className="opacity-40">•</span>
                            <span className="flex items-center gap-1 truncate">
                              <User className="size-3 text-primary shrink-0" />
                              <span className="truncate">{art.author || "آرتیسا"}</span>
                            </span>
                          </div>

                          <h3 className="text-sm sm:text-[15px] font-extrabold text-heading mb-2 group-hover:text-primary transition-colors leading-6 line-clamp-2">
                            {art.title}
                          </h3>

                          <p className="text-xs text-muted-foreground leading-6 mb-5 line-clamp-2 font-medium">
                            {art.desc}
                          </p>

                          <div className="mt-auto pt-3 border-t border-border/60 flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:gap-2.5 transition-all">
                              <span>{t("readMore") || "مطالعه مقاله"}</span>
                              <ChevronLeft className="size-4" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
