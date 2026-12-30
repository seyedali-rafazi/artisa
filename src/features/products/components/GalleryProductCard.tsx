"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/features/cart/context/CartContext";
import { useWishlist } from "@/features/wishlist/context/WishlistContext";
import type { Product } from "@/shared/types";
import ProductImage from "@/shared/components/ui/ProductImage";
import { Star, ShoppingCart, Heart, Check } from "lucide-react";
import { cn, isProductNew, isProductOutOfStock, toPersianDigits } from "@/shared/utils";

interface GalleryProductCardProps {
  product: Product;
  viewMode?: "grid" | "list";
  className?: string;
}

function GalleryProductCardComponent({
  product,
  viewMode = "grid",
  className,
}: GalleryProductCardProps) {
  const { addToCart, cart } = useCart();
  const { isFavorited, toggleFavorite } = useWishlist();

  const isInCart = !!cart.find((item) => item.id === product.id);
  const favorited = isFavorited(product.id);
  const outOfStock = isProductOutOfStock(product);
  const isNew = isProductNew(product, 10);

  const hasDiscount = Boolean(
    product.oldPrice && product.oldPrice > product.price,
  );
  const discountPercent = hasDiscount
    ? Math.round(
        ((product.oldPrice! - product.price) / product.oldPrice!) * 100,
      )
    : 0;

  const formatPriceNumber = (amount: number) =>
    Math.round(amount).toLocaleString("fa-IR");

  const formatPrice = (amount: number) =>
    `${formatPriceNumber(amount)} تومان`;

  const ratingValue = product.rating ?? 4.8;
  const formattedRating = toPersianDigits(ratingValue.toFixed(1));

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (outOfStock) return;
    addToCart(product);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product);
  };

  if (viewMode === "list") {
    return (
      <Link
        href={`/product/${product.id}`}
        className={cn(
          "group relative flex flex-row items-stretch overflow-hidden rounded-[22px] border border-border/80 bg-card text-card-foreground shadow-[0_4px_18px_rgba(42,35,28,0.04)] hover:shadow-[0_12px_28px_rgba(184,147,78,0.12)] hover:border-primary/50 transition-all duration-200 cursor-pointer",
          className,
        )}
      >
        <div className="relative w-36 sm:w-48 shrink-0 bg-muted/40 overflow-hidden">
          <ProductImage
            src={product.image}
            alt={product.name}
            fill
            sizes="200px"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {!outOfStock && hasDiscount && discountPercent > 0 && (
            <span className="absolute top-2.5 right-2.5 z-10 px-2.5 py-0.5 text-[11px] font-bold text-primary-foreground bg-primary rounded-full shadow-xs">
              %{toPersianDigits(discountPercent)}-
            </span>
          )}
          <button
            onClick={handleFavoriteClick}
            type="button"
            aria-label={
              favorited
                ? `حذف ${product.name} از علاقه‌مندی‌ها`
                : `افزودن ${product.name} به علاقه‌مندی‌ها`
            }
            aria-pressed={favorited}
            className={cn(
              "absolute top-2.5 left-2.5 z-10 flex size-8 items-center justify-center rounded-full bg-white/95 dark:bg-card/90 shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-transform duration-150 hover:scale-110 active:scale-95 cursor-pointer",
              favorited ? "text-rose-500" : "text-foreground/75 hover:text-rose-500",
            )}
          >
            <Heart
              className={cn(
                "size-4 transition-colors",
                favorited && "fill-rose-500 text-rose-500",
              )}
            />
          </button>
        </div>

        <div className="flex flex-1 flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 sm:p-5 min-w-0">
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-medium text-muted-foreground">
                {product.category || "اثر هنری"}
              </span>
              {!outOfStock && isNew && (
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-primary/15 text-primary">
                  جدید
                </span>
              )}
            </div>

            <h3 className="text-sm sm:text-base font-extrabold text-heading group-hover:text-primary transition-colors line-clamp-1">
              {product.name}
            </h3>

            {product.description && (
              <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                {product.description}
              </p>
            )}

            <div className="flex items-center gap-1 pt-0.5">
              <Star className="size-3.5 fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold text-primary">
                {formattedRating}
              </span>
            </div>
          </div>

          <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-44 shrink-0 gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-border/60">
            <div className="flex flex-col sm:items-end">
              {outOfStock ? (
                <span className="text-sm font-black text-muted-foreground">
                  ناموجود
                </span>
              ) : (
                <>
                  {hasDiscount && (
                    <span className="text-[11px] text-muted-foreground line-through">
                      {formatPrice(product.oldPrice!)}
                    </span>
                  )}
                  <span className="text-sm sm:text-base font-black text-heading">
                    {formatPrice(product.price)}
                  </span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={outOfStock}
              className={cn(
                "h-9.5 px-4 sm:w-full rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all duration-150",
                outOfStock
                  ? "bg-muted text-muted-foreground cursor-not-allowed"
                  : isInCart
                    ? "bg-primary/15 text-primary border border-primary/40 hover:bg-primary/20 cursor-pointer"
                    : "bg-primary hover:bg-primary-hover text-primary-foreground shadow-[0_3px_10px_rgba(184,147,78,0.22)] active:scale-[0.98] cursor-pointer",
              )}
            >
              {outOfStock ? null : isInCart ? (
                <Check className="size-3.5" />
              ) : (
                <ShoppingCart className="size-3.5" />
              )}
              <span>
                {outOfStock
                  ? "ناموجود"
                  : isInCart
                    ? "موجود در سبد"
                    : "افزودن به سبد خرید"}
              </span>
            </button>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/product/${product.id}`}
      className={cn(
        "group relative flex flex-row sm:flex-col overflow-hidden rounded-[20px] sm:rounded-[22px] border border-border/80 bg-card text-card-foreground shadow-[0_4px_18px_rgba(42,35,28,0.04)] hover:shadow-[0_12px_28px_rgba(184,147,78,0.12)] hover:border-primary/50 transition-all duration-200 cursor-pointer h-full",
        className,
      )}
    >
      {/* Image Area (Right side on mobile row, Top on sm+ grid) */}
      <div className="relative w-28 min-h-[112px] shrink-0 sm:w-full sm:min-h-0 sm:aspect-[4/3.75] bg-muted/40 overflow-hidden">
        <ProductImage
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 120px, (max-width: 1024px) 33vw, 25vw"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Top-Right Discount Pill */}
        {!outOfStock && hasDiscount && discountPercent > 0 && (
          <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 z-10 px-1.5 sm:px-2 py-0.5 text-[9.5px] sm:text-[10px] font-semibold text-primary-foreground bg-primary rounded-full shadow-xs pointer-events-none">
            %{toPersianDigits(discountPercent)}-
          </div>
        )}

        {/* Top-Left Circular Heart Button */}
        <button
          onClick={handleFavoriteClick}
          type="button"
          aria-label={
            favorited
              ? `حذف ${product.name} از علاقه‌مندی‌ها`
              : `افزودن ${product.name} به علاقه‌مندی‌ها`
          }
          aria-pressed={favorited}
          className={cn(
            "absolute top-2 left-2 sm:top-2.5 sm:left-2.5 z-10 flex size-6.5 sm:size-7.5 items-center justify-center rounded-full bg-white/95 dark:bg-card/90 shadow-[0_2px_6px_rgba(0,0,0,0.07)] transition-transform duration-150 hover:scale-110 active:scale-95 cursor-pointer",
            favorited
              ? "text-rose-500"
              : "text-foreground/70 hover:text-rose-500",
          )}
          title={favorited ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
        >
          <Heart
            className={cn(
              "size-3 sm:size-3.5 transition-colors duration-150",
              favorited && "fill-rose-500 text-rose-500",
            )}
          />
        </button>

        {/* Bottom-Left Frosted Rating Pill on Image */}
        <div className="absolute bottom-1.5 left-1.5 sm:bottom-2 sm:left-2 z-10 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-white/90 dark:bg-card/90 backdrop-blur-xs shadow-[0_2px_6px_rgba(0,0,0,0.07)] pointer-events-none">
          <span className="text-[9.5px] sm:text-[10px] font-semibold text-heading leading-none">
            {formattedRating}
          </span>
          <Star className="size-2.5 fill-amber-400 text-amber-400 shrink-0" />
        </div>
      </div>

      {/* Info Area (Left side on mobile row, Below image on sm+ grid) */}
      <div className="flex flex-col flex-1 min-w-0 items-start text-start px-3 py-2.5 sm:px-3.5 sm:pt-3 sm:pb-3">
        {/* Category */}
        <span className="text-[9.5px] sm:text-[10px] font-normal text-muted-foreground/85 mb-0.5 line-clamp-1">
          {product.category || "اثر هنری"}
        </span>

        {/* Product Title */}
        <h3
          className="text-[11.5px] sm:text-[12.5px] font-semibold text-heading group-hover:text-primary transition-colors line-clamp-2 leading-4.5 sm:leading-5 sm:min-h-[36px] mb-2 break-words"
          title={product.name}
        >
          {product.name}
        </h3>

        {/* Bottom Row: Price (Right) + Minimal Cart Icon Button (Left) */}
        <div className="mt-auto w-full flex items-center justify-between gap-2 pt-1.5">
          <div className="flex flex-col items-start justify-center min-w-0">
            {outOfStock ? (
              <span className="text-[11px] sm:text-xs font-semibold text-muted-foreground">
                ناموجود
              </span>
            ) : (
              <>
                {hasDiscount && (
                  <span className="text-[9.5px] text-muted-foreground/80 line-through leading-tight">
                    {formatPriceNumber(product.oldPrice!)}
                  </span>
                )}
                <span className="inline-flex items-baseline gap-1 leading-tight">
                  <span className="text-[12px] sm:text-[13.5px] font-bold text-heading">
                    {formatPriceNumber(product.price)}
                  </span>
                  <span className="text-[9.5px] sm:text-[10px] font-normal text-muted-foreground">
                    تومان
                  </span>
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={outOfStock}
            aria-label={
              outOfStock
                ? "ناموجود"
                : isInCart
                  ? `موجود در سبد خرید: ${product.name}`
                  : `افزودن ${product.name} به سبد خرید`
            }
            title={
              outOfStock
                ? "ناموجود"
                : isInCart
                  ? "موجود در سبد خرید"
                  : "افزودن به سبد خرید"
            }
            className={cn(
              "flex size-8 sm:size-8.5 shrink-0 items-center justify-center rounded-xl transition-all duration-150",
              outOfStock
                ? "bg-muted text-muted-foreground cursor-not-allowed opacity-60"
                : isInCart
                  ? "bg-primary/15 text-primary border border-primary/40 hover:bg-primary/20 cursor-pointer"
                  : "bg-primary hover:bg-primary-hover text-primary-foreground shadow-[0_2px_8px_rgba(184,147,78,0.22)] active:scale-95 cursor-pointer",
            )}
          >
            {isInCart && !outOfStock ? (
              <Check className="size-3.5 sm:size-4" />
            ) : (
              <ShoppingCart className="size-3.5 sm:size-4" />
            )}
          </button>
        </div>
      </div>
    </Link>
  );
}

const GalleryProductCard = React.memo(GalleryProductCardComponent);
export default GalleryProductCard;
