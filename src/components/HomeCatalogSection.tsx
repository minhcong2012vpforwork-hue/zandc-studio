"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  X,
  Ruler,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  ProductCategory,
  ProductItem,
} from "@/data/products";
import { assetPath } from "@/lib/assets";

export default function HomeCatalogSection() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("all");
  const [quickView, setQuickView] = useState<ProductItem | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  const filteredProducts =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section id="catalog" className="relative bg-[#FAF8F5] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        {/* Header & Category Filter */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#9A6330]">
              Bộ sưu tập Montessori
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-5xl">
              Nội thất gỗ cho từng giai đoạn lớn khôn.
            </h2>
          </div>

          {/* Shared-element layoutId Filter Pills */}
          <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-stone-200 bg-white p-1.5 shadow-sm">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className="relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors"
                >
                  {isActive && (
                    <motion.span
                      layoutId="catalogCategory"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#1C1917]"
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      isActive
                        ? "text-[#FAF8F5]"
                        : "text-stone-600 hover:text-stone-900"
                    }`}
                  >
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Product Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -5 }}
                className="group flex flex-col overflow-hidden rounded-[2rem] border border-stone-200/90 bg-white shadow-[0_10px_35px_rgba(120,90,60,0.06)] transition-shadow hover:border-[#B47B44]/40 hover:shadow-[0_20px_50px_rgba(120,90,60,0.12)]"
              >
                {/* Product Image */}
                <Link
                  href={product.route}
                  className="relative block aspect-[4/3] overflow-hidden bg-[#F4EFE6]"
                >
                  <img
                    src={assetPath(product.image)}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="rounded-full border border-white/60 bg-[#FAF8F5]/90 px-3 py-1 text-[11px] font-semibold text-stone-700 backdrop-blur-md">
                      {product.ageRange}
                    </span>
                    {product.badge && (
                      <span className="rounded-full bg-[#1C1917]/90 px-3 py-1 text-[11px] font-semibold text-[#FAF8F5] backdrop-blur-md">
                        {product.badge}
                      </span>
                    )}
                  </div>
                </Link>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-[#9A6330]">
                          {product.categoryLabel}
                        </p>
                        <h3 className="mt-1 text-2xl font-semibold tracking-tight text-[#1C1917]">
                          {product.name}
                        </h3>
                      </div>
                      <p className="shrink-0 text-lg font-semibold text-[#1C1917]">
                        {product.price}
                      </p>
                    </div>

                    <p className="mt-2 text-sm text-stone-600">
                      {product.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-5">
                    <span className="text-xs text-stone-400">
                      {product.dimensions}
                    </span>

                    <div className="flex items-center gap-2">
                      {product.id !== "zc-tower" && (
                        <button
                          type="button"
                          onClick={() => {
                            setQuickView(product);
                            setAddedId(null);
                          }}
                          className="rounded-full border border-stone-200 bg-[#FAF8F5] px-3.5 py-2.5 text-xs font-medium text-stone-600 transition hover:border-stone-400 hover:text-stone-900"
                        >
                          Xem nhanh
                        </button>
                      )}
                      <Link
                        href={product.route}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1917] px-5 py-2.5 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#9A6330]"
                      >
                        <span>Xem chi tiết</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Quick View Modal cho các sản phẩm khác trong hệ sinh thái */}
      <AnimatePresence>
        {quickView && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickView(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-[2rem] border border-stone-200 bg-[#FAF8F5] shadow-2xl md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setQuickView(null)}
                className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-stone-700 shadow-sm transition hover:bg-white"
                aria-label="Đóng"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="bg-[#F4EFE6] md:col-span-6">
                <img
                  src={assetPath(quickView.image)}
                  alt={quickView.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-7 md:col-span-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4EFE6] px-3 py-1 text-[11px] font-semibold text-[#9A6330]">
                    <Sparkles className="h-3 w-3" />
                    {quickView.categoryLabel} · {quickView.ageRange}
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#1C1917]">
                    {quickView.name}
                  </h3>
                  <p className="mt-1 text-xl font-semibold text-[#9A6330]">
                    {quickView.price}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600">
                    {quickView.description}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs text-stone-700">
                    {quickView.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4A6B5D]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 space-y-1.5 border-t border-stone-200 pt-4 text-xs text-stone-500">
                    <p className="flex items-center gap-1.5">
                      <Ruler className="h-3.5 w-3.5 text-[#9A6330]" />
                      Kích thước: {quickView.dimensions}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#4A6B5D]" />
                      {quickView.material}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setAddedId(quickView.id)}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1917] px-6 py-3 text-xs font-semibold text-[#FAF8F5] transition hover:bg-stone-800"
                >
                  {addedId === quickView.id ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span>Đã thêm vào giỏ hàng (Demo)</span>
                    </>
                  ) : (
                    <>
                      <span>Đặt mua {quickView.name}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
