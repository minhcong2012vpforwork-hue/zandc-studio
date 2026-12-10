"use client";

import { useRef, useState, MouseEvent } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  useMotionValueEvent,
  AnimatePresence,
  MotionValue,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Leaf,
  Ruler,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import ScrollInspectorHUD from "@/components/ScrollInspectorHUD";
import { PRODUCTS, ProductItem } from "@/data/products";
import { assetPath } from "@/lib/assets";

function ScrubWord({
  word,
  progress,
  range,
  isHighlight,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  isHighlight: boolean;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const y = useTransform(progress, range, [8, 0]);

  return (
    <span className="relative mr-[0.28em] inline-block">
      <motion.span
        style={{ opacity, y }}
        className={`inline-block will-change-transform ${
          isHighlight ? "text-[#9A6330]" : "text-[#1C1917]"
        }`}
      >
        {word}
      </motion.span>
    </span>
  );
}

function SpotlightSpecCard({
  className = "",
  delay = 0,
  children,
}: {
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handleMouseLeave() {
    mouseX.set(-300);
    mouseY.set(-300);
  }

  const spotlightBg = useMotionTemplate`radial-gradient(340px circle at ${mouseX}px ${mouseY}px, rgba(180, 123, 68, 0.14), transparent 75%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-7 shadow-[0_8px_30px_rgba(120,90,60,0.05)] transition-colors hover:border-[#B47B44]/40 ${className}`}
    >
      <motion.div
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10 flex h-full flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
}

export default function ProductDetailExperience({
  product,
}: {
  product: ProductItem;
}) {
  const detail = product.detailContent!;
  const [showInspector, setShowInspector] = useState(true);
  const [activeStage, setActiveStage] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState(detail.finishes[0]);
  const [ordered, setOrdered] = useState(false);

  // 1. Hero Scroll Tracking
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });
  const heroSmooth = useSpring(heroScroll, { stiffness: 115, damping: 26, mass: 0.4 });
  const heroTitleOpacity = useTransform(heroSmooth, [0, 0.3], [1, 0]);
  const heroTitleY = useTransform(heroSmooth, [0, 0.34], [0, -60]);
  const heroImgScale = useTransform(heroSmooth, [0, 0.65, 1], [0.9, 1.08, 1.15]);
  const heroImgY = useTransform(heroSmooth, [0, 0.65, 1], [28, -10, -34]);
  const heroImgOpacity = useTransform(heroSmooth, [0, 0.86, 1], [1, 1, 0.25]);
  const beatOpacity = useTransform(heroSmooth, [0.42, 0.6, 0.86, 1], [0, 1, 1, 0]);
  const beatY = useTransform(heroSmooth, [0.42, 0.6], [40, 0]);
  const scrollHintOpacity = useTransform(heroSmooth, [0, 0.1], [1, 0]);

  // 2. Manifesto Scroll Tracking
  const manifestoRef = useRef<HTMLElement>(null);
  const { scrollYProgress: manifestoScroll } = useScroll({
    target: manifestoRef,
    offset: ["start 0.78", "end 0.65"],
  });
  const manifestoWords = detail.manifesto.split(" ");
  const highlightSet = new Set(detail.manifestoHighlights);

  // 3. Sticky Feature Showcase Tracking (3 stages)
  const stagesRef = useRef<HTMLElement>(null);
  const { scrollYProgress: stagesScroll } = useScroll({
    target: stagesRef,
    offset: ["start start", "end end"],
  });
  const stagesSmooth = useSpring(stagesScroll, { stiffness: 110, damping: 26 });
  useMotionValueEvent(stagesScroll, "change", (latest) => {
    if (latest < 0.34) setActiveStage(0);
    else if (latest < 0.68) setActiveStage(1);
    else setActiveStage(2);
  });

  const stageImgScale = useTransform(stagesSmooth, [0, 0.5, 1], [1, 1.09, 1.14]);
  const stageImgX = useTransform(stagesSmooth, [0, 0.5, 1], ["0%", "-2%", "2%"]);
  const barHeight = useTransform(stagesSmooth, [0, 1], ["0%", "100%"]);

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id);

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#1C1917]">
      <Navbar
        variant="detail"
        showInspector={showInspector}
        onToggleInspector={() => setShowInspector((prev) => !prev)}
      />

      {/* SECTION 1: Hero Dolly Zoom */}
      <section id="hero" ref={heroRef} className="relative h-[210vh] bg-[#FAF8F5]">
        <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-6 pt-14">
          <div className="pointer-events-none absolute h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-[#E9D5BC]/70 via-[#F5E8D5]/60 to-[#D7E4DC]/50 blur-[110px]" />

          <motion.div
            style={{ opacity: heroTitleOpacity, y: heroTitleY }}
            className="relative z-20 text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#B47B44]/25 bg-white/85 px-3.5 py-1 text-xs font-medium text-[#8F5B29] shadow-sm"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#4A6B5D]" />
              <span>{detail.heroTagline}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl font-semibold tracking-tight text-[#1C1917] sm:text-6xl md:text-7xl"
            >
              {product.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-4 max-w-xl text-base text-stone-600 sm:text-lg"
            >
              {product.description}
            </motion.p>
          </motion.div>

          <motion.div
            style={{ scale: heroImgScale, y: heroImgY, opacity: heroImgOpacity }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 0.9 }}
            transition={{ duration: 1, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 mt-3 w-full max-w-3xl"
          >
            <div className="overflow-hidden rounded-[2rem] shadow-[0_30px_80px_rgba(120,90,60,0.14)]">
              <img
                src={assetPath(product.image)}
                alt={product.name}
                className="mx-auto max-h-[54vh] w-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            style={{ opacity: beatOpacity, y: beatY }}
            className="pointer-events-none absolute bottom-16 z-20 max-w-2xl rounded-3xl border border-stone-200/80 bg-[#FAF8F5]/92 px-7 py-5 text-center shadow-lg backdrop-blur-md"
          >
            <p className="text-2xl font-semibold tracking-tight text-[#1C1917] sm:text-3xl">
              {detail.heroBeatTitle}{" "}
              <span className="text-[#9A6330]">{detail.heroBeatHighlight}</span>
            </p>
            <p className="mt-1.5 text-sm text-stone-600">
              {detail.heroBeatSubtitle}
            </p>
          </motion.div>

          <motion.div
            style={{ opacity: scrollHintOpacity }}
            className="absolute bottom-6 z-20 flex flex-col items-center gap-1 text-xs font-medium text-stone-400"
          >
            <span>Cuộn để khám phá chi tiết thiết kế</span>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="h-4 w-4" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: Kinetic Typography Manifesto */}
      <section
        id="manifesto"
        ref={manifestoRef}
        className="relative h-[180vh] bg-[#F4EFE6] px-6"
      >
        <div className="sticky top-0 flex h-screen items-center justify-center">
          <div className="mx-auto max-w-4xl">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#4A6B5D]">
              01 / Triết lý thiết kế Z&C Studio
            </p>
            <h2 className="text-3xl font-semibold leading-[1.3] tracking-tight sm:text-5xl md:text-[3.3rem]">
              {manifestoWords.map((word, idx) => {
                const start = idx / manifestoWords.length;
                const end = start + 1 / manifestoWords.length;
                const clean = word.replace(/[.,—]/g, "").toLowerCase();
                return (
                  <ScrubWord
                    key={`${word}-${idx}`}
                    word={word}
                    progress={manifestoScroll}
                    range={[start, end]}
                    isHighlight={highlightSet.has(clean)}
                  />
                );
              })}
            </h2>
          </div>
        </div>
      </section>

      {/* SECTION 3: Sticky 3-Stage Feature Deep-Dive */}
      <section
        id="modes"
        ref={stagesRef}
        className="relative h-[280vh] bg-[#FAF8F5]"
      >
        <div className="sticky top-0 flex h-screen items-center overflow-hidden px-6 pt-14">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="relative z-20 lg:col-span-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#9A6330]">
                02 / Chi tiết công năng nổi bật
              </p>

              <div className="relative flex gap-4">
                <div className="relative mt-1 hidden w-[3px] shrink-0 overflow-hidden rounded-full bg-stone-200 sm:block">
                  <motion.div
                    style={{ height: barHeight }}
                    className="w-full bg-gradient-to-b from-[#C8945D] via-[#B47B44] to-[#4A6B5D]"
                  />
                </div>

                <div className="space-y-3.5">
                  {detail.stages.map((stage, idx) => {
                    const isActive = activeStage === idx;
                    return (
                      <motion.div
                        key={stage.title}
                        animate={{
                          opacity: isActive ? 1 : 0.36,
                          x: isActive ? 0 : -4,
                        }}
                        transition={{ duration: 0.3 }}
                        className={`rounded-2xl border p-4 transition-colors ${
                          isActive
                            ? "border-[#B47B44]/30 bg-white shadow-[0_10px_30px_rgba(120,90,60,0.08)]"
                            : "border-transparent bg-transparent"
                        }`}
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#9A6330]">
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>{stage.badge}</span>
                        </div>
                        <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#1C1917] sm:text-xl">
                          {stage.title}
                        </h3>
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                              {stage.description}
                            </p>
                            <div className="mt-3 inline-flex items-baseline gap-2 rounded-xl bg-[#F4EFE6] px-3 py-1.5">
                              <span className="text-base font-semibold text-[#1C1917]">
                                {stage.metric}
                              </span>
                              <span className="text-xs text-stone-600">
                                {stage.metricLabel}
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="relative aspect-[4/3] max-h-[68vh] w-full overflow-hidden rounded-[2rem] border border-stone-200/80 bg-[#F4EFE6] shadow-[0_28px_70px_rgba(120,90,60,0.14)] lg:col-span-7">
              <motion.img
                style={{ scale: stageImgScale, x: stageImgX }}
                src={assetPath(product.image)}
                alt={product.name}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute bottom-4 right-4 z-20 flex items-center gap-2 rounded-full border border-white/60 bg-[#FAF8F5]/85 px-4 py-1.5 text-xs font-semibold text-[#1C1917] shadow-sm backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#4A6B5D]" />
                <span>Điểm nổi bật 0{activeStage + 1} / 03</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Safety & Craftsmanship Bento Grid */}
      <section id="safety" className="relative bg-[#F4EFE6] px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="mb-14 max-w-2xl"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#4A6B5D]">
              03 / Thông số & Vật liệu chuẩn Châu Âu
            </p>
            <h2 className="text-4xl font-semibold tracking-tight text-[#1C1917] sm:text-5xl">
              An tâm trong từng chi tiết gỗ.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
            {/* Macro Birch Craftsmanship Card */}
            <SpotlightSpecCard className="md:col-span-4" delay={0.05}>
              <div className="grid h-full grid-cols-1 items-center gap-6 sm:grid-cols-12">
                <div className="flex h-full flex-col justify-between sm:col-span-7">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#F4EFE6] px-3 py-1 text-xs font-semibold text-[#8F5B29]">
                    <Leaf className="h-3.5 w-3.5 text-[#4A6B5D]" />
                    {product.material}
                  </span>
                  <div className="mt-8">
                    <p className="text-3xl font-semibold tracking-tight text-[#1C1917]">
                      Hoàn thiện thủ công siêu mịn
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-stone-600">
                      Từng cạnh gỗ được chà nhám 4 bước và bo tròn mịn màng, phủ
                      dầu sáp gốc nước không mùi để bảo vệ làn da nhạy cảm của
                      bé.
                    </p>
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl border border-stone-200/80 sm:col-span-5">
                  <img
                    src={assetPath("/images/tower-detail.jpg")}
                    alt="Cận cảnh gỗ Bạch Dương Z&C Studio"
                    className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </SpotlightSpecCard>

            {/* First Spec Card */}
            <SpotlightSpecCard className="md:col-span-2" delay={0.12}>
              <span className="text-xs font-semibold text-[#9A6330]">
                {detail.specs[0].label}
              </span>
              <div className="mt-10">
                <p className="text-5xl font-semibold tracking-tight text-[#1C1917]">
                  {detail.specs[0].value}
                  {detail.specs[0].unit && (
                    <span className="text-2xl text-stone-400">
                      {" "}
                      {detail.specs[0].unit}
                    </span>
                  )}
                </p>
                <p className="mt-2 text-sm text-stone-600">
                  {detail.specs[0].detail}
                </p>
              </div>
            </SpotlightSpecCard>

            {/* Remaining 3 Spec Cards */}
            {detail.specs.slice(1).map((spec, idx) => (
              <SpotlightSpecCard
                key={spec.label}
                className="md:col-span-2"
                delay={0.18 + idx * 0.06}
              >
                <span className="text-xs font-semibold text-[#4A6B5D]">
                  {spec.label}
                </span>
                <div className="mt-10">
                  <p className="text-3xl font-semibold tracking-tight text-[#1C1917]">
                    {spec.value}
                    {spec.unit && (
                      <span className="text-lg text-stone-400"> {spec.unit}</span>
                    )}
                  </p>
                  <p className="mt-2 text-sm text-stone-600">{spec.detail}</p>
                </div>
              </SpotlightSpecCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Wood Finish Selector & CTA */}
      <section
        id="finish"
        className="relative overflow-hidden border-t border-stone-200/80 bg-[#FAF8F5] px-6 py-28"
      >
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#9A6330]">
            04 / Chọn sắc gỗ cho tổ ấm
          </p>
          <h2 className="text-4xl font-semibold tracking-tight text-[#1C1917] sm:text-5xl">
            Đặt mua {product.name}
          </h2>

          <div className="relative mx-auto my-12 flex max-w-2xl items-center justify-center">
            <motion.div
              animate={{ backgroundColor: selectedFinish.glow }}
              transition={{ duration: 0.6 }}
              className="pointer-events-none absolute h-72 w-72 rounded-full blur-[100px]"
            />
            <div className="relative z-10 overflow-hidden rounded-[2rem] border border-stone-200/80 bg-white shadow-[0_24px_60px_rgba(120,90,60,0.12)]">
              <motion.img
                key={selectedFinish.id}
                src={assetPath(product.image)}
                alt={`${product.name} ${selectedFinish.name}`}
                initial={{ opacity: 0.65, scale: 0.97 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  filter: selectedFinish.filter,
                }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="max-h-[380px] w-full object-cover"
              />
            </div>
          </div>

          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-stone-200 bg-white p-1.5 shadow-sm">
            {detail.finishes.map((finish) => {
              const isActive = finish.id === selectedFinish.id;
              return (
                <button
                  key={finish.id}
                  type="button"
                  onClick={() => {
                    setSelectedFinish(finish);
                    setOrdered(false);
                  }}
                  className="relative flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm"
                >
                  {isActive && (
                    <motion.span
                      layoutId={`finish-${product.id}`}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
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

          <div className="mt-8 flex flex-col items-center justify-center gap-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedFinish.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-1"
              >
                <p className="text-sm text-stone-600">
                  <span className="font-semibold text-[#1C1917]">
                    {selectedFinish.label}
                  </span>{" "}
                  · {product.ageRange}
                </p>
                <p className="text-3xl font-semibold tracking-tight text-[#1C1917]">
                  {selectedFinish.price}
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
                  <span>Đã thêm {product.name} vào giỏ hàng (Demo)</span>
                </>
              ) : (
                <>
                  <span>Đặt mua {product.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </motion.button>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-stone-500">
              <span className="inline-flex items-center gap-1.5">
                <Ruler className="h-3.5 w-3.5 text-[#9A6330]" />
                Kích thước: {product.dimensions}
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

      {/* SECTION 6: Related Products Strip */}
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
            {relatedProducts.map((item) => (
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

      <footer className="border-t border-stone-200/80 bg-[#FAF8F5] px-6 py-10 text-xs text-stone-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-medium text-stone-700 transition hover:text-[#9A6330]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Quay lại trang chủ Z&C Studio</span>
          </Link>
          <p>Z&C Studio (Zack & Cody) — {product.name}</p>
        </div>
      </footer>

      <ScrollInspectorHUD visible={showInspector} />
    </main>
  );
}
