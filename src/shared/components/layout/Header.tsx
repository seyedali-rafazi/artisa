"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/core/providers/LanguageProvider";
import { useCart } from "@/features/cart/context/CartContext";
import { useAuthContext } from "@/core/providers/AuthProvider";
import { useSearch } from "@/core/providers/SearchContext";
import {
  Search,
  ShoppingCart,
  User,
  ChevronDown,
  ChevronLeft,
  ShoppingBag,
  Heart,
  MapPin,
  LogOut,
  LayoutDashboard,
} from "lucide-react";
import dynamic from "next/dynamic";
const SearchModal = dynamic(() => import("./SearchModal"), { ssr: false });
import HeaderSearchBar from "./HeaderSearchBar";

const profileNavItems = [
  {
    tab: "profile",
    href: "/profile?tab=profile",
    label: "پروفایل کاربری",
    icon: User,
  },
  {
    tab: "orders",
    href: "/profile?tab=orders",
    label: "سفارش‌های من",
    icon: ShoppingBag,
  },
  {
    tab: "wishlist",
    href: "/profile?tab=wishlist",
    label: "علاقه‌مندی‌ها",
    icon: Heart,
  },
  {
    tab: "addresses",
    href: "/profile?tab=addresses",
    label: "آدرس‌های من",
    icon: MapPin,
  },
] as const;

