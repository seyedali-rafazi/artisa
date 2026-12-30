"use client";

import React from "react";
import QueryProvider from "@/core/providers/QueryProvider";
import { LanguageProvider } from "@/core/providers/LanguageProvider";
import { AuthProvider } from "@/core/providers/AuthProvider";
import { CartProvider } from "@/features/cart/context/CartContext";
import { WishlistProvider } from "@/features/wishlist/context/WishlistContext";
import { SearchProvider } from "@/core/providers/SearchContext";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <LanguageProvider>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <SearchProvider>{children}</SearchProvider>
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </LanguageProvider>
    </QueryProvider>
  );
}
