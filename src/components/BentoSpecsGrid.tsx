"use client";

import { MouseEvent } from "react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import {
  ShieldCheck,
  Leaf,
  Weight,
  Lock,
  Sparkles,
  Clock,
} from "lucide-react";
import { assetPath } from "@/lib/assets";

/**
 * KỸ THUẬT 4: Warm Apple Bento Grid + Mouse-Tracking Spotlight + Viewport Stagger
 * - Ánh sáng màu gỗ sồi ấm bám theo chuột qua `useMotionValue` + `useMotionTemplate`
 *   mà không gây React re-render.
 * - Tập trung làm nổi bật 5 yếu tố phụ huynh quan tâm nhất: gỗ Bạch Dương 18mm,
 *   tải trọng 70kg, chuẩn sơn EN71, chốt khóa 2 lớp chống lật và bo tròn 100%.
 */
interface BentoCardProps {
  className?: string;
  delay?: number;
  children: React.ReactNode;
}

function SpotlightCard({ className = "", delay = 0, children }: BentoCardProps) {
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
      initial={{ opacity: 0, y: 26, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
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

export default function BentoSpecsGrid() {
  return (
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
            03 / An toàn & Vật liệu chuẩn Châu Âu
          </p>
          <h2 className="text-4xl font-semibold tracking-tight text-[#1C1917] sm:text-5xl">
            Chế tác tỉ mỉ từng góc bo.{" "}
            <span className="text-stone-500">An tâm tuyệt đối cho ba mẹ.</span>
          </h2>
        </motion.div>

        {/* Asymmetric Apple Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          {/* Card 1: Gỗ Bạch Dương 18mm + ảnh macro vân gỗ (4 cột) */}
          <SpotlightCard className="md:col-span-4" delay={0.05}>
            <div className="grid h-full grid-cols-1 items-center gap-6 sm:grid-cols-12">
              <div className="flex h-full flex-col justify-between sm:col-span-7">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#F4EFE6] px-3 py-1 text-xs font-semibold text-[#8F5B29]">
                  <Leaf className="h-3.5 w-3.5 text-[#4A6B5D]" />
                  Gỗ Bạch Dương nguyên bản 18mm
                </span>
                <div className="mt-8">
                  <p className="text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
                    Birch Plywood chuẩn E0
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600">
                    Chà nhám thủ công 4 bước siêu mịn, không dằm gỗ. Phủ dầu sáp
                    gốc nước không mùi, chống thấm nhẹ và an toàn ngay cả khi bé
                    gặm nướu.
                  </p>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-stone-200/80 sm:col-span-5">
                <img
                  src={assetPath("/images/tower-detail.jpg")}
                  alt="Cận cảnh bo góc gỗ Bạch Dương và chốt khóa an toàn"
                  className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2: Tải trọng 70kg (2 cột) */}
          <SpotlightCard className="md:col-span-2" delay={0.12}>
            <div className="flex items-center justify-between">
              <Weight className="h-7 w-7 text-[#9A6330]" />
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#4A6B5D]">
                Anti-Tip
              </span>
            </div>
            <div className="mt-10">
              <p className="text-5xl font-semibold tracking-tight text-[#1C1917]">
                70<span className="text-2xl text-stone-400"> kg</span>
              </p>
              <p className="mt-2 text-sm text-stone-600">
                Chân đế chữ A mở rộng chống lật. Cả người lớn đứng thử vẫn vững
                chãi không rung lắc.
              </p>
            </div>
          </SpotlightCard>

          {/* Card 3: Chuẩn an toàn EN71 (2 cột) */}
          <SpotlightCard className="md:col-span-2" delay={0.18}>
            <ShieldCheck className="h-7 w-7 text-[#4A6B5D]" />
            <div className="mt-10">
              <p className="text-3xl font-semibold tracking-tight text-[#1C1917]">
                EN71 & ASTM
              </p>
              <p className="mt-2 text-sm text-stone-600">
                0% Formaldehyde, không chì, không kim loại nặng. Đạt chuẩn đồ
                chơi an toàn cho trẻ nhỏ.
              </p>
            </div>
          </SpotlightCard>

          {/* Card 4: Chốt khóa 2 lớp (2 cột) */}
          <SpotlightCard className="md:col-span-2" delay={0.24}>
            <Lock className="h-7 w-7 text-[#9A6330]" />
            <div className="mt-10">
              <p className="text-3xl font-semibold tracking-tight text-[#1C1917]">
                Khóa kép 2 lớp
              </p>
              <p className="mt-2 text-sm text-stone-600">
                Chốt kim loại thép không gỉ khóa chặt hai bên hông — bé không
                thể tự ý mở chốt khi đang đứng.
              </p>
            </div>
          </SpotlightCard>

          {/* Card 5: Trọng lượng & Lắp ráp (2 cột) */}
          <SpotlightCard className="md:col-span-2" delay={0.3}>
            <div className="flex items-center gap-3">
              <Clock className="h-6 w-6 text-[#9A6330]" />
              <Sparkles className="h-6 w-6 text-[#4A6B5D]" />
            </div>
            <div className="mt-10">
              <p className="text-3xl font-semibold tracking-tight text-[#1C1917]">
                9.5 kg · 15 phút
              </p>
              <p className="mt-2 text-sm text-stone-600">
                Đủ đầm để chống xê dịch nhưng vẫn nhẹ để mẹ dễ dàng di chuyển từ
                bếp sang phòng khách.
              </p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