export default function Header() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { cart } = useCart();
  const { user, logout } = useAuthContext();
  const { searchQuery, setSearchQuery } = useSearch();

  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [isDesktopSearchOpen, setIsDesktopSearchOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeProfileTab, setActiveProfileTab] = useState<string>("profile");

  useEffect(() => {
    setMounted(true);
    if (pathname.startsWith("/profile") && typeof window !== "undefined") {
      const tab =
        new URLSearchParams(window.location.search).get("tab") || "profile";
      setActiveProfileTab(tab);
    }
  }, [pathname]);

  const desktopProfileMenuRef = useRef<HTMLDivElement>(null);
  const mobileProfileMenuRef = useRef<HTMLDivElement>(null);
  const isOnProfile = pathname.startsWith("/profile");

  // Global search shortcut (Ctrl+K or /)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (
        ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") ||
        e.key === "/"
      ) {
        e.preventDefault();
        if (typeof window !== "undefined" && window.innerWidth < 768) {
          setIsMobileSearchOpen(true);
        } else {
          setIsDesktopSearchOpen(true);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const inDesktop = desktopProfileMenuRef.current?.contains(target);
      const inMobile = mobileProfileMenuRef.current?.contains(target);
      if (!inDesktop && !inMobile) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const role = (user?.role || "").toLowerCase();
  const isAdmin =
    !!user &&
    (role === "admin" ||
      role === "superadmin" ||
      role === "super_admin" ||
      role === "مدیر سیستم" ||
      role === "مدیر ارشد" ||
      (user as { is_superuser?: boolean })?.is_superuser === true);
  const isOnAdmin = pathname.startsWith("/admin");

  const categories = [
    { key: "categoryPainting", filter: "تابلو نقاشی" },
    { key: "categoryWallArt", filter: "لیپان آرت" },
    { key: "categoryModernArt", filter: "هنر مدرن" },
    { key: "categorySculpture", filter: "مجسمه و دکوری" },
    { key: "categoryFrame", filter: "قاب و فریم" },
    { key: "categoryGift", filter: "هدایای هنری" },
  ];

  const profileDropdown = user && profileMenuOpen && (
    <div
      className="absolute left-0 mt-2 w-60 rounded-2xl border border-border bg-popover p-2.5 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150"
      dir="rtl"
    >
      {/* User Info Header */}
      <div className="flex items-center gap-3 p-2.5 border-b border-border/60 mb-1 bg-muted/40 rounded-xl">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary text-sm font-extrabold">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-xs font-extrabold text-foreground truncate">
            {user.name}
          </span>
          <span className="text-[10px] text-muted-foreground truncate">
            {user.email}
          </span>
        </div>
      </div>

      {/* Nav Links */}
      <div className="flex flex-col gap-0.5 text-xs font-medium">
        {isAdmin && (
          <Link
            href="/admin/dashboard"
            onClick={() => setProfileMenuOpen(false)}
            className={`flex items-center gap-2.5 rounded-xl px-3 py-2 transition-colors ${
              isOnAdmin
                ? "bg-primary/15 text-primary font-bold"
                : "text-foreground hover:bg-muted hover:text-primary"
            }`}
            aria-current={isOnAdmin ? "page" : undefined}
          >
            <LayoutDashboard
              className={`size-4 ${isOnAdmin ? "text-primary" : "text-muted-foreground"}`}
            />
            <span>پنل مدیریت</span>
          </Link>
        )}
        {profileNavItems.map(({ tab, href, label, icon: Icon }) => {
          const isActive = activeProfileTab === tab;
          return (
            <Link
              key={tab}
              href={href}
              onClick={() => setProfileMenuOpen(false)}
              className={`flex items-center gap-2.5 rounded-xl px-3 py-2 transition-colors ${
                isActive
                  ? "bg-primary/15 text-primary font-bold"
                  : "text-foreground hover:bg-muted hover:text-primary"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon
                className={`size-4 ${isActive ? "text-primary" : "text-muted-foreground"}`}
              />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>

      {/* Logout Button */}
      <div className="border-t border-border/60 mt-1 pt-1">
        <button
          onClick={() => {
            logout();
            setProfileMenuOpen(false);
          }}
          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
        >
          <LogOut className="size-4" />
          <span>خروج از حساب</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/85 backdrop-blur-md">
        {/* Mobile Header */}
        <div
          className="flex items-center justify-between px-3.5 py-2 md:hidden"
          dir="rtl"
        >
          {/* Search Button (Right) */}
          <button
            type="button"
            onClick={() => setIsMobileSearchOpen(true)}
            className="flex size-9 items-center justify-center rounded-full border border-border/60 bg-card/90 text-foreground hover:border-primary/50 hover:text-primary active:scale-95 transition-all cursor-pointer"
            title="جستجو"
            aria-label="جستجو"
          >
            <Search className="size-[18px]" strokeWidth={1.65} />
          </button>

          {/* Circular Brand Logo (Center) */}
          <Link
            href="/"
            onClick={() => {
              setSearchQuery("");
            }}
            aria-label={t("brandName")}
            className="group flex items-center justify-center cursor-pointer"
          >
            <div className="relative size-9 rounded-full overflow-hidden bg-white border border-border/70 flex items-center justify-center p-0.5 ring-1 ring-primary/20 transition-transform group-hover:scale-105">
              <Image
                src="/logo.png"
                alt={t("brandName")}
                width={72}
                height={72}
                className="size-full object-cover rounded-full scale-110"
                priority
              />
            </div>
          </Link>

          {/* Profile / Login Button (Left) */}
          {user ? (
            <div className="relative" ref={mobileProfileMenuRef}>
              <button
                type="button"
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className={`flex size-9 items-center justify-center rounded-full border active:scale-95 transition-all cursor-pointer ${
                  isOnProfile || profileMenuOpen
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border/60 bg-card/90 text-foreground hover:border-primary/50 hover:text-primary"
                }`}
                title="پروفایل کاربری"
                aria-label="منوی پروفایل"
                aria-expanded={profileMenuOpen}
              >
                <User className="size-[18px]" strokeWidth={1.65} />
              </button>
              {profileDropdown}
            </div>
          ) : (
            <Link
              href="/login"
              className="flex size-9 items-center justify-center rounded-full border border-border/60 bg-card/90 text-foreground hover:border-primary/50 hover:text-primary active:scale-95 transition-all cursor-pointer"
              title={t("loginSignup")}
              aria-label={t("loginSignup")}
            >
              <User className="size-[18px]" strokeWidth={1.65} />
            </Link>
          )}
        </div>

        {/* Desktop Main Header Row */}
        <div className="relative hidden h-16 w-full items-center justify-between px-8 md:flex">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              onClick={() => {
                setSearchQuery("");
              }}
              className="flex cursor-pointer items-center gap-2.5 group"
            >
              <Image
                src="/logo.png"
                alt={t("brandName")}
                width={160}
                height={160}
                className="h-11 w-auto object-contain transition-transform group-hover:scale-105"
                priority
              />
              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-tight text-foreground group-hover:text-primary transition-colors leading-tight">
                  {t("brandName")}
                </span>
                <span className="text-[9px] text-muted-foreground leading-3">
                  {t("brandSubtitle")}
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Search bar — EXACT size and location with anchored suggestions dropdown */}
          <HeaderSearchBar
            isOpen={isDesktopSearchOpen}
            onOpen={() => setIsDesktopSearchOpen(true)}
            onClose={() => setIsDesktopSearchOpen(false)}
          />

          {/* Action icons (Cart, Profile Popup) */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Cart Button */}
            <Link
              href="/cart"
              className="relative flex size-9 items-center justify-center rounded-full hover:bg-muted/80 text-foreground transition-all cursor-pointer"
              title={t("cart")}
            >
              <ShoppingCart className="size-5" />
              {mounted && cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground animate-bounce">
                  {cartItemsCount}
                </span>
              )}
            </Link>

            {/* User Profile / Login Button */}
            {user ? (
              <div className="relative" ref={desktopProfileMenuRef}>
                <button
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-full border transition-all cursor-pointer ${
                    isOnProfile || profileMenuOpen
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-muted/20 text-foreground hover:border-primary hover:bg-primary/5"
                  }`}
                  title="پروفایل کاربری"
                  aria-label="منوی پروفایل"
                  aria-expanded={profileMenuOpen}
                >
                  <User className="size-5 text-primary" />
                  <ChevronDown
                    className={`size-3.5 text-muted-foreground transition-transform duration-200 ${profileMenuOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {/* Profile Popup Dropdown */}
                {profileDropdown}
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-1.5 rounded-full border border-border bg-muted/20 px-3.5 py-1.5 text-xs font-extrabold text-foreground hover:border-primary hover:bg-primary/5 hover:text-primary transition-all cursor-pointer shadow-sm"
                title={t("loginSignup")}
              >
                <User className="size-4 text-primary" />
                <span>{t("loginSignup")}</span>
              </Link>
            )}
          </div>
        </div>

        {/* Megamenu Navigation (Desktop) */}
        <nav className="hidden border-t border-border bg-background px-8 md:block">
          <div className="flex h-10 w-full items-center justify-between text-[13px] font-semibold">
            <div className="flex items-center gap-6">
              <Link
                href="/"
                onClick={() => {
                  setSearchQuery("");
                }}
                className={`cursor-pointer transition-colors py-1.5 ${pathname === "/" ? "text-primary font-bold" : "hover:text-primary"}`}
              >
                {t("home")}
              </Link>
              {/* Products dropdown */}
              <div className="group relative flex h-10 items-center">
                <Link
                  href="/products"
                  className={`flex items-center gap-1.5 py-1.5 cursor-pointer transition-colors ${
                    pathname === "/products"
                      ? "text-primary font-bold"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  <span>{t("products")}</span>
                  <ChevronDown className="size-4 text-muted-foreground transition-transform duration-200 group-hover:rotate-180 group-hover:text-primary" />
                </Link>

                {/* Dropdown panel on hover */}
                <div className="absolute top-10 right-0 z-50 hidden w-64 rounded-2xl border border-border bg-popover p-2.5 shadow-2xl group-hover:block left-auto animate-in fade-in zoom-in-95 duration-150">
                  <div className="flex flex-col gap-0.5">
                    <Link
                      href="/products"
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-start text-xs font-bold text-primary bg-primary/10 hover:bg-primary/20 transition-all mb-1"
                    >
                      <span>مشاهده همه محصولات</span>
                      <ChevronLeft className="size-3.5" />
                    </Link>
                    <div className="h-px bg-border/60 my-0.5" />
                    {categories.map((cat) => (
                      <Link
                        key={cat.key}
                        href={`/products?category=${encodeURIComponent(cat.filter)}`}
                        className="rounded-xl px-3 py-2 text-start text-xs font-medium text-foreground hover:bg-muted/80 hover:text-primary transition-all"
                      >
                        {t(cat.key)}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <Link
                href="/blog"
                className={`cursor-pointer transition-colors py-2 ${pathname === "/blog" ? "text-primary font-bold" : "hover:text-primary"}`}
              >
                {t("blog")}
              </Link>
              <Link
                href="/faq"
                className={`cursor-pointer transition-colors py-2 ${pathname === "/faq" ? "text-primary font-bold" : "hover:text-primary"}`}
              >
                {t("faqTitle")}
              </Link>
            </div>

            <div className="flex items-center gap-6 text-muted-foreground text-xs">
              <Link
                href="/about-us"
                className={`cursor-pointer transition-colors ${pathname === "/about-us" ? "text-primary font-bold" : "hover:text-primary"}`}
              >
                {t("aboutUs")}
              </Link>
              <Link
                href="/contact-us"
                className={`cursor-pointer transition-colors ${pathname === "/contact-us" ? "text-primary font-bold" : "hover:text-primary"}`}
              >
                {t("contactUs")}
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Digikala-Style Mobile Search Modal */}
      {isMobileSearchOpen && (
        <SearchModal
          isOpen={isMobileSearchOpen}
          onClose={() => {
            setIsMobileSearchOpen(false);
          }}
          initialQuery={searchQuery}
        />
      )}
    </>
  );
}
