"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  useProducts,
  ProductsQueryParams,
  ProductsPaginatedResponse,
} from "@/features/products/hooks/useProducts";
import GalleryProductCard from "@/features/products/components/GalleryProductCard";
import { useLanguage } from "@/core/providers/LanguageProvider";
import { useSearch } from "@/core/providers/SearchContext";
import { useScrollLock } from "@/shared/hooks/useScrollLock";
import {
  SlidersHorizontal,
  X,
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Tag,
  RotateCcw,
  Check,
  Package,
  Loader2,
  Home,
  LayoutGrid,
  Image as ImageIcon,
  Palette,
  Landmark,
  Frame,
  Gift,
  ArrowUpDown,
} from "lucide-react";
import {
  BestSellersIcon,
  SpecialOfferBadgeIcon,
  ModernArtIcon,
} from "@/shared/components/ui/ArtisaIcons";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { toStandardDigits, toPersianDigits } from "@/shared/utils";

const SLIDER_MIN = 0;
const SLIDER_MAX = 15_000_000;
const SLIDER_STEP = 100_000;

function parsePriceInput(val: string | number | null | undefined): number | undefined {
  if (val === null || val === undefined || val === "") return undefined;
  const standard = toStandardDigits(String(val)).replace(/[^0-9]/g, "");
  if (!standard) return undefined;
  const num = Number(standard);
  return isNaN(num) || num < 0 ? undefined : num;
}

function formatPriceInput(val: number | string | undefined | null): string {
  if (val === null || val === undefined || val === "") return "";
  const num = typeof val === "number" ? val : parsePriceInput(val);
  if (num === undefined) return "";
  return toPersianDigits(num.toLocaleString("en-US"));
}

const PRICE_PRESETS = [
  { label: "زیر ۱ میلیون", min: undefined, max: 1_000_000 },
  { label: "۱ تا ۳ میلیون", min: 1_000_000, max: 3_000_000 },
  { label: "۳ تا ۵ میلیون", min: 3_000_000, max: 5_000_000 },
  { label: "بالای ۵ میلیون", min: 5_000_000, max: undefined },
];

type CategoryItem = {
  id: string;
  label: string;
  shortLabel: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
};

const CATEGORIES: CategoryItem[] = [
  { id: "all", label: "همه محصولات", shortLabel: "همه", value: "", icon: LayoutGrid },
  { id: "painting", label: "تابلو نقاشی", shortLabel: "تابلو نقاشی", value: "تابلو نقاشی", icon: ImageIcon },
  { id: "lippanArt", label: "لیپان آرت", shortLabel: "لیپان آرت", value: "لیپان آرت", icon: Palette },
  { id: "sculpture", label: "مجسمه و دکوری", shortLabel: "مجسمه و دکوری", value: "مجسمه و دکوری", icon: Landmark },
  { id: "frame", label: "قاب و فریم", shortLabel: "قاب و فریم", value: "قاب و فریم", icon: Frame },
  { id: "modernArt", label: "هنر مدرن", shortLabel: "هنر مدرن", value: "هنر مدرن", icon: ModernArtIcon },
  { id: "gift", label: "هدایای هنری", shortLabel: "هدایای هنری", value: "هدایای هنری", icon: Gift },
];

const SORT_OPTIONS = [
  { id: "newest", label: "جدیدترین", sort_by: "created_at", sort_order: "desc" },
  { id: "popular", label: "محبوب‌ترین", sort_by: "rating", sort_order: "desc" },
  { id: "cheapest", label: "ارزان‌ترین", sort_by: "price", sort_order: "asc" },
  { id: "expensive", label: "گران‌ترین", sort_by: "price", sort_order: "desc" },
];

const PAGE_SIZE_OPTIONS = [12, 24, 36];

interface ProductsViewProps {
  initialData?: ProductsPaginatedResponse;
  initialSearchParams?: { [key: string]: string | string[] | undefined };
}

