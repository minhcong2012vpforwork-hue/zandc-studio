"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroScrollSection from "@/components/HeroScrollSection";
import KineticTextReveal from "@/components/KineticTextReveal";
import StickyFeatureShowcase from "@/components/StickyFeatureShowcase";
import BentoSpecsGrid from "@/components/BentoSpecsGrid";
import FinishSelector from "@/components/FinishSelector";
import ScrollInspectorHUD from "@/components/ScrollInspectorHUD";
import { PRODUCTS } from "@/data/products";
import { assetPath } from "@/lib/assets";

export default function ZcTowerDetailPage() {
  const [showInspector, setShowInspector] = useState(true);

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#1C1917]">
      <Navbar
        variant="detail"
        showInspector={showInspector}
        onToggleInspector={() => setShowInspector((prev) => !prev)}
      />

      {/* 1. Hero Dolly Zoom & Warm Parallax */}
      <HeroScrollSection />

      {/* 2. Montessori Manifesto Word-by-Word Scrubbing */}
      <KineticTextReveal />

      {/* 3. 4-in-1 Sticky Transformation Showcase */}
      <StickyFeatureShowcase />

      {/* 4. Safety & Craftsmanship Bento Grid */}
      <BentoSpecsGrid />

      {/* 5. Wood Finish Selector & CTA */}
      <FinishSelector />

      {/* 6. Related Products Strip */}
      <section className="border-t border-stone-200/80 bg-[#F4EFE6] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9A6330]">
                Hệ sinh thái Z&C Studio
              </p>
              <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#1C1917] sm:text-3xl">
                Khám phá thêm sản phẩm khác
              </h3>
            </div>
            <Link
              href="/"
              className="hidden items-center gap-1.5 text-xs font-semibold text-stone-600 transition hover:text-[#1C1917] sm:inline-flex"
            >
              <span>Xem tất cả</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PRODUCTS.filter((p) => p.id !== "zc-tower").map((item) => (
              <Link
                key={item.id}
                href={item.route}
                className="group overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#B47B44]/40 hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F4EFE6]">
                  <img
                    src={assetPath(item.image)}
                    alt={item.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-semibold text-[#9A6330]">
                    {item.categoryLabel} · {item.ageRange}
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <h4 className="text-base font-semibold text-[#1C1917]">
                      {item.name}
                    </h4>
                    <span className="text-sm font-semibold text-stone-700">
                      {item.price}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer with back-to-catalog link */}
      <footer className="border-t border-stone-200/80 bg-[#F4EFE6] px-6 py-12 text-center text-xs text-stone-500">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-medium text-stone-700 transition hover:text-[#9A6330]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Quay lại trang chủ Z&C Studio</span>
          </Link>
          <p>
            Z&C Studio (Zack & Cody) — Z&C Tower 4-in-1 Scroll-telling Showcase.
          </p>
        </div>
      </footer>

      {/* Live Educational Inspector HUD */}
      <ScrollInspectorHUD visible={showInspector} />
    </main>
  );
}
