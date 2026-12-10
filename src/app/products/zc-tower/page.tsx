"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroScrollSection from "@/components/HeroScrollSection";
import KineticTextReveal from "@/components/KineticTextReveal";
import StickyFeatureShowcase from "@/components/StickyFeatureShowcase";
import BentoSpecsGrid from "@/components/BentoSpecsGrid";
import FinishSelector from "@/components/FinishSelector";
import ScrollInspectorHUD from "@/components/ScrollInspectorHUD";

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
