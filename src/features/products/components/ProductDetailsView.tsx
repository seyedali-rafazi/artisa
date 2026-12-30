"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useLanguage } from "@/core/providers/LanguageProvider"
import { useCart } from "@/features/cart/context/CartContext"
import { useAuthContext } from "@/core/providers/AuthProvider"
import { useWishlist } from "@/features/wishlist/context/WishlistContext"
import { showToast } from "@/shared/utils/toast"
import { Button } from "@/shared/components/ui/button"
import {
  Star,
  ShoppingCart,
  ShieldCheck,
  Truck,
  CreditCard,
  MessageSquare,
  ChevronLeft,
  Heart,
  Trash2,
  Lock,
  Loader2,
  AlertCircle
} from "lucide-react"
import { useProductComments } from "@/features/reviews/hooks/useComments"
import { useProducts, useProduct } from "@/features/products/hooks/useProducts"
import ProductCommentsSection from "@/features/reviews/components/ProductCommentsSection"
import ProductImageSlider from "@/features/products/components/ProductImageSlider"
import ProductDescription from "@/features/products/components/ProductDescription"
import ProductImage from "@/shared/components/ui/ProductImage"
import type { Product } from "@/shared/types";
import { isProductOutOfStock } from "@/shared/utils"

interface ProductDetailsViewProps {
  product?: Product
}

