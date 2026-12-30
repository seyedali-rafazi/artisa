"use client"

import React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/core/providers/LanguageProvider"
import { useCart } from "@/features/cart/context/CartContext"
import { useAuthContext } from "@/core/providers/AuthProvider"
import { showToast } from "@/shared/utils/toast"
import { Button } from "@/shared/components/ui/button"
import ProductImage from "@/shared/components/ui/ProductImage"
import { Trash2, Plus, Minus, ShoppingBag, AlertCircle } from "lucide-react"
import { useProductsStockCheck } from "@/features/products/hooks/useProducts"

export default function CartView() {
  const router = useRouter()
  const { t } = useLanguage()
  const { cart, isCartLoaded, updateCartQty, removeFromCart } = useCart()
  const { user } = useAuthContext()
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

  const outOfStockItems = cart.filter((item) => getItemStockState(item).isOutOfStock)
  const insufficientStockItems = cart.filter((item) => getItemStockState(item).exceedsStock)
  const hasStockIssue = outOfStockItems.length > 0 || insufficientStockItems.length > 0

  const formatPrice = (amount: number) => {
    return `${amount.toLocaleString("fa-IR")} تومان`
  }

  const handleCheckoutClick = (e: React.MouseEvent) => {
    e.preventDefault()
    if (isStockLoading) return
    if (outOfStockItems.length > 0) {
      showToast("محصولات ناموجود در سبد خرید وجود دارد. لطفاً ابتدا آن‌ها را حذف کنید.", "error")
      return
    }
    if (insufficientStockItems.length > 0) {
      showToast("تعداد برخی محصولات از موجودی انبار بیشتر است. لطفاً تعداد را اصلاح کنید.", "error")
      return
    }
    if (!user) {
      showToast("برای ثبت سفارش، ابتدا وارد حساب کاربری شوید", "info")
      router.push("/login?redirect=/checkout")
      return
    }
    router.push("/checkout")
  }

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)

  if (!isCartLoaded) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 flex flex-col items-center justify-center text-center">
        <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent mb-3" />
        <p className="text-xs text-muted-foreground">در حال دریافت اطلاعات سبد خرید...</p>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
        <div className="flex size-20 items-center justify-center rounded-full bg-primary/10 text-primary mb-6 animate-pulse">
          <ShoppingBag className="size-10" />
        </div>
        <h2 className="text-lg font-black text-foreground mb-2">{t("emptyCart")}</h2>
        <p className="text-xs text-muted-foreground mb-6">
          می‌توانید برای مشاهده محصولات جدید به صفحه اصلی بازگردید.
        </p>
        <Button className="rounded-xl font-bold cursor-pointer">
          <Link href="/">شروع خرید</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
      <h1 className="text-lg sm:text-xl md:text-2xl font-black text-foreground mb-6 sm:mb-8">
        {t("cartTitle")}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Items List Column */}
        <div className="lg:col-span-2 flex flex-col gap-3 sm:gap-4">
          {cart.map((item) => {
            const { liveStock, isOutOfStock, exceedsStock } = getItemStockState(item)
            const canIncrease =
              !isOutOfStock &&
              (typeof liveStock !== "number" || item.quantity < liveStock)

            return (
              <div
                key={item.id}
                className={`flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-3.5 sm:p-4 border rounded-2xl bg-background hover:shadow-sm transition-all ${
                  isOutOfStock || exceedsStock
                    ? "border-destructive/40 bg-destructive/5"
                    : "border-border/40"
                }`}
              >
                {/* Product Thumb + Info */}
                <div className="flex items-start sm:items-center gap-3 sm:gap-4 flex-1 min-w-0">
                  <div className="relative size-16 sm:size-20 rounded-xl overflow-hidden bg-muted shrink-0">
                    <ProductImage
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 64px, 80px"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Title and price */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs sm:text-sm font-extrabold text-foreground line-clamp-2 sm:truncate leading-5 mb-1">
                      {item.name}
                    </h3>
                    {isOutOfStock ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-destructive">
                        <AlertCircle className="size-3.5 shrink-0" />
                        <span>این محصول ناموجود شده است</span>
                      </span>
                    ) : (
                      <>
                        <span className="text-xs sm:text-sm font-black text-primary">
                          {formatPrice(item.price)}
                        </span>
                        {exceedsStock && typeof liveStock === "number" && (
                          <p className="text-[11px] font-bold text-destructive mt-1">
                            موجودی فعلی: {liveStock.toLocaleString("fa-IR")} عدد
                          </p>
                        )}
                      </>
                    )}
                  </div>
                </div>

                {/* Controls: Quantity Counter + Delete Button */}
                <div className="flex items-center justify-between sm:justify-end gap-3 pt-2.5 sm:pt-0 border-t border-border/30 sm:border-t-0 shrink-0">
                  {/* Quantity Counter */}
                  <div className="flex items-center border border-border/60 rounded-xl bg-muted/20 shrink-0">
                    <button
                      onClick={() => updateCartQty(item.id, item.quantity - 1)}
                      className="p-2 sm:p-1.5 hover:text-primary transition-colors cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="px-3 sm:px-2.5 text-xs font-black text-foreground">
                      {item.quantity.toLocaleString("fa-IR")}
                    </span>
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
                      className={`p-2 sm:p-1.5 transition-colors ${
                        canIncrease
                          ? "hover:text-primary cursor-pointer"
                          : "opacity-40 cursor-not-allowed"
                      }`}
                      aria-label="Increase quantity"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/5 shrink-0 cursor-pointer transition-colors"
                    aria-label="Delete item"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Pricing Summary Column */}
        <div className="flex flex-col">
          <div className="border border-border/40 bg-muted/10 rounded-2xl p-4 sm:p-6 flex flex-col gap-4 sm:gap-6 lg:sticky lg:top-24">
            <h3 className="text-sm font-black text-foreground border-b border-border/60 pb-3">
              خلاصه فاکتور خرید
            </h3>

            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground font-semibold">
              <span>جمع اقلام:</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground font-semibold">
              <span>هزینه ارسال:</span>
              <span className="text-emerald-500 font-bold">بر عهده خریدار</span>
            </div>

            <hr className="border-border/60" />

            <div className="flex items-center justify-between gap-2 text-sm font-black text-foreground">
              <span>{t("totalPrice")}</span>
              <span className="text-primary">{formatPrice(subtotal)}</span>
            </div>

            {hasStockIssue && (
              <div className="flex items-start gap-2 rounded-xl bg-destructive/10 border border-destructive/30 p-3 text-xs text-destructive font-semibold leading-5">
                <AlertCircle className="size-4 shrink-0 mt-0.5" />
                <span>
                  {outOfStockItems.length > 0
                    ? "برخی محصولات سبد خرید ناموجود هستند. برای ورود به صفحه پرداخت، ابتدا آن‌ها را حذف کنید."
                    : "تعداد برخی محصولات از موجودی انبار بیشتر است. لطفاً تعداد آن‌ها را اصلاح کنید."}
                </span>
              </div>
            )}

            <Button
              onClick={handleCheckoutClick}
              disabled={hasStockIssue || isStockLoading}
              className={`w-full h-auto py-3 rounded-xl text-xs sm:text-sm font-extrabold whitespace-normal text-center transition-transform ${
                hasStockIssue || isStockLoading
                  ? "cursor-not-allowed opacity-60"
                  : "cursor-pointer hover:scale-[1.02]"
              }`}
            >
              {isStockLoading
                ? "در حال بررسی موجودی..."
                : hasStockIssue
                  ? "امکان ادامه خرید وجود ندارد"
                  : t("checkoutBtn")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