export default function ProductsView({
  initialData,
  initialSearchParams,
}: ProductsViewProps = {}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useLanguage();
  const { setSearchQuery } = useSearch();

  const getParam = (key: string): string => {
    const fromProps = initialSearchParams?.[key];
    if (typeof fromProps === "string") return fromProps.trim();
    if (Array.isArray(fromProps) && fromProps.length > 0 && typeof fromProps[0] === "string") {
      return fromProps[0].trim();
    }
    return (searchParams.get(key) || "").trim();
  };

  const initialCategory = getParam("category");
  const initialSearch = getParam("search");
  const initialSortBy = getParam("sort_by") || "created_at";
  const initialSortOrder = getParam("sort_order") || "desc";
  const initialSpecial = getParam("isSpecial") === "true";
  const initialBestSeller = getParam("isBestSeller") === "true";
  const initialMinPrice = parsePriceInput(getParam("minPrice"));
  const initialMaxPrice = parsePriceInput(getParam("maxPrice"));
  const initialPage = getParam("page") ? Math.max(1, Number(getParam("page"))) : 1;
  const initialLimit = (() => {
    const l = Number(getParam("limit"));
    return PAGE_SIZE_OPTIONS.includes(l) ? l : 12;
  })();

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchTerm, setSearchTerm] = useState<string>(initialSearch);
  const [searchInputVal, setSearchInputVal] = useState<string>(initialSearch);
  const [sortBy, setSortBy] = useState<string>(initialSortBy);
  const [sortOrder, setSortOrder] = useState<string>(initialSortOrder);
  const [isSpecial, setIsSpecial] = useState<boolean>(initialSpecial);
  const [isBestSeller, setIsBestSeller] = useState<boolean>(initialBestSeller);
  const [minPrice, setMinPrice] = useState<number | undefined>(initialMinPrice);
  const [maxPrice, setMaxPrice] = useState<number | undefined>(initialMaxPrice);
  const [minPriceInput, setMinPriceInput] = useState<string>(
    initialMinPrice !== undefined ? formatPriceInput(initialMinPrice) : "",
  );
  const [maxPriceInput, setMaxPriceInput] = useState<string>(
    initialMaxPrice !== undefined ? formatPriceInput(initialMaxPrice) : "",
  );
  const [currentPage, setCurrentPage] = useState<number>(initialPage);
  const [pageSize, setPageSize] = useState<number>(initialLimit);

  const [categoriesOpen, setCategoriesOpen] = useState<boolean>(true);
  const [sortDropdownOpen, setSortDropdownOpen] = useState<boolean>(false);
  const [pageSizeDropdownOpen, setPageSizeDropdownOpen] = useState<boolean>(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);
  const [mobileSortOpen, setMobileSortOpen] = useState<boolean>(false);

  const sortDropdownRef = useRef<HTMLDivElement>(null);
  const pageSizeDropdownRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  const isInternalChangeRef = useRef(false);
  const [sidebarMaxHeight, setSidebarMaxHeight] = useState<string>("calc(100vh - 8.5rem)");

  useScrollLock(mobileFilterOpen || mobileSortOpen);

  // Dynamically fit desktop sidebar within visible viewport even at scroll top
  useEffect(() => {
    let rafId = 0;
    const updateSidebarHeight = () => {
      if (!sidebarRef.current || window.innerWidth < 1024) return;
      const top = Math.max(112, sidebarRef.current.getBoundingClientRect().top);
      const available = Math.max(260, Math.floor(window.innerHeight - top - 16));
      setSidebarMaxHeight(`${available}px`);
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateSidebarHeight);
    };

    updateSidebarHeight();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(target)) {
        setSortDropdownOpen(false);
      }
      if (pageSizeDropdownRef.current && !pageSizeDropdownRef.current.contains(target)) {
        setPageSizeDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    if (isInternalChangeRef.current) {
      isInternalChangeRef.current = false;
      return;
    }

    const cat = searchParams.get("category") || "";
    const s = searchParams.get("search") || "";
    const sb = searchParams.get("sort_by") || "created_at";
    const so = searchParams.get("sort_order") || "desc";
    const sp = searchParams.get("isSpecial") === "true";
    const bs = searchParams.get("isBestSeller") === "true";
    const mn = parsePriceInput(searchParams.get("minPrice"));
    const mx = parsePriceInput(searchParams.get("maxPrice"));
    const p = searchParams.get("page") ? Math.max(1, Number(searchParams.get("page"))) : 1;

    if (cat !== selectedCategory) setSelectedCategory(cat);
    if (s !== searchTerm) {
      setSearchTerm(s);
      setSearchInputVal(s);
      setSearchQuery(s);
    }
    if (sb !== sortBy) setSortBy(sb);
    if (so !== sortOrder) setSortOrder(so);
    if (sp !== isSpecial) setIsSpecial(sp);
    if (bs !== isBestSeller) setIsBestSeller(bs);
    if (mn !== minPrice) {
      setMinPrice(mn);
      setMinPriceInput(mn !== undefined ? formatPriceInput(mn) : "");
    }
    if (mx !== maxPrice) {
      setMaxPrice(mx);
      setMaxPriceInput(mx !== undefined ? formatPriceInput(mx) : "");
    }
    if (p !== currentPage) setCurrentPage(p);
  }, [searchParams, setSearchQuery]);

  useEffect(() => {
    return () => {
      setSearchQuery("");
    };
  }, [setSearchQuery]);

  useEffect(() => {
    const trimmed = searchInputVal.trim();
    if (trimmed === searchTerm) return;

    const timer = setTimeout(() => {
      isInternalChangeRef.current = true;
      setSearchTerm(trimmed);
      setSearchQuery(trimmed);
      setCurrentPage(1);
      updateUrlParams({
        search: trimmed || null,
        page: "1",
      });
    }, 450);

    return () => clearTimeout(timer);
  }, [searchInputVal, searchTerm, setSearchQuery]);

  useEffect(() => {
    const handlePopState = () => {
      const sp = new URLSearchParams(window.location.search);
      const cat = sp.get("category") || "";
      const s = sp.get("search") || "";
      const sb = sp.get("sort_by") || "created_at";
      const so = sp.get("sort_order") || "desc";
      const spSpecial = sp.get("isSpecial") === "true";
      const spBest = sp.get("isBestSeller") === "true";
      const mn = parsePriceInput(sp.get("minPrice"));
      const mx = parsePriceInput(sp.get("maxPrice"));
      const p = sp.get("page") ? Math.max(1, Number(sp.get("page"))) : 1;

      setSelectedCategory(cat);
      setSearchTerm(s);
      setSearchInputVal(s);
      setSearchQuery(s);
      setSortBy(sb);
      setSortOrder(so);
      setIsSpecial(spSpecial);
      setIsBestSeller(spBest);
      setMinPrice(mn);
      setMaxPrice(mx);
      setMinPriceInput(mn !== undefined ? formatPriceInput(mn) : "");
      setMaxPriceInput(mx !== undefined ? formatPriceInput(mx) : "");
      setCurrentPage(p);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [setSearchQuery]);

  const updateUrlParams = (newParams: Record<string, string | null | undefined>) => {
    const params = new URLSearchParams(
      typeof window !== "undefined" ? window.location.search : searchParams.toString(),
    );
    Object.entries(newParams).forEach(([key, val]) => {
      if (val === null || val === undefined || val === "" || val === "false") {
        params.delete(key);
      } else {
        params.set(key, val);
      }
    });

    const newQuery = params.toString();
    const targetUrl = newQuery ? `/products?${newQuery}` : "/products";
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", targetUrl);
    }
    router.replace(targetUrl, { scroll: false });
  };

  const handleCategorySelect = (categoryVal: string) => {
    isInternalChangeRef.current = true;
    setSelectedCategory(categoryVal);
    setCurrentPage(1);
    updateUrlParams({
      category: categoryVal || null,
      page: "1",
    });
  };

  const handleSortChange = (newSortBy: string, newSortOrder: string) => {
    isInternalChangeRef.current = true;
    setSortBy(newSortBy);
    setSortOrder(newSortOrder);
    setCurrentPage(1);
    setSortDropdownOpen(false);
    setMobileSortOpen(false);
    updateUrlParams({
      sort_by: newSortBy,
      sort_order: newSortOrder,
      page: "1",
    });
  };

  const handleSpecialToggle = () => {
    isInternalChangeRef.current = true;
    const nextVal = !isSpecial;
    setIsSpecial(nextVal);
    setCurrentPage(1);
    updateUrlParams({
      isSpecial: nextVal ? "true" : null,
      page: "1",
    });
  };

  const handleBestSellerToggle = () => {
    isInternalChangeRef.current = true;
    const nextVal = !isBestSeller;
    setIsBestSeller(nextVal);
    setCurrentPage(1);
    updateUrlParams({
      isBestSeller: nextVal ? "true" : null,
      page: "1",
    });
  };

  const handleApplyPriceFilter = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    isInternalChangeRef.current = true;
    let min = parsePriceInput(minPriceInput);
    let max = parsePriceInput(maxPriceInput);

    if (min !== undefined && max !== undefined && min > max) {
      const temp = min;
      min = max;
      max = temp;
    }

    setMinPrice(min);
    setMaxPrice(max);
    setMinPriceInput(min !== undefined ? formatPriceInput(min) : "");
    setMaxPriceInput(max !== undefined ? formatPriceInput(max) : "");
    setCurrentPage(1);
    updateUrlParams({
      minPrice: min !== undefined ? String(min) : null,
      maxPrice: max !== undefined ? String(max) : null,
      page: "1",
    });
  };

  const handleClearPriceFilter = () => {
    isInternalChangeRef.current = true;
    setMinPrice(undefined);
    setMaxPrice(undefined);
    setMinPriceInput("");
    setMaxPriceInput("");
    setCurrentPage(1);
    updateUrlParams({
      minPrice: null,
      maxPrice: null,
      page: "1",
    });
  };

  const handlePresetClick = (presetMin?: number, presetMax?: number) => {
    isInternalChangeRef.current = true;
    setMinPrice(presetMin);
    setMaxPrice(presetMax);
    setMinPriceInput(presetMin !== undefined ? formatPriceInput(presetMin) : "");
    setMaxPriceInput(presetMax !== undefined ? formatPriceInput(presetMax) : "");
    setCurrentPage(1);
    updateUrlParams({
      minPrice: presetMin !== undefined ? String(presetMin) : null,
      maxPrice: presetMax !== undefined ? String(presetMax) : null,
      page: "1",
    });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    isInternalChangeRef.current = true;
    const trimmed = searchInputVal.trim();
    setSearchTerm(trimmed);
    setSearchQuery(trimmed);
    setCurrentPage(1);
    updateUrlParams({
      search: trimmed || null,
      page: "1",
    });
  };

  const handleClearSearch = () => {
    isInternalChangeRef.current = true;
    setSearchTerm("");
    setSearchInputVal("");
    setSearchQuery("");
    setCurrentPage(1);
    updateUrlParams({
      search: null,
      page: "1",
    });
  };

  const handleResetAllFilters = () => {
    isInternalChangeRef.current = true;
    setSelectedCategory("");
    setSearchTerm("");
    setSearchInputVal("");
    setSearchQuery("");
    setIsSpecial(false);
    setIsBestSeller(false);
    setMinPrice(undefined);
    setMaxPrice(undefined);
    setMinPriceInput("");
    setMaxPriceInput("");
    setCurrentPage(1);
    setSortBy("created_at");
    setSortOrder("desc");
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", "/products");
    }
    router.replace("/products", { scroll: false });
  };

  const handlePageChange = (newPage: number) => {
    isInternalChangeRef.current = true;
    setCurrentPage(newPage);
    updateUrlParams({ page: String(newPage) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePageSizeChange = (newSize: number) => {
    isInternalChangeRef.current = true;
    setPageSize(newSize);
    setCurrentPage(1);
    setPageSizeDropdownOpen(false);
    updateUrlParams({
      limit: newSize === 12 ? null : String(newSize),
      page: "1",
    });
  };

  // Dual range slider values
  const sliderMinVal = Math.min(
    Math.max(parsePriceInput(minPriceInput) ?? SLIDER_MIN, SLIDER_MIN),
    SLIDER_MAX - SLIDER_STEP,
  );
  const sliderMaxVal = Math.max(
    Math.min(parsePriceInput(maxPriceInput) ?? SLIDER_MAX, SLIDER_MAX),
    sliderMinVal + SLIDER_STEP,
  );
  const minPercent = ((sliderMinVal - SLIDER_MIN) / (SLIDER_MAX - SLIDER_MIN)) * 100;
  const maxPercent = ((sliderMaxVal - SLIDER_MIN) / (SLIDER_MAX - SLIDER_MIN)) * 100;

  const handleSliderMinChange = (val: number) => {
    const clamped = Math.min(val, sliderMaxVal - SLIDER_STEP);
    setMinPriceInput(clamped > SLIDER_MIN ? formatPriceInput(clamped) : "");
  };

  const handleSliderMaxChange = (val: number) => {
    const clamped = Math.max(val, sliderMinVal + SLIDER_STEP);
    setMaxPriceInput(clamped < SLIDER_MAX ? formatPriceInput(clamped) : "");
  };

  const queryParams: ProductsQueryParams = useMemo(() => {
    const params: ProductsQueryParams = {
      page: currentPage,
      limit: pageSize,
      sort_by: sortBy,
      sort_order: sortOrder,
    };
    if (selectedCategory) params.category = selectedCategory;
    if (searchTerm) params.search = searchTerm;
    if (isSpecial) params.isSpecial = true;
    if (isBestSeller) params.isBestSeller = true;
    if (minPrice !== undefined) params.minPrice = minPrice;
    if (maxPrice !== undefined) params.maxPrice = maxPrice;
    return params;
  }, [
    currentPage,
    pageSize,
    sortBy,
    sortOrder,
    selectedCategory,
    searchTerm,
    isSpecial,
    isBestSeller,
    minPrice,
    maxPrice,
  ]);

  const isInitialDataValid = useMemo(() => {
    if (!initialData) return false;
    if (pageSize !== 12) return false;

    const rawSearch = initialSearchParams?.search;
    const initSearch =
      typeof rawSearch === "string"
        ? rawSearch.trim()
        : Array.isArray(rawSearch)
          ? rawSearch[0]?.trim() || ""
          : initialSearch;

    const rawCategory = initialSearchParams?.category;
    const initCategory =
      typeof rawCategory === "string"
        ? rawCategory
        : Array.isArray(rawCategory)
          ? rawCategory[0] || ""
          : initialCategory;

    const rawPage = initialSearchParams?.page;
    const initPage = typeof rawPage === "string" ? Math.max(1, Number(rawPage)) : initialPage;

    const rawSortBy = initialSearchParams?.sort_by;
    const initSortBy = typeof rawSortBy === "string" ? rawSortBy : initialSortBy;

    const rawSortOrder = initialSearchParams?.sort_order;
    const initSortOrder = typeof rawSortOrder === "string" ? rawSortOrder : initialSortOrder;

    const initSpecial =
      initialSearchParams?.isSpecial !== undefined
        ? initialSearchParams.isSpecial === "true"
        : initialSpecial;
    const initBestSeller =
      initialSearchParams?.isBestSeller !== undefined
        ? initialSearchParams.isBestSeller === "true"
        : initialBestSeller;

    const initMinPrice =
      initialSearchParams?.minPrice !== undefined
        ? parsePriceInput(
            Array.isArray(initialSearchParams.minPrice)
              ? initialSearchParams.minPrice[0]
              : initialSearchParams.minPrice,
          )
        : initialMinPrice;

    const initMaxPrice =
      initialSearchParams?.maxPrice !== undefined
        ? parsePriceInput(
            Array.isArray(initialSearchParams.maxPrice)
              ? initialSearchParams.maxPrice[0]
              : initialSearchParams.maxPrice,
          )
        : initialMaxPrice;

    return (
      (queryParams.search || "") === (initSearch || "") &&
      (queryParams.category || "") === (initCategory || "") &&
      queryParams.page === initPage &&
      queryParams.sort_by === initSortBy &&
      queryParams.sort_order === initSortOrder &&
      Boolean(queryParams.isSpecial) === Boolean(initSpecial) &&
      Boolean(queryParams.isBestSeller) === Boolean(initBestSeller) &&
      queryParams.minPrice === initMinPrice &&
      queryParams.maxPrice === initMaxPrice
    );
  }, [
    queryParams,
    pageSize,
    initialData,
    initialSearchParams,
    initialCategory,
    initialSearch,
    initialPage,
    initialSortBy,
    initialSortOrder,
    initialSpecial,
    initialBestSeller,
    initialMinPrice,
    initialMaxPrice,
  ]);

  const { data, isLoading, isError, refetch } = useProducts(
    queryParams,
    isInitialDataValid && initialData ? { initialData } : undefined,
  );

  const products = data?.items || [];
  const totalCount = data?.total || 0;
  const totalPages = data?.total_pages || 1;

  const currentSortLabel = useMemo(() => {
    const found = SORT_OPTIONS.find(
      (opt) => opt.sort_by === sortBy && opt.sort_order === sortOrder,
    );
    return found?.label || "جدیدترین";
  }, [sortBy, sortOrder]);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (selectedCategory) count++;
    if (searchTerm) count++;
    if (isSpecial) count++;
    if (isBestSeller) count++;
    if (minPrice !== undefined || maxPrice !== undefined) count++;
    return count;
  }, [selectedCategory, searchTerm, isSpecial, isBestSeller, minPrice, maxPrice]);

  const visiblePages = useMemo(() => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const start = Math.max(1, Math.min(currentPage - 2, totalPages - 4));
    return Array.from({ length: 5 }, (_, i) => start + i);
  }, [totalPages, currentPage]);

  const pageTitle = isSpecial
    ? "پیشنهادات شگفت‌انگیز"
    : searchTerm
      ? `نتایج جستجو برای «${searchTerm}»`
      : "گالری محصولات";

  const pageSubtitle = isSpecial
    ? "مجموعه برگزیده آثار هنری و دکوراتیو با تخفیف‌های ویژه آرتیسا"
    : searchTerm
      ? `نمایش آثاری که با عبارت «${searchTerm}» مطابقت دارند`
      : "مجموعه کامل آثار هنری، تابلوهای نقاشی و دکوراسیون خاص";

  return (
    <div
      className="relative w-full min-h-screen bg-background overflow-x-clip pb-24 md:pb-12"
      dir="rtl"
    >
      {/* ═══════════════════════════════════════════════════════════════════
          BONE / IVORY HERO HEADER + HORIZONTAL CATEGORY STRIP (FULL-WIDTH)
         ═══════════════════════════════════════════════════════════════════ */}
      <header className="relative w-full bg-[#F1EDE7]/80 dark:bg-card/60 border-b border-border/80 pt-6 pb-5 sm:py-7 overflow-hidden">
        {/* Nano Banana Watercolor Olive Leaves — Top-Left on Desktop, Top-Right on Mobile */}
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

        {/* Inner constrained container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ─── Desktop Header (lg+) ─── */}
        <div className="hidden lg:block">
          <nav aria-label="راهنمای مسیر" className="text-xs text-muted-foreground mb-3">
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
              <li className="font-bold text-foreground">
                {selectedCategory ? (
                  <button
                    type="button"
                    onClick={() => handleCategorySelect("")}
                    className="hover:text-primary transition-colors cursor-pointer"
                  >
                    محصولات
                  </button>
                ) : (
                  "محصولات"
                )}
              </li>
              {selectedCategory && (
                <>
                  <li className="opacity-50">
                    <ChevronLeft className="size-3.5" />
                  </li>
                  <li className="font-bold text-primary">{selectedCategory}</li>
                </>
              )}
            </ol>
          </nav>

          <div className="mb-6">
            <h1 className="text-[28px] font-black text-heading tracking-tight">
              {pageTitle}
            </h1>
            <p className="text-[13px] text-muted-foreground mt-1.5 font-medium">
              {pageSubtitle}
            </p>
          </div>

          {/* Horizontal Category Pills */}
          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-0.5">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.value;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategorySelect(cat.value)}
                  className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 ${
                    isSelected
                      ? "bg-primary text-primary-foreground shadow-[0_6px_18px_rgba(184,147,78,0.28)]"
                      : "bg-card text-foreground border border-border/85 hover:border-primary/60 hover:text-primary shadow-2xs"
                  }`}
                >
                  <Icon className="size-4 shrink-0" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ─── Mobile / Responsive Header (< lg) ─── */}
        <div className="lg:hidden space-y-3.5">
          {/* Centered Title & Subtitle */}
          <div className="text-center px-2">
            <h1 className="text-[22px] font-black text-heading tracking-tight">
              {pageTitle}
            </h1>
            <p className="text-[11px] text-muted-foreground mt-1 font-medium leading-relaxed">
              {pageSubtitle}
            </p>
          </div>

          {/* Rounded Search Bar */}
          <form onSubmit={handleSearchSubmit} className="relative">
            {isLoading && searchInputVal.trim() ? (
              <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 size-4 text-primary animate-spin pointer-events-none" />
            ) : (
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            )}
            <Input
              id="products-search-input-mobile"
              name="search"
              type="text"
              placeholder="جستجو در محصولات..."
              value={searchInputVal}
              onChange={(e) => {
                isInternalChangeRef.current = true;
                setSearchInputVal(e.target.value);
              }}
              autoComplete="off"
              className="pr-11 pl-10 h-11 text-xs rounded-2xl bg-card border-border/85 shadow-2xs"
            />
            {searchInputVal && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground cursor-pointer"
                aria-label="پاک کردن جستجو"
              >
                <X className="size-3.5" />
              </button>
            )}
          </form>

          {/* Filter & Sort Bar — Directly Below Search Input */}
          <div className="grid grid-cols-2 rounded-2xl bg-card border border-border/85 shadow-2xs overflow-hidden divide-x divide-x-reverse divide-border/75">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="flex items-center justify-center gap-2 h-11 px-3 text-xs font-bold text-foreground active:bg-muted/60 transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="size-4 text-primary shrink-0" />
              <span>فیلترها</span>
              {activeFiltersCount > 0 && (
                <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-black text-primary-foreground">
                  {toPersianDigits(activeFiltersCount)}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileSortOpen(true)}
              className="flex items-center justify-center gap-2 h-11 px-3 text-xs font-bold text-foreground active:bg-muted/60 transition-colors cursor-pointer"
            >
              <ArrowUpDown className="size-4 text-primary shrink-0" />
              <span className="truncate">{currentSortLabel}</span>
            </button>
          </div>

          {/* Horizontal Tall Category Cards */}
          <div className="flex items-stretch gap-2.5 overflow-x-auto no-scrollbar pt-0.5 pb-1 -mx-1 px-1">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.value;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategorySelect(cat.value)}
                  className={`flex flex-col items-center justify-center gap-2 min-w-[76px] min-h-[80px] px-2.5 py-2.5 rounded-[18px] text-[11px] font-bold transition-all duration-200 cursor-pointer shrink-0 ${
                    isSelected
                      ? "bg-primary text-primary-foreground shadow-[0_6px_16px_rgba(184,147,78,0.28)]"
                      : "bg-card text-foreground border border-border/80 hover:border-primary/60"
                  }`}
                >
                  <Icon className="size-5 shrink-0" />
                  <span className="leading-tight text-center whitespace-nowrap">
                    {cat.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        </div>
      </header>

      {/* ═══════════════════════════════════════════════════════════════════
          MAIN GALLERY BODY: SIDEBAR (RIGHT) + GRID (LEFT)
         ═══════════════════════════════════════════════════════════════════ */}
      <div className="relative w-full">
        {/* Subtle Nano Banana Watercolor Leaf at Bottom-Right Corner on Desktop */}
        <img
          src="/images/botanical-corner.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden lg:block absolute -bottom-6 -right-4 w-52 h-52 object-contain mix-blend-multiply opacity-50 dark:opacity-15 -scale-x-100"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-7 flex flex-col lg:flex-row gap-6 items-start">
          {/* ─── Desktop Filter Sidebar (Right in RTL) ─── */}
          <aside
            ref={sidebarRef}
            id="products-filter-sidebar"
            aria-label="فیلترهای محصولات"
            style={{ maxHeight: sidebarMaxHeight }}
            className="hidden lg:block w-[264px] shrink-0 sticky top-28 z-20 overflow-y-auto overscroll-contain bg-card border border-border/80 rounded-[24px] p-4 shadow-[0_4px_20px_rgba(42,35,28,0.04)] space-y-4 [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border/80 hover:[&::-webkit-scrollbar-thumb]:bg-muted-foreground/40"
          >
            {/* Sidebar Header */}
            <div className="flex items-center justify-between pb-3.5 border-b border-border/70">
              <div className="flex items-center gap-2 font-black text-[15px] text-heading">
                <SlidersHorizontal className="size-4 text-primary" />
                <span>فیلترها</span>
              </div>
              {activeFiltersCount > 0 && (
                <button
                  type="button"
                  onClick={handleResetAllFilters}
                  className="flex items-center gap-1 text-[11px] font-bold text-destructive hover:opacity-80 transition-opacity cursor-pointer"
                >
                  <RotateCcw className="size-3" />
                  <span>حذف همه</span>
                </button>
              )}
            </div>

            {/* Collapsible Categories */}
            <div>
              <button
                type="button"
                onClick={() => setCategoriesOpen((prev) => !prev)}
                className="w-full flex items-center justify-between text-xs font-extrabold text-heading mb-3 cursor-pointer"
              >
                <span>دسته‌بندی‌ها</span>
                <ChevronDown
                  className={`size-4 text-muted-foreground transition-transform duration-200 ${
                    categoriesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {categoriesOpen && (
                <div className="flex flex-col gap-1">
                  {CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    const isSelected = selectedCategory === cat.value;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleCategorySelect(cat.value)}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                          isSelected
                            ? "bg-primary text-primary-foreground font-bold shadow-[0_4px_12px_rgba(184,147,78,0.26)]"
                            : "text-foreground/85 hover:bg-muted/70"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="size-4 shrink-0" />
                          <span>{cat.label}</span>
                        </span>
                        {isSelected && <Check className="size-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="h-px bg-border/70" />

            {/* Price Range Filter with Dual-Thumb Gold Slider */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-extrabold text-heading">
                  محدوده قیمت (تومان)
                </span>
                {(minPrice !== undefined || maxPrice !== undefined) && (
                  <button
                    type="button"
                    onClick={handleClearPriceFilter}
                    className="text-[10px] text-destructive hover:underline font-bold cursor-pointer"
                  >
                    حذف
                  </button>
                )}
              </div>

              <div className="relative h-6 flex items-center mb-3.5" dir="ltr">
                <div className="w-full h-1.5 rounded-full bg-muted relative overflow-hidden">
                  <div
                    className="absolute top-0 bottom-0 bg-primary rounded-full"
                    style={{
                      left: `${minPercent}%`,
                      right: `${100 - maxPercent}%`,
                    }}
                  />
                </div>
                <input
                  type="range"
                  aria-label="حداقل قیمت"
                  min={SLIDER_MIN}
                  max={SLIDER_MAX}
                  step={SLIDER_STEP}
                  value={sliderMinVal}
                  onChange={(e) => handleSliderMinChange(Number(e.target.value))}
                  className="artisa-range-thumb absolute inset-0 w-full appearance-none bg-transparent pointer-events-none"
                />
                <input
                  type="range"
                  aria-label="حداکثر قیمت"
                  min={SLIDER_MIN}
                  max={SLIDER_MAX}
                  step={SLIDER_STEP}
                  value={sliderMaxVal}
                  onChange={(e) => handleSliderMaxChange(Number(e.target.value))}
                  className="artisa-range-thumb absolute inset-0 w-full appearance-none bg-transparent pointer-events-none"
                />
              </div>

              <form onSubmit={handleApplyPriceFilter} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    type="text"
                    inputMode="numeric"
                    placeholder="۵۰۰,۰۰۰"
                    aria-label="حداقل قیمت به تومان"
                    value={minPriceInput}
                    onChange={(e) => {
                      const num = parsePriceInput(e.target.value);
                      setMinPriceInput(num !== undefined ? formatPriceInput(num) : "");
                    }}
                    className="h-9 text-xs text-center rounded-xl bg-background/70 border-border/80 px-2"
                  />
                  <Input
                    type="text"
                    inputMode="numeric"
                    placeholder="۵,۰۰۰,۰۰۰"
                    aria-label="حداکثر قیمت به تومان"
                    value={maxPriceInput}
                    onChange={(e) => {
                      const num = parsePriceInput(e.target.value);
                      setMaxPriceInput(num !== undefined ? formatPriceInput(num) : "");
                    }}
                    className="h-9 text-xs text-center rounded-xl bg-background/70 border-border/80 px-2"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-10 rounded-xl bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-bold shadow-[0_4px_12px_rgba(184,147,78,0.22)] transition-all active:scale-[0.98] cursor-pointer"
                >
                  اعمال فیلتر
                </button>
              </form>
            </div>

            <div className="h-px bg-border/70" />

            {/* Subtle Quick Toggles */}
            <div className="space-y-2">
              <label
                className={`flex items-center justify-between px-3 py-2 rounded-xl border transition-all cursor-pointer select-none ${
                  isSpecial
                    ? "border-primary/50 bg-primary/10 text-primary"
                    : "border-border/70 hover:border-border text-foreground/85"
                }`}
              >
                <span className="flex items-center gap-2 text-xs font-semibold">
                  <Tag className="size-3.5 text-primary" />
                  <span>فقط تخفیف‌دار</span>
                </span>
                <input
                  type="checkbox"
                  checked={isSpecial}
                  onChange={handleSpecialToggle}
                  className="size-4 accent-primary rounded cursor-pointer"
                />
              </label>

              <label
                className={`flex items-center justify-between px-3 py-2 rounded-xl border transition-all cursor-pointer select-none ${
                  isBestSeller
                    ? "border-primary/50 bg-primary/10 text-primary"
                    : "border-border/70 hover:border-border text-foreground/85"
                }`}
              >
                <span className="flex items-center gap-2 text-xs font-semibold">
                  <BestSellersIcon className="size-3.5 text-[#B5485D] dark:text-rose-400" />
                  <span>پرفروش‌ترین آثار</span>
                </span>
                <input
                  type="checkbox"
                  checked={isBestSeller}
                  onChange={handleBestSellerToggle}
                  className="size-4 accent-primary rounded cursor-pointer"
                />
              </label>
            </div>
          </aside>

          {/* ─── Main Products Column (Left in RTL) ─── */}
          <div className="flex-1 min-w-0 w-full">
            {/* Desktop Clean Toolbar: Sort Dropdown */}
            <div className="hidden lg:flex items-center justify-between gap-4 mb-5">
              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2.5" ref={sortDropdownRef}>
                <span className="text-xs font-bold text-muted-foreground whitespace-nowrap">
                  مرتب‌سازی بر اساس:
                </span>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setSortDropdownOpen((prev) => !prev)}
                    className="inline-flex items-center justify-between gap-3 h-10 min-w-[144px] px-4 rounded-full bg-card border border-border/85 text-xs font-bold text-foreground shadow-2xs hover:border-primary/60 transition-colors cursor-pointer"
                  >
                    <span>{currentSortLabel}</span>
                    <ChevronDown
                      className={`size-3.5 text-muted-foreground transition-transform duration-200 ${
                        sortDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {sortDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-44 rounded-2xl border border-border/85 bg-popover p-1.5 shadow-lg z-30">
                      {SORT_OPTIONS.map((opt) => {
                        const isActive =
                          sortBy === opt.sort_by && sortOrder === opt.sort_order;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleSortChange(opt.sort_by, opt.sort_order)}
                            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                              isActive
                                ? "bg-primary/15 text-primary font-bold"
                                : "text-foreground/85 hover:bg-muted/70"
                            }`}
                          >
                            <span>{opt.label}</span>
                            {isActive && <Check className="size-3.5" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Active Filter Chips */}
            {activeFiltersCount > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="text-[11px] text-muted-foreground font-bold">
                  فیلترهای فعال:
                </span>

                {selectedCategory && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-primary/15 text-primary border border-primary/25">
                    <span>{selectedCategory}</span>
                    <button
                      type="button"
                      onClick={() => handleCategorySelect("")}
                      className="hover:text-destructive cursor-pointer p-0.5"
                      aria-label="حذف فیلتر دسته"
                    >
                      <X className="size-3" />
                    </button>
                  </span>
                )}

                {searchTerm && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-primary/15 text-primary border border-primary/25">
                    <span>«{searchTerm}»</span>
                    <button
                      type="button"
                      onClick={handleClearSearch}
                      className="hover:text-destructive cursor-pointer p-0.5"
                      aria-label="حذف فیلتر جستجو"
                    >
                      <X className="size-3" />
                    </button>
                  </span>
                )}

                {isSpecial && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                    <SpecialOfferBadgeIcon className="size-3.5" />
                    <span>تخفیف‌دار</span>
                    <button
                      type="button"
                      onClick={handleSpecialToggle}
                      className="hover:text-destructive cursor-pointer p-0.5"
                      aria-label="حذف فیلتر تخفیف‌دار"
                    >
                      <X className="size-3" />
                    </button>
                  </span>
                )}

                {isBestSeller && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20">
                    <BestSellersIcon className="size-3.5" />
                    <span>پرفروش‌ترین</span>
                    <button
                      type="button"
                      onClick={handleBestSellerToggle}
                      className="hover:text-destructive cursor-pointer p-0.5"
                      aria-label="حذف فیلتر پرفروش"
                    >
                      <X className="size-3" />
                    </button>
                  </span>
                )}

                {(minPrice !== undefined || maxPrice !== undefined) && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-card text-foreground border border-border">
                    <span>
                      قیمت:{" "}
                      {minPrice !== undefined ? minPrice.toLocaleString("fa-IR") : "۰"}{" "}
                      تا{" "}
                      {maxPrice !== undefined
                        ? `${maxPrice.toLocaleString("fa-IR")} تومان`
                        : "نامحدود"}
                    </span>
                    <button
                      type="button"
                      onClick={handleClearPriceFilter}
                      className="hover:text-destructive cursor-pointer p-0.5"
                      aria-label="حذف فیلتر قیمت"
                    >
                      <X className="size-3" />
                    </button>
                  </span>
                )}

                <button
                  type="button"
                  onClick={handleResetAllFilters}
                  className="text-[11px] font-bold text-destructive hover:underline cursor-pointer mr-1"
                >
                  پاکسازی همه
                </button>
              </div>
            )}

            {/* Products Grid / List */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="h-36 sm:h-80 rounded-[22px] bg-muted/50 animate-pulse border border-border/60"
                  />
                ))}
              </div>
            ) : isError ? (
              <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-border rounded-3xl p-8 bg-card">
                <p className="text-sm font-bold text-destructive mb-3">
                  خطا در دریافت لیست محصولات از سرور.
                </p>
                <Button
                  onClick={() => refetch()}
                  size="sm"
                  variant="outline"
                  className="rounded-full px-5 cursor-pointer"
                >
                  تلاش مجدد
                </Button>
              </div>
            ) : products.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                  {products.map((product) => (
                    <GalleryProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
                </div>

                {/* Bottom Footer Bar: Per-Page Selector + Circular Pagination */}
                <div className="mt-8 pt-5 border-t border-border/70 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="relative" ref={pageSizeDropdownRef}>
                    <button
                      type="button"
                      onClick={() => setPageSizeDropdownOpen((prev) => !prev)}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    >
                      <span>
                        نمایش {toPersianDigits(pageSize)} کالا در هر صفحه
                      </span>
                      <ChevronDown
                        className={`size-3.5 transition-transform duration-200 ${
                          pageSizeDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {pageSizeDropdownOpen && (
                      <div className="absolute right-0 bottom-full mb-2 w-40 rounded-2xl border border-border/85 bg-popover p-1.5 shadow-lg z-30">
                        {PAGE_SIZE_OPTIONS.map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() => handlePageSizeChange(size)}
                            className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                              pageSize === size
                                ? "bg-primary/15 text-primary font-bold"
                                : "text-foreground/85 hover:bg-muted/70"
                            }`}
                          >
                            <span>{toPersianDigits(size)} کالا</span>
                            {pageSize === size && <Check className="size-3.5" />}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {totalPages > 1 && (
                    <nav
                      aria-label="صفحه‌بندی محصولات"
                      className="flex items-center gap-1.5"
                    >
                      <button
                        type="button"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage <= 1}
                        aria-label="صفحه قبلی"
                        className="flex size-9 items-center justify-center rounded-full border border-border/85 bg-card text-foreground/80 hover:border-primary hover:text-primary disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                      >
                        <ChevronRight className="size-4" />
                      </button>

                      {visiblePages.map((pageNum) => {
                        const isCurrent = pageNum === currentPage;
                        return (
                          <button
                            key={pageNum}
                            type="button"
                            onClick={() => handlePageChange(pageNum)}
                            aria-current={isCurrent ? "page" : undefined}
                            className={`flex size-9 items-center justify-center rounded-full text-xs font-bold transition-all cursor-pointer ${
                              isCurrent
                                ? "bg-primary text-primary-foreground shadow-[0_3px_10px_rgba(184,147,78,0.28)]"
                                : "bg-card border border-border/80 text-foreground/80 hover:border-primary hover:text-primary"
                            }`}
                          >
                            {pageNum.toLocaleString("fa-IR")}
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage >= totalPages}
                        aria-label="صفحه بعدی"
                        className="flex size-9 items-center justify-center rounded-full border border-border/85 bg-card text-foreground/80 hover:border-primary hover:text-primary disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="size-4" />
                      </button>
                    </nav>
                  )}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-border rounded-3xl p-8 bg-card">
                <Package className="size-14 text-primary/40 mb-4 stroke-1" />
                <h3 className="text-base font-extrabold text-heading mb-1">
                  محصولی با این مشخصات یافت نشد
                </h3>
                <p className="text-xs text-muted-foreground max-w-sm mb-6">
                  می‌توانید فیلترها یا عبارت جستجوی خود را تغییر دهید تا نتایج بیشتری مشاهده نمایید.
                </p>
                {activeFiltersCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetAllFilters}
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-bold shadow-xs transition-all cursor-pointer"
                  >
                    <RotateCcw className="size-3.5" />
                    <span>حذف همه فیلترها</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          MOBILE SLIDE-UP FILTER SHEET
         ═══════════════════════════════════════════════════════════════════ */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-all duration-300 ${
          mobileFilterOpen
            ? "pointer-events-auto visible"
            : "pointer-events-none invisible"
        }`}
      >
        <div
          className={`fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity duration-300 ${
            mobileFilterOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileFilterOpen(false)}
          aria-hidden="true"
        />

        <div
          className={`fixed inset-x-0 bottom-0 max-h-[85vh] bg-background border-t border-border/80 rounded-t-[2rem] shadow-2xl flex flex-col z-10 overflow-hidden transition-transform duration-300 ease-out ${
            mobileFilterOpen ? "translate-y-0" : "translate-y-full"
          }`}
          dir="rtl"
        >
          <div
            className="pt-3 pb-1 flex justify-center cursor-pointer"
            onClick={() => setMobileFilterOpen(false)}
          >
            <div className="w-12 h-1.5 rounded-full bg-muted-foreground/30" />
          </div>

          <div className="flex items-center justify-between px-6 py-3 border-b border-border/70 shrink-0">
            <div className="flex items-center gap-2 font-black text-sm text-heading">
              <SlidersHorizontal className="size-4 text-primary" />
              <span>فیلتر آثار</span>
              {activeFiltersCount > 0 && (
                <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-black text-primary-foreground">
                  {toPersianDigits(activeFiltersCount)}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="p-1.5 rounded-full hover:bg-muted text-foreground transition-colors cursor-pointer"
              aria-label="بستن پنجره فیلترها"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6 [scrollbar-width:thin]">
            <div>
              <span className="text-xs font-extrabold text-heading mb-3 block">
                دسته‌بندی آثار
              </span>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  const isSelected = selectedCategory === cat.value;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategorySelect(cat.value)}
                      className={`flex items-center justify-between p-2.5 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                        isSelected
                          ? "bg-primary text-primary-foreground border-primary font-bold shadow-xs"
                          : "border-border/80 bg-card text-foreground"
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <Icon className="size-4 shrink-0" />
                        <span className="truncate">{cat.label}</span>
                      </span>
                      {isSelected && <Check className="size-3.5 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="h-px bg-border/70" />

            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-extrabold text-heading">
                  محدوده قیمت (تومان)
                </span>
                {(minPrice !== undefined || maxPrice !== undefined) && (
                  <button
                    type="button"
                    onClick={handleClearPriceFilter}
                    className="text-[10px] text-destructive hover:underline font-bold cursor-pointer"
                  >
                    حذف فیلتر قیمت
                  </button>
                )}
              </div>

              <div className="relative h-6 flex items-center mb-3" dir="ltr">
                <div className="w-full h-1.5 rounded-full bg-muted relative overflow-hidden">
                  <div
                    className="absolute top-0 bottom-0 bg-primary rounded-full"
                    style={{
                      left: `${minPercent}%`,
                      right: `${100 - maxPercent}%`,
                    }}
                  />
                </div>
                <input
                  type="range"
                  aria-label="حداقل قیمت"
                  min={SLIDER_MIN}
                  max={SLIDER_MAX}
                  step={SLIDER_STEP}
                  value={sliderMinVal}
                  onChange={(e) => handleSliderMinChange(Number(e.target.value))}
                  className="artisa-range-thumb absolute inset-0 w-full appearance-none bg-transparent pointer-events-none"
                />
                <input
                  type="range"
                  aria-label="حداکثر قیمت"
                  min={SLIDER_MIN}
                  max={SLIDER_MAX}
                  step={SLIDER_STEP}
                  value={sliderMaxVal}
                  onChange={(e) => handleSliderMaxChange(Number(e.target.value))}
                  className="artisa-range-thumb absolute inset-0 w-full appearance-none bg-transparent pointer-events-none"
                />
              </div>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {PRICE_PRESETS.map((p) => {
                  const isActive = minPrice === p.min && maxPrice === p.max;
                  return (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => handlePresetClick(p.min, p.max)}
                      className={`text-[10px] font-medium px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                        isActive
                          ? "bg-primary text-primary-foreground border-primary font-bold"
                          : "bg-card text-muted-foreground border-border/80"
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleApplyPriceFilter} className="space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <Input
                    type="text"
                    inputMode="numeric"
                    placeholder="از (۵۰۰,۰۰۰)"
                    value={minPriceInput}
                    onChange={(e) => {
                      const num = parsePriceInput(e.target.value);
                      setMinPriceInput(num !== undefined ? formatPriceInput(num) : "");
                    }}
                    className="h-9 text-xs text-center rounded-xl bg-card border-border/80"
                  />
                  <Input
                    type="text"
                    inputMode="numeric"
                    placeholder="تا (۵,۰۰۰,۰۰۰)"
                    value={maxPriceInput}
                    onChange={(e) => {
                      const num = parsePriceInput(e.target.value);
                      setMaxPriceInput(num !== undefined ? formatPriceInput(num) : "");
                    }}
                    className="h-9 text-xs text-center rounded-xl bg-card border-border/80"
                  />
                </div>
              </form>
            </div>

            <div className="h-px bg-border/70" />

            <div className="space-y-2.5">
              <span className="text-xs font-extrabold text-heading block">
                فیلترهای ویژه
              </span>

              <label
                className={`flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer ${
                  isSpecial
                    ? "border-primary/50 bg-primary/10 text-primary font-bold"
                    : "border-border/80 bg-card text-foreground"
                }`}
              >
                <span className="flex items-center gap-2 text-xs">
                  <Tag className="size-4 text-primary" />
                  <span>فقط پیشنهادات ویژه (تخفیف‌دار)</span>
                </span>
                <input
                  type="checkbox"
                  checked={isSpecial}
                  onChange={handleSpecialToggle}
                  className="size-4 accent-primary rounded cursor-pointer"
                />
              </label>

              <label
                className={`flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer ${
                  isBestSeller
                    ? "border-primary/50 bg-primary/10 text-primary font-bold"
                    : "border-border/80 bg-card text-foreground"
                }`}
              >
                <span className="flex items-center gap-2 text-xs">
                  <BestSellersIcon className="size-4 text-[#B5485D] dark:text-rose-400" />
                  <span>فقط پرفروش‌ترین آثار</span>
                </span>
                <input
                  type="checkbox"
                  checked={isBestSeller}
                  onChange={handleBestSellerToggle}
                  className="size-4 accent-primary rounded cursor-pointer"
                />
              </label>
            </div>
          </div>

          <div className="p-4 px-6 border-t border-border/80 bg-background/95 shrink-0 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                handleApplyPriceFilter();
                setMobileFilterOpen(false);
              }}
              className="flex-1 h-11 rounded-xl bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-bold shadow-xs cursor-pointer"
            >
              اعمال فیلتر ({totalCount > 0 ? `${totalCount.toLocaleString("fa-IR")} اثر` : "نتایج"})
            </button>
            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  handleResetAllFilters();
                  setMobileFilterOpen(false);
                }}
                className="h-11 px-4 rounded-xl border border-destructive/30 text-destructive text-xs font-bold hover:bg-destructive/10 cursor-pointer"
              >
                حذف همه
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          MOBILE SLIDE-UP SORT SHEET
         ═══════════════════════════════════════════════════════════════════ */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-all duration-300 ${
          mobileSortOpen
            ? "pointer-events-auto visible"
            : "pointer-events-none invisible"
        }`}
      >
        <div
          className={`fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity duration-300 ${
            mobileSortOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileSortOpen(false)}
          aria-hidden="true"
        />

        <div
          className={`fixed inset-x-0 bottom-0 bg-background border-t border-border/80 rounded-t-[2rem] shadow-2xl flex flex-col z-10 overflow-hidden transition-transform duration-300 ease-out pb-[calc(1rem+env(safe-area-inset-bottom))] ${
            mobileSortOpen ? "translate-y-0" : "translate-y-full"
          }`}
          dir="rtl"
        >
          <div
            className="pt-3 pb-1 flex justify-center cursor-pointer"
            onClick={() => setMobileSortOpen(false)}
          >
            <div className="w-12 h-1.5 rounded-full bg-muted-foreground/30" />
          </div>

          <div className="flex items-center justify-between px-6 py-3 border-b border-border/70">
            <div className="flex items-center gap-2 font-black text-sm text-heading">
              <ArrowUpDown className="size-4 text-primary" />
              <span>مرتب‌سازی بر اساس</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileSortOpen(false)}
              className="p-1.5 rounded-full hover:bg-muted text-foreground transition-colors cursor-pointer"
              aria-label="بستن"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="p-4 px-6 space-y-2">
            {SORT_OPTIONS.map((opt) => {
              const isActive =
                sortBy === opt.sort_by && sortOrder === opt.sort_order;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSortChange(opt.sort_by, opt.sort_order)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                    isActive
                      ? "bg-primary text-primary-foreground border-primary shadow-xs"
                      : "bg-card text-foreground border-border/80 hover:border-primary/50"
                  }`}
                >
                  <span>{opt.label}</span>
                  {isActive && <Check className="size-4" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
