"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import type { CartItem, Product } from "@/shared/types";
import { isProductOutOfStock } from "@/shared/utils";
import { showToast } from "@/shared/utils/toast";

interface CartContextType {
  cart: CartItem[];
  isCartLoaded: boolean;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQty: (productId: string, qty: number) => void;
  clearCart: () => void;
}

const defaultCartContext: CartContextType = {
  cart: [],
  isCartLoaded: false,
  addToCart: () => {},
  removeFromCart: () => {},
  updateCartQty: () => {},
  clearCart: () => {},
};

const CartContext = createContext<CartContextType>(defaultCartContext);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartLoaded, setIsCartLoaded] = useState(false);

  // Load Cart from LocalStorage on mount to prevent SSR hydration mismatch
  useEffect(() => {
    try {
      const saved = localStorage.getItem("artisa_cart");
      if (saved) {
        setCart(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
    setIsCartLoaded(true);
  }, []);

  // Save Cart to LocalStorage (only after initial load has finished)
  useEffect(() => {
    if (isCartLoaded && typeof window !== "undefined") {
      localStorage.setItem("artisa_cart", JSON.stringify(cart));
    }
  }, [cart, isCartLoaded]);

  const addToCart = useCallback((product: Product) => {
    if (isProductOutOfStock(product)) {
      showToast(`محصول «${product.name}» در حال حاضر ناموجود است`, "error");
      return;
    }

    let blockedByStock = false;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      const maxStock = typeof product.stock_quantity === "number" ? product.stock_quantity : undefined;
      if (existing) {
        if (maxStock !== undefined && existing.quantity >= maxStock) {
          blockedByStock = true;
          return prev;
        }
        return prev.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
                stock_quantity: maxStock ?? item.stock_quantity,
              }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          nameEn: product.nameEn || product.name,
          price: product.price,
          quantity: 1,
          image: product.image,
          stock_quantity: maxStock,
        },
      ];
    });

    if (blockedByStock) {
      showToast(`موجودی محصول «${product.name}» کافی نیست`, "error");
      return;
    }
    showToast(`${product.name} به سبد خرید اضافه شد`, "success");
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const updateCartQty = useCallback((productId: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    let blockedReason: string | null = null;
    setCart((prev) =>
      prev.map((item) => {
        if (item.id !== productId) return item;
        if (typeof item.stock_quantity === "number") {
          if (item.stock_quantity <= 0) {
            blockedReason = `محصول «${item.name}» در حال حاضر ناموجود است`;
            return item;
          }
          if (qty > item.stock_quantity) {
            blockedReason = `حداکثر موجودی قابل سفارش برای «${item.name}» برابر با ${item.stock_quantity.toLocaleString("fa-IR")} عدد است`;
            return { ...item, quantity: item.stock_quantity };
          }
        }
        return { ...item, quantity: qty };
      })
    );
    if (blockedReason) {
      showToast(blockedReason, "error");
    }
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    if (typeof window !== "undefined") {
      localStorage.removeItem("artisa_cart");
    }
  }, []);

  const value = useMemo<CartContextType>(
    () => ({
      cart,
      isCartLoaded,
      addToCart,
      removeFromCart,
      updateCartQty,
      clearCart,
    }),
    [cart, isCartLoaded, addToCart, removeFromCart, updateCartQty, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
