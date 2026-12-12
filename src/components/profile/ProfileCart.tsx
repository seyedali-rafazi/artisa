"use client"

import React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useLanguage } from "../LanguageContext"
import { useApp } from "../AppContext"
import { Button } from "../ui/button"
import ProductImage from "../ui/ProductImage"
import { ShoppingBag, Trash2, Plus, Minus, AlertCircle } from "lucide-react"
import { useProductsStockCheck } from "@/hooks/useProducts"

export default function ProfileCart() {
  const router = useRouter()
  const { t } = useLanguage()
  const { cart, isCartLoaded, updateCartQty, removeFromCart, showToast } = useApp()
  const { data: stockMap, isLoading: isStockLoading } = useProductsStockCheck(
    cart.map((item) => item.id)
  )

  const getItemStockState = (item: (typeof cart)[number]) => {
    const info = stockMap?.[item.id]
    const liveStock = info ? info.stock_quantity : item.stock_quantity
    const isOutOfStock = info
      ? !info.in_stock || info.stock_quantity <= 0
      : typeof item.stock_quantity === "number" && item.stock_quantity <= 0
    const exceedsStock =
      !isOutOfStock && typeof liveStock === "number" && item.quantity > liveStock
    return { liveStock, isOutOfStock, exceedsStock }
  }

  const hasStockIssue = cart.some((item) => {
    const state = getItemStockState(item)
    return state.isOutOfStock || state.exceedsStock
  })

  const formatPrice = (amount: number) =>
    `${amount.toLocaleString("fa-IR")} تومان`

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)

  if (!isCartLoaded) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="size-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-12 text-center text-muted-foreground">
        <div className="flex size-14 items-center justify-center rounded-full bg-muted/40">
          <ShoppingBag className="size-8" />
        </div>
        <p className="text-xs font-semibold">{t("emptyCart")}</p>
        <Button size="sm" className="rounded-xl cursor-pointer mt-2">
          <Link href="/">{t("home")}</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {cart.map((item) => {
        const { liveStock, isOutOfStock, exceedsStock } = getItemStockState(item)
        const canIncrease =
          !isOutOfStock &&
          (typeof liveStock !== "number" || item.quantity < liveStock)

        return (
          <div
            key={item.id}
            className={`flex items-center gap-4 p-3 border rounded-2xl bg-background ${
              isOutOfStock || exceedsStock
                ? "border-destructive/40 bg-destructive/5"
                : "border-border/40"
            }`}
          >
            <div className="relative size-14 rounded-xl overflow-hidden bg-muted shrink-0">
              <ProductImage
                src={item.image}
                alt={item.name}
                fill
                sizes="56px"
                className={`w-full h-full object-cover ${
                  isOutOfStock ? "grayscale opacity-55" : ""
                }`}
              />
              {isOutOfStock && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                  <span className="px-1 py-0.5 rounded bg-neutral-900/90 text-white text-[9px] font-black">
                    ناموجود
                  </span>
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="text-xs font-extrabold text-foreground truncate">{item.name}</h3>
              {isOutOfStock ? (
                <span className="text-[11px] font-bold text-destructive">ناموجود</span>
              ) : (
                <>
                  <span className="text-xs font-black text-primary">{formatPrice(item.price)}</span>
                  {exceedsStock && typeof liveStock === "number" && (
                    <p className="text-[10px] font-bold text-destructive">
                      موجودی فعلی: {liveStock.toLocaleString("fa-IR")} عدد
                    </p>
                  )}
                </>
              )}
            </div>

            <div className="flex items-center border border-border/60 rounded-xl bg-muted/20 shrink-0">
              <button
                onClick={() => updateCartQty(item.id, item.quantity - 1)}
                className="p-1.5 hover:text-primary transition-colors cursor-pointer"
                aria-label="کاهش تعداد"
              >
                <Minus className="size-3" />
              </button>
              <span className="px-2 text-xs font-black">{item.quantity.toLocaleString("fa-IR")}</span>
              <button
                onClick={() => {
                  if (!canIncrease) {
                    showToast(
                      isOutOfStock
                        ? `محصول «${item.name}» ناموجود است`
                        : `حداکثر موجودی فعلی ${liveStock?.toLocaleString("fa-IR")} عدد است`,
                      "error"
                    )
                    return
                  }
                  updateCartQty(item.id, item.quantity + 1)
                }}
                disabled={!canIncrease}
                className={`p-1.5 transition-colors ${
                  canIncrease
                    ? "hover:text-primary cursor-pointer"
                    : "opacity-40 cursor-not-allowed"
                }`}
                aria-label="افزایش تعداد"
              >
                <Plus className="size-3" />
              </button>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="p-1.5 text-muted-foreground hover:text-destructive cursor-pointer transition-colors"
              aria-label="حذف"
            >
              <Trash2 className="size-4" />
            </button>
          </div>
        )
      })}

      {/* Summary */}
      <div className="flex items-center justify-between border-t border-border/40 pt-3">
        <span className="text-xs font-bold text-muted-foreground">{t("totalPrice")}</span>
        <span className="text-sm font-extrabold text-primary">{formatPrice(subtotal)}</span>
      </div>

      {hasStockIssue && (
        <div className="flex items-start gap-2 rounded-xl bg-destructive/10 border border-destructive/30 p-3 text-xs text-destructive font-semibold">
          <AlertCircle className="size-4 shrink-0 mt-0.5" />
          <span>برای ادامه به صفحه پرداخت، ابتدا محصولات ناموجود را از سبد خرید حذف کنید.</span>
        </div>
      )}

      <Button
        disabled={hasStockIssue || isStockLoading}
        onClick={() => {
          if (hasStockIssue || isStockLoading) return
          router.push("/checkout")
        }}
        className={`w-full rounded-xl font-extrabold ${
          hasStockIssue || isStockLoading ? "cursor-not-allowed opacity-60" : "cursor-pointer"
        }`}
      >
        {isStockLoading ? "در حال بررسی موجودی..." : t("checkoutBtn")}
      </Button>
    </div>
  )
}
