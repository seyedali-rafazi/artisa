<p align="center">
  <a href="https://www.artisagallery.ir/">
    <img src="./public/logo.png" alt="Artisa Gallery Logo" width="180" />
  </a>
</p>

<h1 align="center">🎨 Artisa Frontend — E-Commerce & Art Gallery Web Platform</h1>

[![Next.js](https://img.shields.io/badge/Next.js-16.2.10-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-blue?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![TanStack Query](https://img.shields.io/badge/TanStack_Query-v5-FF4154?style=flat-square&logo=reactquery)](https://tanstack.com/query)

**Artisa** is a modern, high-performance web application for an online art gallery and luxury Iranian handcrafts marketplace. Built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4, Artisa offers a rich shopping experience, multi-language (i18n) support with RTL/LTR layout switching, cart and order workflows, user profiles, SEO metadata/sitemaps, and an integrated Admin Control Panel.

**Website:** [https://www.artisagallery.ir/](https://www.artisagallery.ir/)

---

## 📋 Table of Contents

- [✨ Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [📂 Directory Structure](#-directory-structure)
- [🚀 Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Development Server](#development-server)
- [📜 Scripts](#-scripts)
- [🌐 Key Modules & Routes](#-key-modules--routes)
  - [Public Pages](#public-pages)
  - [User Account & Orders](#user-account--orders)
  - [Admin Dashboard](#admin-dashboard)
- [🔌 Backend API Integration](#-backend-api-integration)
- [🎨 Styling & Component System](#-styling--component-system)
- [📄 License](#-license)

---

## ✨ Features

- **🛒 E-Commerce & Product Showcase**:
  - Interactive hero banner sliders (Swiper) and promotional sections.
  - Multi-criteria product catalog (search, categories, price filters, sorting, special offers, best sellers).
  - Rich product detail views with image galleries, specifications, customer reviews, and star ratings.
  - Interactive shopping cart with persistent client-side state and live total calculations.

- **👤 User Management & Authentication**:
  - Full auth flows: Login, Registration, Password Reset, and Email Verification.
  - Google OAuth 2.0 single sign-on (SSO) via `@react-oauth/google`.
  - User profile dashboard: order history, personal address book, and saved wishlist/favorites.

- **📊 Admin Control Panel (`/admin`)**:
  - Administrative dashboard for store metrics and system overview.
  - Full management for products, orders, users, admins, and audit logs.
  - Content & engagement management: banners, blog posts, FAQs, special offers, comments moderation, contact messages, and newsletter subscribers.

- **🌍 Internationalization (i18n), SEO & Accessibility**:
  - Dual-language support (Persian / English) powered by `LanguageContext`.
  - Dynamic RTL & LTR layout switching and Jalali date helpers (`src/lib/jalali.ts`).
  - Dynamic `robots.ts`, `sitemap.ts`, and SEO helpers (`src/lib/seo.ts`).
  - Toast notifications powered by `sonner` and responsive layouts across mobile, tablet, and desktop.

---

## 🛠️ Tech Stack

| Layer                     | Technology                                                                                                      |
| ------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **Framework**             | [Next.js 16.2](https://nextjs.org/) (App Router)                                                                |
| **Library**               | [React 19.2](https://react.dev/)                                                                                |
| **Language**              | [TypeScript 5.x](https://www.typescriptlang.org/)                                                               |
| **Styling**               | [Tailwind CSS v4](https://tailwindcss.com/) + PostCSS + `clsx` + `tailwind-merge` + `class-variance-authority`  |
| **UI Components**         | Custom design system + `@base-ui/react` + [Lucide Icons](https://lucide.dev/) + [Swiper](https://swiperjs.com/) |
| **State & Data Fetching** | [TanStack React Query v5](https://tanstack.com/query) + React Context API                                       |
| **Tables**                | [TanStack Table v8](https://tanstack.com/table)                                                                 |
| **HTTP Client**           | [Axios](https://axios-http.com/)                                                                                |
| **Forms & Validation**    | [React Hook Form](https://react-hook-form.com/) + [Zod v4](https://zod.dev/)                                    |
| **Auth Integration**      | `@react-oauth/google` + In-Memory Access Tokens + `HttpOnly` Refresh Cookies                                    |
| **Feedback & Dialogs**    | [Sonner](https://sonner.emilkowal.ski/) toast notifications                                                     |

---

## 📂 Directory Structure

```text
frontend/
├── src/
│   ├── app/                      # Next.js 16 App Router pages & routes
│   │   ├── (admin)/              # Protected Admin route group
│   │   │   └── admin/            # Admin dashboard pages
│   │   │       ├── admins/       # Admin account management
│   │   │       ├── audit-logs/   # System audit logs
│   │   │       ├── banners/      # Hero banner management
│   │   │       ├── blog/         # Blog post management
│   │   │       ├── comments/     # Review moderation
│   │   │       ├── contact-messages/ # Contact inquiries
│   │   │       ├── dashboard/    # Main admin overview
│   │   │       ├── faqs/         # FAQ management
│   │   │       ├── newsletter/   # Newsletter subscribers
│   │   │       ├── orders/       # Order processing & tracking
│   │   │       ├── products/     # Product catalog management
│   │   │       ├── special-offers/ # Promotions & discounts
│   │   │       └── users/        # Customer & role management
│   │   ├── about-us/             # Brand story & company info
│   │   ├── blog/                 # Blog articles listing & detail view
│   │   ├── cart/                 # Active cart management
│   │   ├── checkout/             # Order placement & address selection
│   │   ├── contact-us/           # Contact form & support
│   │   ├── faq/                  # Frequently Asked Questions
│   │   ├── forgot-password/      # Account recovery request
│   │   ├── login/                # Customer authentication
│   │   ├── product/              # Product detail view
│   │   ├── products/             # Product catalog & filtering
│   │   ├── profile/              # Customer profile (Orders, Addresses, Wishlist)
│   │   ├── register/             # User signup page
│   │   ├── reset-password/       # Password reset token handler
│   │   ├── special-offers/       # Promotional offers page
│   │   ├── terms/                # Terms & conditions
│   │   ├── track-order/          # Public order status lookup
│   │   ├── verify-email/         # Email verification confirmation
│   │   ├── error.tsx             # Global error boundary
│   │   ├── not-found.tsx         # Custom 404 page
│   │   ├── robots.ts             # Dynamic robots.txt
│   │   ├── sitemap.ts            # Dynamic sitemap.xml
│   │   ├── globals.css           # Tailwind v4 directives & theme variables
│   │   ├── layout.tsx            # Global layout wrapper & providers
│   │   └── page.tsx              # Homepage / landing view
│   ├── components/               # Reusable UI components
│   │   ├── admin/                # Admin tables, forms & layout
│   │   ├── auth/                 # Login/register forms & OAuth buttons
│   │   ├── comments/             # Product reviews, star ratings & submission
│   │   ├── dialogs/              # Modal overlays & confirmation dialogs
│   │   ├── home/                 # Hero carousels, banners & showcase grids
│   │   ├── layout/               # Header, navbar, footer & mobile drawer
│   │   ├── product/              # Product cards, galleries & specs
│   │   ├── profile/              # Profile navigation & tab content
│   │   ├── providers/            # React Query & Google Auth providers
│   │   ├── ui/                   # Base UI primitives (Button, Input, Card, etc.)
│   │   ├── views/                # Page-level view components
│   │   ├── AppContext.tsx        # Global app context (Cart, Auth, UI state)
│   │   └── LanguageContext.tsx   # i18n localization provider
│   ├── hooks/                    # Custom React hooks (useProducts, useAuth, useAdmin, etc.)
│   └── lib/                      # Axios instance, API clients, token manager, Jalali & SEO helpers
├── public/                       # Static assets (logos, icons, images)
├── .env.example                  # Environment configuration template
├── next.config.ts                # Next.js configuration
├── package.json                  # Dependencies and scripts
└── tsconfig.json                 # TypeScript configuration
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v18.18.0` or higher (`v20.x` recommended)
- **Package Manager**: `npm` (v9+), `yarn`, or `pnpm`

### Installation

1. **Navigate to the frontend directory**:

   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

### Environment Variables

Create a `.env.local` file in the `frontend/` root directory by copying `.env.example`:

```bash
cp .env.example .env.local
```

Configure your environment variables:

```env
# Backend API Base URL
NEXT_PUBLIC_API_URL=http://localhost:8000

# Google OAuth 2.0 Client ID (optional for local testing)
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id_here.apps.googleusercontent.com

# Public Site URL (used for SEO, sitemap, and canonical URLs)
NEXT_PUBLIC_SITE_URL=https://www.artisagallery.ir
```

### Development Server

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 📜 Scripts

| Command         | Description                                                           |
| --------------- | --------------------------------------------------------------------- |
| `npm run dev`   | Starts the Next.js development server with hot reload on port `3000`. |
| `npm run build` | Compiles and builds the production Next.js application.               |
| `npm run start` | Starts the production server (run `npm run build` first).             |
| `npm run lint`  | Runs ESLint against the codebase.                                     |

---

## 🌐 Key Modules & Routes

### Public Pages

- `/` — Homepage featuring hero slider, special offers, best sellers, and art categories.
- `/products` — Full catalog view with real-time filtering, search, and pagination.
- `/product/[id]` — Detailed view of an individual art piece, specifications, reviews, and add-to-cart.
- `/special-offers` — Dedicated page for discounted and promotional products.
- `/blog` — Articles on art appreciation, craftsmanship, and news.
- `/faq` — Frequently asked questions on shipping, payment, and returns.
- `/contact-us`, `/about-us`, & `/terms` — Brand story, contact form, and terms & conditions.

### User Account & Orders

- `/login` & `/register` — Authentication pages with email/password and Google OAuth.
- `/forgot-password`, `/reset-password`, & `/verify-email` — Recovery and verification flows.
- `/profile` — Dashboard for personal details, order history, address book, and saved wishlist.
- `/cart` — Shopping cart preview and quantity controls.
- `/checkout` — Shipping address selection and order confirmation.
- `/track-order` — Public order status lookup using an order tracking code.

### Admin Dashboard

- `/admin/dashboard` — Store metrics and overview.
- `/admin/products` — Create, update, and remove catalog products and stock.
- `/admin/special-offers` — Manage promotional campaigns.
- `/admin/orders` — Inspect orders and update shipping statuses.
- `/admin/users` & `/admin/admins` — Customer and admin role management.
- `/admin/comments`, `/admin/contact-messages`, & `/admin/newsletter` — Moderation and customer engagement.
- `/admin/banners`, `/admin/blog`, & `/admin/faqs` — Content management.
- `/admin/audit-logs` — Track administrative actions.

---

## 🔌 Backend API Integration

The frontend communicates with the **FastAPI Backend** via Axios and API helper modules configured in `src/lib/axios.ts` and `src/lib/api.ts`.

- **Authentication Architecture**: Short-lived access tokens are kept strictly in application memory (`src/lib/auth-token.ts`), while refresh tokens are managed via backend-issued `HttpOnly`, `Secure`, and `SameSite` cookies with single-flight token rotation and automatic `401` retry interceptors. No authentication credentials are stored in `localStorage` or `sessionStorage`.
- **Data Caching**: TanStack React Query (`@tanstack/react-query`) handles background refetching, caching, optimistic updates, and loading/error states.

---

## 🎨 Styling & Component System

- **Tailwind CSS v4**: Utility-first styling with CSS variable theme tokens defined in `src/app/globals.css`.
- **Responsive Design**: Mobile-first layouts across mobile, tablet, and desktop breakpoints.
- **RTL & LTR Support**: Built-in support for Persian (RTL) and English (LTR) layouts.

---

## 📄 License

Proprietary and confidential. All rights reserved by **Artisa** ([artisagallery.ir](https://www.artisagallery.ir/)).
