"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Leaf,
  HeartHandshake,
  Sparkles,
  Star,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import HomeCatalogSection from "@/components/HomeCatalogSection";
import { assetPath } from "@/lib/assets";

const PILLARS = [
  {
    icon: Leaf,
    title: "100% Gỗ Bạch Dương chuẩn E0",
    description:
      "Tuyển chọn gỗ ván ép Bạch Dương dày 18mm bền chắc, vân sáng mịn tự nhiên, phủ dầu sáp gốc nước không mùi và an toàn tuyệt đối.",
  },
  {
    icon: ShieldCheck,
    title: "An toàn Châu Âu EN71",
    description:
      "Bo tròn 100% các góc cạnh, kiểm định tải trọng tới 70kg và trang bị chân đế chống lật Anti-Tip cho mọi sản phẩm vận động.",
  },
  {
    icon: HeartHandshake,
    title: "Thiết kế lớn lên cùng bé",
    description:
      "Mỗi sản phẩm đều đa công năng hoặc tăng chỉnh được chiều cao — đồng hành bền bỉ cùng tuổi thơ của bé từ 1 đến 6 tuổi.",
  },
];

const REVIEWS = [
  {
    quote:
      "Bé nhà mình 18 tháng mê tít Z&C Tower 4-in-1. Sáng tự đứng rửa tay, chiều mẹ gập xuống làm bàn vẽ, tối gắn ván trượt chơi không chịu rời.",
    author: "Chị Minh Anh · Q.2, TP.HCM",
    product: "Z&C Tower 4-in-1",
  },
  {
    quote:
      "Gỗ chà nhám cực mịn, không hề có mùi sơn khó chịu. Kết cấu chắc chắn đến mức bố 68kg đứng thử lên tháp vẫn không rung lắc.",
    author: "Anh Hoàng Nam · Tây Hồ, Hà Nội",
    product: "Z&C Tower & Pikler Triangle",
  },
  {
    quote:
      "Đặt cả bộ tháp và kệ sách vào phòng khách nhìn sang hẳn lên như nhà mẫu Scandinavian, mà con lại tự giác cất đồ chơi mỗi tối.",
    author: "Chị Thảo Vy · Hải Châu, Đà Nẵng",
    product: "Z&C Montessori Shelf",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#1C1917]">
      <Navbar variant="home" />

      {/* 1. Editorial Brand Hero */}
      <section className="relative overflow-hidden px-6 pt-28 pb-20 sm:pt-36 sm:pb-28">
        {/* Warm Morning Sunlight Glow */}
        <div className="pointer-events-none absolute top-0 left-1/2 h-[540px] w-[740px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#EAD6BC]/65 via-[#F5E9D8]/60 to-[#D8E5DD]/45 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B47B44]/25 bg-white/85 px-4 py-1.5 text-xs font-semibold text-[#8F5B29] shadow-sm backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#4A6B5D]" />
            <span>Z&C Studio (Zack & Cody) · Nội thất Montessori cho bé 1 – 6 tuổi</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-4xl text-5xl font-semibold leading-[1.08] tracking-tight text-[#1C1917] sm:text-7xl"
          >
            Không gian tự lập,{" "}
            <span className="bg-gradient-to-r from-[#B47B44] via-[#9A6330] to-[#4A6B5D] bg-clip-text text-transparent">
              lớn lên cùng bé.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg"
          >
            Z&C Studio — lấy cảm hứng từ hành trình lớn khôn của hai anh em Zack
            & Cody — mang đến nội thất gỗ Montessori tinh giản chuẩn Bắc Âu, an
            toàn tuyệt đối để bé tự tin khám phá mỗi ngày.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            <a
              href="#catalog"
              className="inline-flex items-center gap-2 rounded-full bg-[#1C1917] px-7 py-3.5 text-sm font-semibold text-[#FAF8F5] shadow-[0_14px_30px_rgba(28,25,23,0.18)] transition hover:bg-stone-800"
            >
              <span>Khám phá bộ sưu tập</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <Link
              href="/products/zc-tower"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/85 px-7 py-3.5 text-sm font-semibold text-[#1C1917] shadow-sm transition hover:border-[#B47B44] hover:text-[#9A6330]"
            >
              <span>Xem Flagship Z&C Tower 4-in-1</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Flagship Spotlight Banner — LUMI Tower 4-in-1 */}
      <section id="featured" className="px-6 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 overflow-hidden rounded-[2.5rem] border border-stone-200/90 bg-[#F4EFE6] p-7 shadow-[0_24px_70px_rgba(120,90,60,0.08)] sm:p-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-[#9A6330] shadow-sm">
              Sản phẩm biểu tượng · Bestseller
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-5xl">
              Z&C Tower 4-in-1
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">
              Chỉ một chiếc tháp gỗ Bạch Dương duy nhất nhưng biến hóa mượt mà
              thành 4 không gian: phụ mẹ làm bếp, bàn học sáng tạo, ghế ăn dặm
              và cầu trượt vận động tại nhà.
            </p>

            {/* 4 mini mode pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "01. Tháp phụ bếp",
                "02. Bàn ghế học tập",
                "03. Ghế ăn dặm",
                "04. Cầu trượt",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-stone-300/80 bg-white/80 px-3 py-1 text-xs font-medium text-stone-700"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/products/zc-tower"
                className="inline-flex items-center gap-2 rounded-full bg-[#1C1917] px-6 py-3.5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#9A6330]"
              >
                <span>Xem trang chi tiết Scroll-telling</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="text-sm font-semibold text-stone-700">
                Từ 2.890.000₫
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Link
              href="/products/zc-tower"
              className="group block overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-lg"
            >
              <img
                src={assetPath("/images/tower-hero.jpg")}
                alt="Z&C Tower 4-in-1 Flagship"
                className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* 3. Interactive Product Catalog Grid */}
      <HomeCatalogSection />

      {/* 4. 3 Brand Pillars (Cam kết an toàn & vật liệu) */}
      <section id="pillars" className="bg-[#F4EFE6] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#4A6B5D]">
              Tiêu chuẩn Z&C Studio
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-5xl">
              An toàn là nền tảng. Thẩm mỹ là niềm vui mỗi ngày.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="rounded-3xl border border-stone-200/80 bg-white p-8 shadow-sm"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F4EFE6] text-[#9A6330]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#1C1917]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Parent Reviews */}
      <section className="bg-[#FAF8F5] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#9A6330]">
              Hơn 2.400 gia đình tin chọn
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
              Ba mẹ nói gì về Z&C Studio?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEWS.map((review, i) => (
              <motion.div
                key={review.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="flex flex-col justify-between rounded-3xl border border-stone-200/80 bg-white p-7 shadow-sm"
              >
                <div>
                  <div className="mb-4 flex gap-1 text-[#C8945D]">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-stone-700">
                    “{review.quote}”
                  </p>
                </div>
                <div className="mt-6 border-t border-stone-100 pt-4">
                  <p className="text-xs font-semibold text-[#1C1917]">
                    {review.author}
                  </p>
                  <p className="text-[11px] text-stone-400">{review.product}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200/80 bg-[#F4EFE6] px-6 py-12 text-xs text-stone-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-semibold text-stone-800">
            Z&C Studio — Lấy cảm hứng từ Zack & Cody · Nội thất Montessori gỗ
            Bạch Dương
          </p>
          <div className="flex items-center gap-6">
            <a href="#catalog" className="hover:text-stone-900">
              Bộ sưu tập
            </a>
            <Link
              href="/products/zc-tower"
              className="hover:text-stone-900"
            >
              Z&C Tower 4-in-1
            </Link>
            <a href="#pillars" className="hover:text-stone-900">
              Tiêu chuẩn an toàn
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
