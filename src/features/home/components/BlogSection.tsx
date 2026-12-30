import React from "react"
import Link from "next/link"
import Image from "next/image"
import { Calendar, User, ArrowLeft } from "lucide-react"
import type { ArticleItem } from "@/features/blog/hooks/useBlog"
import { formatShamsiDate } from "@/shared/utils"

interface BlogSectionProps {
  initialArticles?: ArticleItem[];
}

export default function BlogSection({ initialArticles }: BlogSectionProps = {}) {
  const articles = (initialArticles || []).slice(0, 3)

  if (articles.length === 0) {
    return null
  }

  return (
    <section className="w-full mt-16">
      <div className="flex flex-col items-center text-center gap-2.5 sm:flex-row sm:items-end sm:justify-between sm:text-start sm:gap-4 mb-8 border-b border-border pb-4">
        <div className="flex flex-col items-center sm:items-start gap-1.5">
          <h2 className="text-xl md:text-2xl font-black text-heading">مجله هنر آرتیسا</h2>
          <div className="h-1 w-12 bg-primary rounded-full sm:hidden" />
          <p className="text-xs text-muted-foreground">مقالات، ایده‌ها و راهنمای چیدمان هنری برای خانه شما</p>
        </div>
        <Link 
          href="/blog"
          className="flex items-center gap-1 text-xs md:text-sm font-bold text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>مشاهده همه</span>
          <ArrowLeft className="size-4 shrink-0" />
        </Link>
      </div>

      <div className="flex overflow-x-auto gap-4 pt-1 -mt-1 pb-2 -mx-4 px-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pt-0 md:mt-0 md:pb-0 md:mx-0 md:px-0">
        {articles.map((art) => {
          const articleId = art.id || art.articleId;
          return (
            <Link 
              key={articleId} 
              href={`/blog/${articleId}`}
              className="shrink-0 w-[280px] sm:w-[310px] md:w-auto snap-start flex flex-col overflow-hidden rounded-2xl border border-border/40 bg-background shadow-sm hover:shadow-md hover:border-primary/10 transition-all duration-300 cursor-pointer group"
            >
              {/* Image */}
              <div className="relative h-44 md:h-48 w-full overflow-hidden bg-muted/20">
                <Image
                  src={art.image}
                  alt={art.title}
                  fill
                  sizes="(max-width: 768px) 310px, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-5">
                {/* Meta */}
                <div className="flex items-center gap-4 text-[10px] text-muted-foreground mb-3 font-semibold">
                  <span className="flex items-center gap-1">
                    <Calendar className="size-3.5 text-primary" />
                    <span>{formatShamsiDate(art.date)}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="size-3.5 text-primary" />
                    <span>{art.author || "تیم تحریریه آرتیسا"}</span>
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-sm font-black text-foreground leading-6 mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {art.title}
                </h3>

                {/* Desc */}
                <p className="text-xs text-muted-foreground leading-5 line-clamp-3 flex-1 mb-4">
                  {art.desc}
                </p>

                {/* Link button */}
                <span className="inline-flex items-center gap-1 text-xs font-bold text-primary group-hover:underline">
                  <span>ادامه مطلب</span>
                  <ArrowLeft className="size-3.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  )
}
