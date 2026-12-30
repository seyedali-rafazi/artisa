import React from "react"
import Link from "next/link"
import { 
  Palette,
  Frame,
  Gem,
  Gift,
  Layers
} from "lucide-react"
import { ModernArtIcon } from "@/shared/components/ui/ArtisaIcons"

const CATEGORIES = [
  {
    name: "تابلو نقاشی",
    filter: "تابلو نقاشی",
    icon: Palette,
  },
  {
    name: "هنر دیواری",
    filter: "هنر دیواری",
    icon: Layers,
  },
  {
    name: "مجسمه و دکوری",
    filter: "مجسمه و دکوری",
    icon: Gem,
  },
  {
    name: "قاب و فریم",
    filter: "قاب و فریم",
    icon: Frame,
  },
  {
    name: "هنر مدرن",
    filter: "هنر مدرن",
    icon: ModernArtIcon,
  },
  {
    name: "هدایای هنری",
    filter: "هدایای هنری",
    icon: Gift,
  },
] as const

export default function CategoriesGrid() {
  return (
    <section className="w-full mt-12 md:mt-16">
      <div className="flex flex-col gap-1 mb-8 text-center sm:text-start">
        <h2 className="text-xl md:text-2xl font-black text-heading">دسته‌بندی آثار هنری</h2>
        <div className="h-1 w-12 bg-primary rounded-full mx-auto sm:mx-0" />
      </div>

      <div className="flex overflow-x-auto gap-3 pt-2 -mt-2 pb-2 -mx-4 px-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-6 md:gap-4 md:overflow-visible md:pt-0 md:mt-0 md:pb-0 md:mx-0 md:px-0">
        {CATEGORIES.map((cat, idx) => {
          const IconComponent = cat.icon
          return (
            <Link
              key={idx}
              href={`/products?category=${encodeURIComponent(cat.filter)}`}
              className="shrink-0 w-[104px] sm:w-[118px] md:w-auto snap-start flex flex-col items-center justify-center p-3.5 md:p-6 rounded-2xl cursor-pointer border border-border hover:border-primary shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 group bg-card"
            >
              <div className="p-3 md:p-4 rounded-xl mb-2 md:mb-3 transition-transform duration-300 group-hover:scale-110 bg-secondary text-primary shadow-sm">
                <IconComponent className="size-5 md:size-6" />
              </div>
              <span className="text-[11px] md:text-xs font-extrabold text-foreground text-center whitespace-nowrap group-hover:text-primary transition-colors">
                {cat.name}
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
