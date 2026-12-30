"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, BookOpen, ShoppingCart, User } from "lucide-react";
import { useLanguage } from "@/core/providers/LanguageProvider";
import { useSearch } from "@/core/providers/SearchContext";
import { useAuthContext } from "@/core/providers/AuthProvider";
import { useCart } from "@/features/cart/context/CartContext";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { setSearchQuery } = useSearch();
  const { user } = useAuthContext();
  const { cart } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navItems = [
    {
      href: "/products",
      label: t("products"),
      icon: LayoutGrid,
      isActive: pathname === "/products" || pathname.startsWith("/product/"),
    },
    {
      href: "/blog",
      label: t("blog"),
      icon: BookOpen,
      isActive: pathname === "/blog" || pathname.startsWith("/blog/"),
    },
    {
      href: "/",
      label: t("home"),
      icon: Home,
      isActive: pathname === "/",
      onClick: () => setSearchQuery(""),
    },
    {
      href: "/cart",
      label: t("cart"),
      icon: ShoppingCart,
      isActive: pathname === "/cart" || pathname === "/checkout",
      badge: mounted ? cartItemsCount : 0,
    },
    {
      href: user ? "/profile" : "/login",
      label: t("profile"),
      icon: User,
      isActive:
        pathname.startsWith("/profile") ||
        (!user && (pathname === "/login" || pathname === "/register")),
    },
  ];

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 px-2.5 pt-2 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pointer-events-none md:hidden"
      dir="rtl"
    >
      <nav
        aria-label="منوی اصلی موبایل"
        className="pointer-events-auto mx-auto max-w-lg rounded-[24px] border border-border/60 bg-card/95 backdrop-blur-md shadow-[0_6px_24px_rgba(0,0,0,0.07)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.35)]"
      >
        <ul className="grid grid-cols-5 items-center px-1.5 py-2.5">
          {navItems.map(({ href, label, icon: Icon, isActive, onClick, badge }) => (
            <li key={href} className="flex min-w-0 justify-center">
              <Link
                href={href}
                onClick={onClick}
                aria-current={isActive ? "page" : undefined}
                className={`flex w-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl py-1.5 px-1 transition-all duration-200 active:scale-95 ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="relative flex items-center justify-center">
                  <Icon
                    className="size-[22px] transition-transform duration-200"
                    strokeWidth={isActive ? 2 : 1.55}
                  />
                  {badge !== undefined && badge > 0 && (
                    <span className="absolute -top-1.5 -right-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold leading-none text-primary-foreground">
                      {badge}
                    </span>
                  )}
                </span>
                <span
                  className={`max-w-full truncate text-[11px] leading-tight whitespace-nowrap ${
                    isActive ? "font-bold" : "font-medium"
                  }`}
                >
                  {label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
