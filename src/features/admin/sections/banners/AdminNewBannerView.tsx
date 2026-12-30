'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';
import { useAdminBanners } from '@/features/banners/hooks/useBanners';

const BannerEditorForm = dynamic(
  () => import('@/features/admin/components/BannerEditorForm'),
  {
    ssr: false,
    loading: () => (
      <div className="p-16 flex flex-col items-center justify-center gap-3 bg-card rounded-3xl border border-border/60 text-muted-foreground" dir="rtl">
        <Loader2 className="size-8 animate-spin text-primary" />
        <span className="text-xs font-bold">در حال بارگذاری ویرایشگر بنر...</span>
      </div>
    ),
  }
);

export default function AdminNewBannerView() {
  const { data: banners } = useAdminBanners();
  const nextOrder =
    banners && banners.length > 0
      ? Math.max(...banners.map((b) => b.order ?? 0)) + 1
      : 1;

  return <BannerEditorForm isEditing={false} nextOrder={nextOrder} />;
}