export default function ProductDetailsView({ product: propProduct }: ProductDetailsViewProps = {}) {
  const { t } = useLanguage()
  const { addToCart, cart } = useCart()
  const { user, setShowLogin } = useAuthContext()
  const { isFavorited, toggleFavorite } = useWishlist()

  const targetId = propProduct?.id || ""
  const { data: liveProduct } = useProduct(targetId)
  const selectedProduct = liveProduct || propProduct
  const hasDiscount = Boolean(selectedProduct?.oldPrice && selectedProduct.oldPrice > selectedProduct.price)

  const productId = selectedProduct?.id || ""
  const { data: commentsResponse } = useProductComments(productId, { limit: 1 })

  const { data: categoryProductsData } = useProducts({
    category: selectedProduct?.category,
    limit: 4,
  })

  if (!selectedProduct) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-muted-foreground text-sm font-semibold mb-4">
          هیچ محصولی انتخاب نشده است.
        </p>
        <Button className="rounded-xl">
          <Link href="/">بازگشت به خانه</Link>
        </Button>
      </div>
    )
  }

  const commentsList = commentsResponse?.items || []
  const totalComments = commentsResponse?.total || 0
  const totalPages = commentsResponse?.total_pages || 1
  const isInCart = !!cart.find((item) => item.id === selectedProduct.id)
  const outOfStock = isProductOutOfStock(selectedProduct)

  const formatPrice = (amount: number) => {
    return `${amount.toLocaleString("fa-IR")} تومان`
  }

  const handleAddToCart = () => {
    if (outOfStock) return
    addToCart(selectedProduct)
  }

  const similarProducts = (categoryProductsData?.items || []).filter(
    (p) => p.id !== selectedProduct.id
  ).slice(0, 3)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-8 font-semibold">
        <Link href="/" className="hover:text-primary cursor-pointer transition-colors">
          {t("home")}
        </Link>
        <ChevronLeft className="size-3" />
        <Link
          href={`/products?category=${encodeURIComponent(selectedProduct.category)}`}
          className="hover:text-primary cursor-pointer transition-colors"
        >
          {selectedProduct.category}
        </Link>
        <ChevronLeft className="size-3" />
        <span className="text-foreground font-bold truncate max-w-[200px]">
          {selectedProduct.name}
        </span>
      </div>

      {/* Main product details section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-16">
        {/* Gallery column */}
        <div className="flex flex-col gap-4">
          <ProductImageSlider
            productName={selectedProduct.name}
            image={selectedProduct.image}
            gallery={selectedProduct.gallery}
            images={selectedProduct.images}
            isSpecial={selectedProduct.isSpecial}
            oldPrice={selectedProduct.oldPrice}
            price={selectedProduct.price}
            category={selectedProduct.category}
            isOutOfStock={outOfStock}
          />
        </div>

        {/* Purchase & Details column */}
        <div className="flex flex-col">
          <span className="text-xs font-bold text-primary mb-2">
            {selectedProduct.category}
          </span>
          <h1 className="text-xl md:text-3xl font-black text-foreground mb-4 leading-normal">
            {selectedProduct.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`size-4 ${i < Math.floor(selectedProduct.rating) ? "fill-amber-400" : "text-border"}`}
                />
              ))}
            </div>
            <span className="text-xs font-black text-foreground">{selectedProduct.rating}</span>
            <span className="text-xs text-muted-foreground">({totalComments} {t("comments")})</span>
          </div>

          <hr className="border-border/60 mb-6" />

          {/* Price */}
          <div className="flex items-baseline gap-4 mb-6">
            {outOfStock ? (
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-muted text-muted-foreground text-base font-black border border-border/60">
                <AlertCircle className="size-4" />
                <span>این محصول در حال حاضر ناموجود است</span>
              </span>
            ) : (
              <>
                {hasDiscount && (
                  <span className="text-sm text-muted-foreground line-through">
                    {formatPrice(selectedProduct.oldPrice!)}
                  </span>
                )}
                <span className="text-2xl font-black text-primary">
                  {formatPrice(selectedProduct.price)}
                </span>
              </>
            )}
          </div>

          {/* Vendor info and features */}
          <div className="rounded-2xl border border-border/40 bg-muted/20 p-5 flex flex-col gap-4 mb-8">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-5 text-primary shrink-0" />
              <div className="text-xs text-foreground">
                <span className="font-extrabold">{t("vendor")}</span>  پریسا بابایی
              </div>
            </div>


            <div className="flex items-center gap-2">
              <Truck className="size-5 text-primary shrink-0" />
              <div className="text-xs text-foreground">
                <span className="font-extrabold">{t("serviceDelivery")}:</span> {t("serviceDeliveryDesc")}
              </div>
            </div>
          </div>

          {/* Buy actions */}
          <div className="flex gap-4">
            <Button
              onClick={handleAddToCart}
              disabled={outOfStock}
              size="lg"
              variant={outOfStock ? "secondary" : isInCart ? "outline" : "default"}
              className={`flex-1 gap-2 rounded-2xl font-extrabold ${
                outOfStock ? "cursor-not-allowed opacity-70" : "cursor-pointer"
              }`}
            >
              {!outOfStock && <ShoppingCart className="size-5" />}
              <span>
                {outOfStock
                  ? "ناموجود"
                  : isInCart
                    ? t("addedToCart")
                    : t("addToCart")}
              </span>
            </Button>

            <Button
              onClick={() => toggleFavorite(selectedProduct)}
              variant={isFavorited(selectedProduct.id) ? "secondary" : "outline"}
              size="lg"
              aria-label={isFavorited(selectedProduct.id) ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
              aria-pressed={isFavorited(selectedProduct.id)}
              className={`gap-2 rounded-2xl font-extrabold cursor-pointer transition-all border-border ${isFavorited(selectedProduct.id) ? "text-rose-500 bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800" : "hover:text-rose-500"
                }`}
            >
              <Heart
                className={`size-5 transition-all ${isFavorited(selectedProduct.id) ? "fill-rose-500 text-rose-500" : ""
                  }`}
              />
              <span className="hidden sm:inline">
                {isFavorited(selectedProduct.id) ? "علاقه‌مندی" : "افزودن به علاقه‌مندی"}
              </span>
            </Button>
          </div>
        </div>
      </div>

      {/* Description & Specifications */}
      {(() => {
        let specsObj: Record<string, string> | undefined = undefined
        if (selectedProduct.specifications) {
          if (typeof selectedProduct.specifications === "string") {
            try {
              specsObj = JSON.parse(selectedProduct.specifications)
            } catch {
              specsObj = undefined
            }
          } else if (typeof selectedProduct.specifications === "object") {
            specsObj = selectedProduct.specifications
          }
        }
        const specEntries = specsObj ? Object.entries(specsObj).filter(([k, v]) => Boolean(k && v)) : []

        return (
          <div className="mb-16">
            <h2 className="text-lg font-black text-foreground mb-4">{t("productDetails")}</h2>
            <div className="rounded-2xl border border-border/40 p-6 bg-background shadow-sm text-xs sm:text-sm text-muted-foreground">
              {/* Formatted Description */}
              <ProductDescription description={selectedProduct.description} />

              {/* Specifications */}
              {specEntries.length > 0 && (
                <div className="mt-8 pt-6 border-t border-border/40">
                  <h3 className="text-xs sm:text-sm font-black text-foreground mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-3.5 bg-primary rounded-full shrink-0" />
                    <span>{t("specifications")}</span>
                  </h3>
                  <div className="flex flex-col border border-border/40 rounded-xl overflow-hidden">
                    {specEntries.map(([key, val], idx) => (
                      <div
                        key={key}
                        className={`grid grid-cols-2 p-3 text-xs md:text-sm border-b border-border/40 ${
                          idx % 2 === 0 ? "bg-muted/30" : "bg-background"
                        } last:border-b-0`}
                      >
                        <span className="font-bold text-foreground/90">{key}</span>
                        <span className="text-muted-foreground">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )
      })()}

      {/* Centered Reviews & Comments Section */}
      <ProductCommentsSection
        productId={selectedProduct.id}
        user={user}
        setShowLogin={setShowLogin}
        showToast={showToast}
        t={t}
      />

      {/* Similar products */}
      {similarProducts.length > 0 && (
        <div>
          <div className="flex flex-col gap-1 mb-8">
            <h2 className="text-lg font-black text-foreground">محصولات مشابه</h2>
            <div className="h-1 w-10 bg-primary rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {similarProducts.map((p) => {
              const similarOutOfStock = isProductOutOfStock(p)
              return (
                <Link
                  key={p.id}
                  href={`/product/${p.id}`}
                  onClick={() => { window.scrollTo(0, 0); }}
                  className="flex items-center gap-3 border border-border/40 rounded-2xl p-3 hover:border-primary/25 cursor-pointer bg-background hover:shadow-md transition-all group"
                >
                  <div className="relative size-16 rounded-xl overflow-hidden bg-muted shrink-0">
                    <ProductImage
                      src={p.image}
                      alt={p.name}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="flex flex-col gap-1 overflow-hidden">
                    <h4 className="text-xs font-extrabold text-foreground truncate group-hover:text-primary">
                      {p.name}
                    </h4>
                    <span className={`text-xs font-black ${similarOutOfStock ? "text-muted-foreground" : "text-primary"}`}>
                      {similarOutOfStock ? "ناموجود" : formatPrice(p.price)}
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
