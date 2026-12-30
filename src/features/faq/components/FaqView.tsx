"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/core/providers/LanguageProvider";
import {
  ChevronDown,
  ChevronLeft,
  HelpCircle,
  MessageCircle,
  AlertCircle,
  RotateCcw,
  Home,
  Search,
  X,
} from "lucide-react";
import { useFAQs, FAQItem } from "@/features/faq/hooks/useFaqs";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { toPersianDigits } from "@/shared/utils";

interface FaqViewProps {
  initialData?: FAQItem[];
}

export default function FaqView({ initialData }: FaqViewProps) {
  const { t } = useLanguage();
  const { data: apiFaqs, isLoading, isError, refetch } = useFAQs(initialData);
  const [openIndexes, setOpenIndexes] = useState<Record<number, boolean>>({ 0: true });
  const [searchTerm, setSearchTerm] = useState("");

  const faqs = useMemo(() => apiFaqs || initialData || [], [apiFaqs, initialData]);

  const filteredFaqs = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return faqs;
    return faqs.filter((faq) => {
      const question = (faq.question || faq.q || "").toLowerCase();
      const answer = (faq.answer || faq.a || "").toLowerCase();
      return question.includes(q) || answer.includes(q);
    });
  }, [faqs, searchTerm]);

  const toggleAccordion = (idx: number) => {
    setOpenIndexes((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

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
              <li className="font-bold text-foreground">سوالات متداول</li>
            </ol>
          </nav>

          {/* Title + Search Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="text-center lg:text-start">
              <h1 className="text-[22px] lg:text-[28px] font-black text-heading tracking-tight">
                {t("faqTitle") || "سوالات متداول"}
              </h1>
              <p className="text-xs lg:text-[13px] text-muted-foreground mt-1.5 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {t("faqSubtitle") ||
                  "پاسخ به پرسش‌های پرتکرار درباره خرید آثار هنری، اصالت، بسته‌بندی و ارسال در گالری آرتیسا"}
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <Input
                type="text"
                placeholder="جستجو در سوالات متداول..."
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
          MAIN FAQ BODY
         ═══════════════════════════════════════════════════════════════════ */}
      <div className="relative w-full">
        {/* Shared Bottom-Right Watercolor Olive Leaf Accent */}
        <img
          src="/images/botanical-corner.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden lg:block absolute -bottom-6 -right-4 w-52 h-52 object-contain mix-blend-multiply opacity-50 dark:opacity-15 -scale-x-100"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 sm:pt-9">
          {/* Count Bar */}
          {!isLoading && !isError && filteredFaqs.length > 0 && (
            <div className="flex items-center justify-between mb-4 px-1">
              <span className="text-xs font-bold text-muted-foreground">
                {searchTerm
                  ? `نتایج جستجو برای «${searchTerm}»`
                  : "پرسش‌های پرتکرار مشتریان"}
              </span>
              <span className="text-xs font-bold text-primary">
                {toPersianDigits(filteredFaqs.length)} پرسش
              </span>
            </div>
          )}

          {/* Content States */}
          {isLoading ? (
            <div
              className="flex flex-col gap-3.5"
              aria-busy="true"
              aria-label="در حال بارگذاری سوالات متداول"
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="h-16 rounded-[20px] bg-muted/50 animate-pulse border border-border/60"
                />
              ))}
            </div>
          ) : isError ? (
            <div className="text-center py-16 px-6 rounded-[24px] border border-destructive/20 bg-card flex flex-col items-center gap-4 shadow-[0_4px_18px_rgba(42,35,28,0.04)]">
              <div className="size-12 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center">
                <AlertCircle className="size-6" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-black text-heading">
                  خطا در برقراری ارتباط با سرور
                </span>
                <span className="text-xs text-muted-foreground">
                  متأسفانه در دریافت سوالات متداول مشکلی پیش آمده است. لطفاً مجدداً تلاش کنید.
                </span>
              </div>
              <Button
                variant="outline"
                onClick={() => refetch()}
                className="rounded-full text-xs font-bold gap-2 mt-2 px-5 cursor-pointer"
              >
                <RotateCcw className="size-3.5" />
                <span>تلاش مجدد</span>
              </Button>
            </div>
          ) : filteredFaqs.length > 0 ? (
            <div className="flex flex-col gap-3.5" role="presentation">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = Boolean(openIndexes[idx]);
                const headerId = `faq-header-${faq.id || idx}`;
                const panelId = `faq-panel-${faq.id || idx}`;
                const questionText = faq.question || faq.q;
                const answerText = faq.answer || faq.a;

                return (
                  <article
                    key={faq.id || idx}
                    className={`rounded-[22px] border transition-all duration-200 overflow-hidden bg-card shadow-[0_4px_18px_rgba(42,35,28,0.04)] ${
                      isOpen
                        ? "border-primary/50 shadow-[0_10px_24px_rgba(184,147,78,0.1)]"
                        : "border-border/80 hover:border-primary/35"
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        id={headerId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleAccordion(idx)}
                        className="w-full px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between text-start gap-4 font-extrabold text-xs sm:text-sm text-heading hover:text-primary transition-colors duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
                      >
                        <span className="flex items-center gap-3 flex-1 min-w-0 leading-snug">
                          <span
                            className={`flex size-7 shrink-0 items-center justify-center rounded-xl text-[11px] font-black transition-colors ${
                              isOpen
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted/70 text-muted-foreground"
                            }`}
                          >
                            {toPersianDigits(idx + 1)}
                          </span>
                          <span className="flex-1">{questionText}</span>
                        </span>
                        <span
                          className={`size-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                            isOpen
                              ? "bg-primary/15 text-primary"
                              : "bg-muted/60 text-muted-foreground"
                          }`}
                        >
                          <ChevronDown
                            className={`size-4 transition-transform duration-300 ease-in-out ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={headerId}
                      data-state={isOpen ? "open" : "closed"}
                      className={`faq-accordion-grid grid transition-[grid-template-rows] duration-300 ease-in-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden min-h-0">
                        <div
                          className={`px-5 sm:px-6 pb-5 pt-3.5 text-xs sm:text-sm text-muted-foreground leading-7 border-t border-border/60 bg-background/40 whitespace-pre-line font-medium transition-all duration-300 ease-in-out ${
                            isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"
                          }`}
                        >
                          {answerText}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 px-6 rounded-[24px] border border-dashed border-border bg-card flex flex-col items-center justify-center gap-3">
              <div className="size-14 rounded-2xl bg-muted/60 text-primary/60 flex items-center justify-center">
                <HelpCircle className="size-7" />
              </div>
              <span className="text-sm font-black text-heading">
                {searchTerm ? "پاسخی با این عبارت یافت نشد" : "پرسش و پاسخی ثبت نشده است"}
              </span>
              <span className="text-xs text-muted-foreground max-w-xs">
                {searchTerm
                  ? "می‌توانید عبارت جستجو را تغییر دهید یا تمام سوالات را مشاهده کنید."
                  : "در حال حاضر سوالات متداولی برای نمایش وجود ندارد."}
              </span>
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="mt-2 h-9 px-5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-bold cursor-pointer"
                >
                  نمایش همه سوالات
                </button>
              )}
            </div>
          )}

          {/* ─── Bottom Support Banner ─── */}
          <div className="mt-10 p-6 sm:p-7 rounded-[24px] border border-border/80 bg-card shadow-[0_4px_20px_rgba(42,35,28,0.04)] flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-start">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="size-12 rounded-2xl bg-primary/12 text-primary flex items-center justify-center shrink-0">
                <MessageCircle className="size-6" />
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="text-sm sm:text-base font-black text-heading">
                  پاسخ سوال خود را پیدا نکردید؟
                </h2>
                <p className="text-xs text-muted-foreground font-medium">
                  کارشناسان پشتیبانی آرتیسا در کلیه روزهای هفته آماده راهنمایی و پاسخگویی به شما هستند.
                </p>
              </div>
            </div>

            <Link href="/contact-us" className="shrink-0 w-full sm:w-auto">
              <button
                type="button"
                className="h-10.5 px-6 rounded-xl bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-xs w-full sm:w-auto cursor-pointer shadow-[0_3px_10px_rgba(184,147,78,0.24)] transition-all active:scale-[0.98]"
              >
                تماس با پشتیبانی
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
