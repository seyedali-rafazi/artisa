"use client"

import React, { useState } from "react"
import { Loader2, Send } from "lucide-react"
import { toast } from "sonner"
import { useSubscribeNewsletter } from "@/features/newsletter/hooks/useNewsletter"

export default function NewsletterForm() {
  const [email, setEmail] = useState("")
  const subscribeMutation = useSubscribeNewsletter()

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) {
      toast.error("لطفاً آدرس ایمیل خود را وارد کنید")
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(trimmed)) {
      toast.error("فرمت آدرس ایمیل نامعتبر است (مثال: name@gmail.com)")
      return
    }

    subscribeMutation.mutate(trimmed, {
      onSuccess: (res: unknown) => {
        const message =
          typeof res === "object" && res !== null && "message" in res && typeof (res as { message?: string }).message === "string"
            ? (res as { message: string }).message
            : "ایمیل شما با موفقیت در خبرنامه گالری آرتیسا ثبت شد!"
        toast.success(message)
        setEmail("")
      },
      onError: (err: unknown) => {
        const message =
          typeof err === "object" && err !== null && "message" in err && typeof (err as { message?: string }).message === "string"
            ? (err as { message: string }).message
            : "خطا در ثبت ایمیل در خبرنامه"
        toast.error(message)
      },
    })
  }

  return (
    <form
      onSubmit={handleSubscribe}
      className="flex w-full items-center rounded-full bg-[#EFE6D8]/75 dark:bg-muted/60 border border-[#DFD2BE] dark:border-border p-1.5 shadow-[inset_0_1px_2px_rgba(92,70,42,0.06)] focus-within:border-[#B8934E] focus-within:ring-2 focus-within:ring-[#B8934E]/20 transition-all"
    >
      <input
        type="email"
        placeholder="آدرس ایمیل شما..."
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={subscribeMutation.isPending}
        aria-label="آدرس ایمیل برای عضویت در خبرنامه"
        className="flex-1 min-w-0 bg-transparent border-0 outline-none px-4 py-2 text-xs sm:text-sm text-[#2D241C] dark:text-foreground placeholder:text-[#968777] dark:placeholder:text-muted-foreground text-right"
        required
      />
      <button
        type="submit"
        disabled={subscribeMutation.isPending}
        aria-label="عضویت در خبرنامه"
        className="h-10 px-6 rounded-full bg-gradient-to-l from-[#B8934E] to-[#C8A15A] hover:from-[#A37E3A] hover:to-[#B8934E] active:scale-[0.98] disabled:opacity-60 text-white flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(184,147,78,0.35)] transition-all cursor-pointer"
      >
        {subscribeMutation.isPending ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <Send className="size-4 -rotate-12" />
        )}
      </button>
    </form>
  )
}
