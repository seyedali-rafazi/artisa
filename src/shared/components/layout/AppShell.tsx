"use client"

import React from "react"
import { usePathname } from "next/navigation"
import dynamic from "next/dynamic"
import Header from "./Header"
import Footer from "./Footer"
import MobileBottomNav from "./MobileBottomNav"
import { useAuthContext } from "@/core/providers/AuthProvider"

const LoginDialog = dynamic(() => import("@/features/auth/components/LoginDialog"), {
  ssr: false,
})

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { showLogin } = useAuthContext()
  const isAdminRoute = pathname?.startsWith('/admin')
  const isAuthRoute = pathname === '/login' || pathname === '/register'
  const isFullBleedRoute =
    pathname === '/' ||
    pathname === '/products' ||
    pathname === '/faq' ||
    pathname === '/blog'

  if (isAdminRoute || isAuthRoute) {
    return (
      <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
        {children}
        {!isAuthRoute && showLogin && <LoginDialog />}
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      <Header />

      <main
        className={
          isFullBleedRoute
            ? "flex-1 w-full relative overflow-x-clip"
            : "flex-1 w-full max-w-7xl mx-auto px-4 py-8 relative"
        }
      >
        {children}
      </main>

      <Footer />

      <MobileBottomNav />

      {showLogin && <LoginDialog />}
    </div>
  )
}
