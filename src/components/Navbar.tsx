"use client";

import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { assetPath } from "@/lib/assets";

interface NavbarProps {
  variant?: "home" | "detail";
  showInspector?: boolean;
  onToggleInspector?: () => void;
}

export default function Navbar({
  variant = "home",
  showInspector = false,
  onToggleInspector,
}: NavbarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-stone-200/80 bg-[#FAF8F5]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center"
            aria-label="Z&C Studio — Trang chủ"
          >
            <img
              src={assetPath("/images/logo.png")}
              alt="Z&C Studio — Montessori Kids Furniture"
              className="h-9 w-auto object-contain mix-blend-multiply"
            />
          </Link>

          {variant === "detail" && (
            <Link
              href="/"
              className="hidden items-center gap-1 rounded-full border border-stone-200 bg-white/80 px-2.5 py-1 text-[11px] font-medium text-stone-600 transition hover:border-stone-300 hover:text-stone-900 sm:inline-flex"
            >
              <ArrowLeft className="h-3 w-3" />
              <span>Tất cả sản phẩm</span>
            </Link>
          )}
        </div>

        {variant === "home" ? (
          <nav className="hidden items-center gap-7 text-xs font-medium text-stone-500 md:flex">
            <a href="#featured" className="transition hover:text-stone-900">
              Nổi bật
            </a>
            <a href="#catalog" className="transition hover:text-stone-900">
              Bộ sưu tập
            </a>
            <Link
              href="/products/zc-tower"
              className="font-semibold text-[#9A6330] transition hover:text-[#7A4C22]"
            >
              Z&C Tower 4-in-1
            </Link>
            <a href="#pillars" className="transition hover:text-stone-900">
              Cam kết an toàn
            </a>
          </nav>
        ) : (
          <nav className="hidden items-center gap-7 text-xs font-medium text-stone-500 md:flex">
            <a href="#manifesto" className="transition hover:text-stone-900">
              Triết lý
            </a>
            <a href="#modes" className="transition hover:text-stone-900">
              4 Chế độ
            </a>
            <a href="#safety" className="transition hover:text-stone-900">
              An toàn & Gỗ
            </a>
            <a href="#finish" className="transition hover:text-stone-900">
              Phiên bản & Giá
            </a>
          </nav>
        )}

        <div className="flex items-center gap-2.5">
          {variant === "detail" && onToggleInspector && (
            <button
              type="button"
              onClick={onToggleInspector}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                showInspector
                  ? "border-[#B47B44]/40 bg-[#B47B44]/10 text-[#8F5B29]"
                  : "border-stone-300 bg-white/70 text-stone-600 hover:bg-stone-100"
              }`}
              title="Bật/tắt bảng thông số animation trực tiếp"
            >
              {showInspector ? (
                <Eye className="h-3.5 w-3.5" />
              ) : (
                <EyeOff className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">Inspector</span>
            </button>
          )}

          {variant === "home" ? (
            <Link
              href="/products/zc-tower"
              className="rounded-full bg-[#1C1917] px-4 py-1.5 text-xs font-semibold text-[#FAF8F5] transition hover:bg-stone-700"
            >
              Khám phá Z&C Tower
            </Link>
          ) : (
            <a
              href="#finish"
              className="rounded-full bg-[#1C1917] px-4 py-1.5 text-xs font-semibold text-[#FAF8F5] transition hover:bg-stone-700"
            >
              Đặt mua ngay
            </a>
          )}
        </div>
      </div>

      {/* Scroll-linked Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] origin-left bg-gradient-to-r from-[#C8945D] via-[#B47B44] to-[#4A6B5D]"
      />
    </header>
  );
}
