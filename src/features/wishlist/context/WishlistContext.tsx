"use client";

import React, { createContext, useContext, useCallback, useMemo } from "react";
import { useFavorites, useFavoriteIds, useToggleFavorite } from "@/features/wishlist/hooks/useFavorites";
import { useAuthContext } from "@/core/providers/AuthProvider";
import { showToast } from "@/shared/utils/toast";
import type { Product } from "@/shared/types";

interface WishlistContextType {
  wishlist: Product[];
  isFavorited: (productId: string) => boolean;
  toggleFavorite: (product: Product) => void;
  isFavoriteLoading: boolean;
}

const defaultWishlistContext: WishlistContextType = {
  wishlist: [],
  isFavorited: () => false,
  toggleFavorite: () => {},
  isFavoriteLoading: false,
};

const WishlistContext = createContext<WishlistContextType>(defaultWishlistContext);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { user, setShowLogin } = useAuthContext();
  const { data: backendFavoriteProducts = [] } = useFavorites();
  const { data: favoriteIds = [] } = useFavoriteIds();
  const toggleFavoriteMutation = useToggleFavorite();

  const isFavorited = useCallback(
    (productId: string): boolean => Boolean(user && favoriteIds.includes(productId)),
    [user, favoriteIds]
  );

  const toggleFavorite = useCallback(
    (product: Product) => {
      if (!user) {
        setShowLogin(true);
        showToast("برای افزودن به علاقه‌مندی‌ها ابتدا وارد حساب شوید", "info");
        return;
      }

      const currentlyFavorited = Boolean(favoriteIds.includes(product.id));

      toggleFavoriteMutation.mutate(
        { product, isFavorited: currentlyFavorited },
        {
          onSuccess: () => {
            if (currentlyFavorited) {
              showToast("محصول از علاقه‌مندی‌ها حذف شد", "info");
            } else {
              showToast("محصول به علاقه‌مندی‌ها اضافه شد", "success");
            }
          },
          onError: () => {
            showToast("خطا در به روزرسانی علاقه‌مندی‌ها", "error");
          },
        }
      );
    },
    [user, favoriteIds, toggleFavoriteMutation, setShowLogin]
  );

  const isFavoriteLoading = toggleFavoriteMutation.isPending;

  const value = useMemo<WishlistContextType>(
    () => ({
      wishlist: backendFavoriteProducts,
      isFavorited,
      toggleFavorite,
      isFavoriteLoading,
    }),
    [backendFavoriteProducts, isFavorited, toggleFavorite, isFavoriteLoading]
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
