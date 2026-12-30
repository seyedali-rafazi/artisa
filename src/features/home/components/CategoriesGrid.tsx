import React from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronLeft } from "lucide-react"
import HomeGallerySection from "@/features/home/components/HomeGallerySection"

interface CategoryItem {
  name: string
  filter: string
  image: string
}

const CATEGORIES: readonly CategoryItem[] = [
  {
    name: "تابلو نقاشی",
    filter: "تابلو نقاشی",
    image: "/images/categories/painting.jpg",
  },
  {
    name: "لیپان آرت",
    filter: "لیپان آرت",
    image: "/images/categories/lippan-art.jpg",
  },
  {
    name: "مجسمه و دکوری",
    filter: "مجسمه و دکوری",
    image: "/images/categories/sculpture-decor.jpg",
  },
  {
    name: "قاب و فریم",
    filter: "قاب و فریم",
    image: "/images/categories/frame.jpg",
  },
  {
    name: "هنر مدرن",
    filter: "هنر مدرن",
    image: "/images/categories/modern-art.jpg",
  },
  {
    name: "هدایای هنری",
    filter: "هدایای هنری",
    image: "/images/categories/art-gifts.jpg",
  },
] as const

function DiamondBadgeIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6.5 4.5H17.5L21 9.5L12 20L3 9.5L6.5 4.5Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M3.5 9.5H20.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M9 4.5L7.5 9.5L12 20L16.5 9.5L15 4.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function CategoriesGrid() {
  return (
    <HomeGallerySection
      headingId="art-categories-heading"
      badgeLabel="دسته‌بندی‌ها"
      badgeIcon={<DiamondBadgeIcon className="size-4 text-primary" />}
      title="دسته‌بندی آثار هنری"
      subtitle="انتخاب کنید در چه زمینه‌ای به دنبال هنر هستید"
      variant="arch"
    >
      {/* Category Cards Row / Grid */}
      <div className="flex overflow-x-auto gap-3.5 pt-4 pb-4 -mx-4 px-4 snap-x snap-mandatory no-scrollbar md:grid md:grid-cols-3 lg:grid-cols-6 md:gap-4 xl:gap-5 md:overflow-visible md:pt-3 md:pb-2 md:mx-0 md:px-0">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.filter}
            href={`/products?category=${encodeURIComponent(cat.filter)}`}
            className="group relative shrink-0 w-[172px] sm:w-[196px] md:w-auto snap-start flex flex-col rounded-[22px] bg-card p-[5px] border-[1.5px] border-border/65 dark:border-border shadow-[0_10px_26px_-10px_rgba(42,36,28,0.1)] dark:shadow-[0_10px_28px_-8px_rgba(0,0,0,0.4)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-primary focus-visible:border-primary focus-visible:outline-none hover:shadow-[0_18px_36px_-10px_rgba(184,147,78,0.26)] hover:ring-1 hover:ring-primary/35"
          >
            {/* Top-Center Gold Diamond Accent (visible on hover / focus) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-[7px] left-1/2 -translate-x-1/2 z-20 size-3.5 rotate-45 rounded-[2px] bg-primary border-2 border-card shadow-sm opacity-0 scale-50 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100"
            />

            {/* Category Artwork Photo */}
            <div className="relative w-full aspect-[4/4.35] overflow-hidden rounded-[17px] bg-[#ECE8E1] dark:bg-muted">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 640px) 180px, (max-width: 1024px) 30vw, 200px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 rounded-[17px] ring-1 ring-inset ring-black/[0.04]" />
            </div>

            {/* Card Footer: Title + Circular Arrow Button Side by Side */}
            <div className="flex items-center justify-between gap-2 pt-3.5 pb-3 px-2.5">
              <span className="text-[13px] xl:text-sm font-extrabold text-heading dark:text-foreground whitespace-nowrap truncate transition-colors duration-200 group-hover:text-primary-dark dark:group-hover:text-primary">
                {cat.name}
              </span>

              <span
                aria-hidden="true"
                className="shrink-0 flex items-center justify-center size-7 rounded-full border border-border bg-background dark:bg-secondary text-heading dark:text-foreground transition-all duration-300 group-hover:bg-primary group-hover:border-primary group-hover:text-white group-hover:shadow-[0_4px_12px_rgba(184,147,78,0.35)]"
              >
                <ChevronLeft className="size-3.5 stroke-[2.2] transition-transform duration-300 group-hover:-translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </HomeGallerySection>
  )
}
