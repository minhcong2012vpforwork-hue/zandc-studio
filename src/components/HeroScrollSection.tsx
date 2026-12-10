"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ChevronDown, ShieldCheck } from "lucide-react";
import { assetPath } from "@/lib/assets";

/**
 * KỸ THUẬT 1: Scroll-Linked Hero Zoom & Warm Parallax Split
 * - Container cao 220vh với khung sticky 100vh bên trong.
 * - Khi cuộn, tiêu đề nhẹ nhàng rút lên trên, sản phẩm phóng to tập trung vào dáng gỗ
 *   và hiện beat thông điệp thứ 2 ("1 chiếc tháp. 4 không gian trưởng thành.").
 */
export default function HeroScrollSection() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.4,
  });

  // Beat 1: Headline thu nhẹ và mờ dần
  const titleOpacity = useTransform(smoothProgress, [0, 0.3], [1, 0]);
  const titleY = useTransform(smoothProgress, [0, 0.34], [0, -64]);
  const titleScale = useTransform(smoothProgress, [0, 0.34], [1, 0.94]);

  // Hero Visual: Dolly Zoom mượt mà
  const imageScale = useTransform(smoothProgress, [0, 0.65, 1], [0.9, 1.08, 1.16]);
  const imageY = useTransform(smoothProgress, [0, 0.65, 1], [32, -12, -38]);
  const imageOpacity = useTransform(smoothProgress, [0, 0.86, 1], [1, 1, 0.25]);

  // Ambient Warm Sunlight Glow
  const glowScale = useTransform(smoothProgress, [0, 0.7], [0.85, 1.35]);
  const glowOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.35, 0.6, 0.2]);

  // Beat 2: Thông điệp 4-in-1 xuất hiện ở nửa sau hành trình cuộn
  const secondBeatOpacity = useTransform(
    smoothProgress,
    [0.42, 0.6, 0.86, 1],
    [0, 1, 1, 0]
  );
  const secondBeatY = useTransform(smoothProgress, [0.42, 0.6], [42, 0]);

  const scrollHintOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-[220vh] bg-[#FAF8F5]"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-6 pt-14">
        {/* Ánh nắng sáng ấm kiểu Scandinavian */}
        <motion.div
          style={{ scale: glowScale, opacity: glowOpacity }}
          className="pointer-events-none absolute h-[520px] w-[520px] rounded-full bg-gradient-to-tr from-[#E9D5BC]/70 via-[#F5E8D5]/60 to-[#D7E4DC]/50 blur-[110px]"
        />

        {/* Beat 1: Headline mở đầu */}
        <motion.div
          style={{ opacity: titleOpacity, y: titleY, scale: titleScale }}
          className="relative z-20 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#B47B44]/25 bg-white/80 px-3.5 py-1 text-xs font-medium text-[#8F5B29] shadow-sm backdrop-blur-sm"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#4A6B5D]" />
            <span>Chuẩn an toàn Châu Âu EN71 · Bé từ 1 – 6 tuổi</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl font-semibold tracking-tight text-[#1C1917] sm:text-7xl md:text-8xl"
          >
            Z&C Tower{" "}
            <span className="bg-gradient-to-r from-[#B47B44] to-[#7A512A] bg-clip-text text-transparent">
              4-in-1
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-4 max-w-xl text-base text-stone-600 sm:text-lg"
          >
            Tháp học tập Montessori từ gỗ Bạch Dương tự nhiên. Mua một lần, đồng
            hành trọn vẹn năm năm đầu đời của bé.
          </motion.p>
        </motion.div>

        {/* Hero Product Visual với hiệu ứng Dolly Zoom */}
        <motion.div
          style={{ scale: imageScale, y: imageY, opacity: imageOpacity }}
          initial={{ opacity: 0, scale: 0.84 }}
          animate={{ opacity: 1, scale: 0.9 }}
          transition={{ duration: 1.05, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mt-2 w-full max-w-3xl"
        >
          <div className="relative overflow-hidden rounded-[2rem] shadow-[0_30px_80px_rgba(120,90,60,0.14)]">
            <img
              src={assetPath("/images/tower-hero.jpg")}
              alt="Z&C Tower 4-in-1 Montessori Learning Tower"
              className="mx-auto max-h-[54vh] w-full object-cover"
            />
          </div>
        </motion.div>

        {/* Beat 2: Thông điệp xuất hiện khi sản phẩm đã phóng to */}
        <motion.div
          style={{ opacity: secondBeatOpacity, y: secondBeatY }}
          className="pointer-events-none absolute bottom-16 z-20 max-w-2xl rounded-3xl border border-stone-200/80 bg-[#FAF8F5]/90 px-7 py-5 text-center shadow-lg backdrop-blur-md"
        >
          <p className="text-2xl font-semibold tracking-tight text-[#1C1917] sm:text-3xl">
            Một thiết kế gỗ tinh giản.{" "}
            <span className="text-[#9A6330]">Bốn cách bé khám phá thế giới.</span>
          </p>
          <p className="mt-1.5 text-sm text-stone-600">
            Chuyển đổi giữa Tháp phụ bếp, Bàn học, Ghế ăn dặm và Cầu trượt chỉ
            trong 10 giây — không cần bất kỳ dụng cụ nào.
          </p>
        </motion.div>

        {/* Scroll Hint */}
        <motion.div
          style={{ opacity: scrollHintOpacity }}
          className="absolute bottom-6 z-20 flex flex-col items-center gap-1 text-xs font-medium text-stone-400"
        >
          <span>Cuộn để xem 4 chế độ biến hình</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-4 w-4" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
