"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Truck, ShieldCheck, Ruler } from "lucide-react";
import { assetPath } from "@/lib/assets";

/**
 * KỸ THUẬT 5: Shared-Element `layoutId` Finish Switcher & Warm Color Morphing
 * - Trượt pill chọn màu gỗ mượt bằng `layoutId="activeWoodFinish"`.
 * - Hiển thị giá bán, kích thước chuẩn và chính sách bảo hành rõ ràng cho phụ huynh.
 */
const FINISHES = [
  {
    id: "natural-birch",
    name: "Natural Birch",
    label: "Gỗ Bạch Dương Tự Nhiên",
    swatch: "#E5CFAF",
    glow: "rgba(229, 207, 175, 0.55)",
    filter: "brightness(1) saturate(1)",
    price: "2.890.000₫",
  },
  {
    id: "warm-white",
    name: "Warm Ivory",
    label: "Trắng Kem Scandinavian",
    swatch: "#F3EFE8",
    glow: "rgba(231, 224, 212, 0.65)",
    filter: "brightness(1.08) saturate(0.42) contrast(0.97)",
    price: "3.090.000₫",
  },
  {
    id: "honey-oak",
    name: "Honey Oak",
    label: "Gỗ Sồi Mật Ong",
    swatch: "#C6945E",
    glow: "rgba(198, 148, 94, 0.35)",
    filter: "brightness(0.95) sepia(0.26) saturate(1.25)",
    price: "3.190.000₫",
  },
];

export default function FinishSelector() {
  const [selected, setSelected] = useState(FINISHES[0]);
  const [ordered, setOrdered] = useState(false);

  return (
    <section
      id="finish"
      className="relative overflow-hidden border-t border-stone-200/80 bg-[#FAF8F5] px-6 py-28"
    >
      <div className="mx-auto max-w-5xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#9A6330]">
          04 / Chọn sắc gỗ cho tổ ấm
        </p>
        <h2 className="text-4xl font-semibold tracking-tight text-[#1C1917] sm:text-5xl">
          Hòa quyện mọi không gian nội thất.
        </h2>

        {/* Khung hiển thị sản phẩm đổi sắc gỗ */}
        <div className="relative mx-auto my-12 flex max-w-2xl items-center justify-center">
          <motion.div
            animate={{ backgroundColor: selected.glow }}
            transition={{ duration: 0.6 }}
            className="pointer-events-none absolute h-72 w-72 rounded-full blur-[100px]"
          />

          <div className="relative z-10 overflow-hidden rounded-[2rem] border border-stone-200/80 bg-white shadow-[0_24px_60px_rgba(120,90,60,0.12)]">
            <motion.img
              key={selected.id}
              src={assetPath("/images/tower-hero.jpg")}
              alt={`Z&C Tower ${selected.name}`}
              initial={{ opacity: 0.65, scale: 0.97 }}
              animate={{
                opacity: 1,
                scale: 1,
                filter: selected.filter,
              }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-[380px] w-full object-cover"
            />
          </div>
        </div>

        {/* Shared-element layoutId Finish Switcher */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-stone-200 bg-white p-1.5 shadow-sm">
          {FINISHES.map((finish) => {
            const isActive = finish.id === selected.id;
            return (
              <button
                key={finish.id}
                type="button"
                onClick={() => {
                  setSelected(finish);
                  setOrdered(false);
                }}
                className="relative flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm"
              >
                {isActive && (
                  <motion.span
                    layoutId="activeWoodFinish"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#1C1917]"
                  />
                )}
                <span
                  className="relative z-10 h-3.5 w-3.5 rounded-full border border-stone-400/50"
                  style={{ backgroundColor: finish.swatch }}
                />
                <span
                  className={`relative z-10 ${
                    isActive
                      ? "text-[#FAF8F5]"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {finish.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Thông tin giá, kích thước & nút CTA */}
        <div className="mt-8 flex flex-col items-center justify-center gap-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-1"
            >
              <p className="text-sm text-stone-600">
                <span className="font-semibold text-[#1C1917]">
                  {selected.label}
                </span>{" "}
                (Trọn bộ Tháp + Bàn + Khay ăn + Ván trượt)
              </p>
              <p className="text-3xl font-semibold tracking-tight text-[#1C1917]">
                {selected.price}
              </p>
            </motion.div>
          </AnimatePresence>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setOrdered(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#1C1917] px-8 py-3.5 text-sm font-semibold text-[#FAF8F5] shadow-[0_14px_34px_rgba(28,25,23,0.2)] transition hover:bg-stone-800"
          >
            {ordered ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" />
                <span>Đã thêm Z&C Tower vào giỏ hàng (Demo)</span>
              </>
            ) : (
              <>
                <span>Đặt mua Z&C Tower 4-in-1</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </motion.button>

          {/* Chính sách tin cậy cho phụ huynh */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-stone-500">
            <span className="inline-flex items-center gap-1.5">
              <Ruler className="h-3.5 w-3.5 text-[#9A6330]" />
              Kích thước: 42 × 44 × 90 cm
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#4A6B5D]" />
              Bảo hành gỗ & phụ kiện 24 tháng
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5 text-[#9A6330]" />
              Miễn phí giao hàng toàn quốc
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
