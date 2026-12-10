"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { Utensils, Palette, ChefHat, Sparkles } from "lucide-react";
import { assetPath } from "@/lib/assets";

/**
 * KỸ THUẬT 3: Sticky Multi-Stage Scrollytelling (4 Chế độ biến hình 4-in-1)
 * - Container cao 380vh giữ khung hình cố định bằng `sticky top-0 h-screen`.
 * - Khi người dùng cuộn qua từng 25% hành trình, sản phẩm mượt mà crossfade qua 4 công năng:
 *   01. Tháp phụ bếp  ->  02. Bàn ghế học tập  ->  03. Ghế ăn dặm  ->  04. Cầu trượt vận động
 */
const MODES = [
  {
    id: "kitchen",
    badge: "Chế độ 01 · Tháp phụ bếp",
    title: "Cùng ba mẹ nấu ăn & rửa tay",
    description:
      "Đưa bé lên ngang tầm bàn bếp an toàn với 2 thanh chắn bảo vệ lưng. Bé tự tin nhặt rau, trộn bột, rửa tay và học tính tự lập mỗi ngày.",
    metric: "90 cm",
    metricLabel: "Vừa chuẩn mặt bàn bếp",
    image: "/images/tower-hero.jpg",
    icon: ChefHat,
  },
  {
    id: "desk",
    badge: "Chế độ 02 · Bàn ghế học tập",
    title: "Gập ngang thành góc sáng tạo",
    description:
      "Mở chốt khóa an toàn và gập ngang trong 10 giây — lập tức biến thành bộ bàn ghế gỗ vững chắc để bé tập vẽ, xếp Lego hay đọc sách.",
    metric: "10 giây",
    metricLabel: "Chuyển đổi không cần tua vít",
    image: "/images/tower-table.jpg",
    icon: Palette,
  },
  {
    id: "highchair",
    badge: "Chế độ 03 · Ghế ăn dặm cao",
    title: "Ngồi ăn ngang tầm cả gia đình",
    description:
      "Lắp khay ăn gỗ bo tròn dễ vệ sinh hoặc đẩy sát bàn ăn lớn. Giúp bé hình thành thói quen tự xúc ăn tập trung và gắn kết bữa cơm nhà.",
    metric: "1 – 6 tuổi",
    metricLabel: "Thay thế ghế ăn dặm truyền thống",
    image: "/images/tower-highchair.jpg",
    icon: Utensils,
  },
  {
    id: "slide",
    badge: "Chế độ 04 · Cầu trượt trong nhà",
    title: "Khu vui chơi vận động tại gia",
    description:
      "Gắn ván trượt gỗ Bạch Dương bo viền chống trượt để bé giải phóng năng lượng, rèn luyện thăng bằng và vận động thô ngay trong phòng khách.",
    metric: "70 kg",
    metricLabel: "Chịu tải siêu vững chắc",
    image: "/images/tower-slide.jpg",
    icon: Sparkles,
  },
];

export default function StickyFeatureShowcase() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeMode, setActiveMode] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.25) setActiveMode(0);
    else if (latest < 0.5) setActiveMode(1);
    else if (latest < 0.75) setActiveMode(2);
    else setActiveMode(3);
  });

  // 4 layer ảnh crossfade + scale tinh tế theo từng phân đoạn 25%
  const op0 = useTransform(smoothProgress, [0, 0.2, 0.28], [1, 1, 0]);
  const sc0 = useTransform(smoothProgress, [0, 0.28], [1, 1.08]);

  const op1 = useTransform(smoothProgress, [0.2, 0.28, 0.45, 0.53], [0, 1, 1, 0]);
  const sc1 = useTransform(smoothProgress, [0.2, 0.53], [0.95, 1.06]);

  const op2 = useTransform(smoothProgress, [0.45, 0.53, 0.7, 0.78], [0, 1, 1, 0]);
  const sc2 = useTransform(smoothProgress, [0.45, 0.78], [0.95, 1.06]);

  const op3 = useTransform(smoothProgress, [0.7, 0.78, 1], [0, 1, 1]);
  const sc3 = useTransform(smoothProgress, [0.7, 1], [0.95, 1.04]);

  const layerMotion = [
    { opacity: op0, scale: sc0 },
    { opacity: op1, scale: sc1 },
    { opacity: op2, scale: sc2 },
    { opacity: op3, scale: sc3 },
  ];

  const barHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="modes"
      ref={containerRef}
      className="relative h-[380vh] bg-[#FAF8F5]"
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden px-6 pt-14">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Cột trái: 4 chế độ biến hình */}
          <div className="relative z-20 lg:col-span-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#9A6330]">
              02 / Biến hình linh hoạt 4-in-1
            </p>

            <div className="relative flex gap-4">
              {/* Thanh tiến trình dọc */}
              <div className="relative mt-1 hidden w-[3px] shrink-0 overflow-hidden rounded-full bg-stone-200 sm:block">
                <motion.div
                  style={{ height: barHeight }}
                  className="w-full bg-gradient-to-b from-[#C8945D] via-[#B47B44] to-[#4A6B5D]"
                />
              </div>

              <div className="space-y-3">
                {MODES.map((mode, idx) => {
                  const Icon = mode.icon;
                  const isActive = activeMode === idx;

                  return (
                    <motion.div
                      key={mode.id}
                      animate={{
                        opacity: isActive ? 1 : 0.36,
                        x: isActive ? 0 : -4,
                      }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className={`rounded-2xl border p-3.5 transition-colors ${
                        isActive
                          ? "border-[#B47B44]/30 bg-white shadow-[0_10px_30px_rgba(120,90,60,0.08)]"
                          : "border-transparent bg-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#9A6330]">
                        <Icon className="h-3.5 w-3.5" />
                        <span>{mode.badge}</span>
                      </div>
                      <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#1C1917] sm:text-xl">
                        {mode.title}
                      </h3>

                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                            {mode.description}
                          </p>
                          <div className="mt-3 inline-flex items-baseline gap-2 rounded-xl bg-[#F4EFE6] px-3 py-1.5">
                            <span className="text-base font-semibold text-[#1C1917]">
                              {mode.metric}
                            </span>
                            <span className="text-xs text-stone-600">
                              {mode.metricLabel}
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

          {/* Cột phải: Khung hình cố định crossfade 4 chế độ */}
          <div className="relative aspect-[4/3] max-h-[68vh] w-full overflow-hidden rounded-[2rem] border border-stone-200/80 bg-[#F4EFE6] shadow-[0_28px_70px_rgba(120,90,60,0.14)] lg:col-span-7">
            {MODES.map((mode, idx) => (
              <motion.div
                key={mode.id}
                style={{
                  opacity: layerMotion[idx].opacity,
                  scale: layerMotion[idx].scale,
                }}
                className="absolute inset-0"
              >
                <img
                  src={assetPath(mode.image)}
                  alt={mode.title}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            ))}

            {/* Floating Mode Indicator góc dưới khung ảnh */}
            <div className="pointer-events-none absolute bottom-4 right-4 z-20 flex items-center gap-2 rounded-full border border-white/60 bg-[#FAF8F5]/85 px-4 py-1.5 text-xs font-semibold text-[#1C1917] shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#4A6B5D]" />
              <span>Chế độ 0{activeMode + 1} / 04</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
