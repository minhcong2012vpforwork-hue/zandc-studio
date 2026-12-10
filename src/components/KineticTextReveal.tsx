"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

/**
 * KỸ THUẬT 2: Kinetic Typography — Word-by-Word Scroll Scrubbing
 * - Từng từ sáng dần từ opacity 0.16 -> 1 theo đúng vị trí cuộn,
 *   làm nổi bật triết lý Montessori một cách giàu cảm xúc.
 */
const MANIFESTO_TEXT =
  "Trẻ em học nhanh nhất khi được tự tay chạm vào thế giới của người lớn. Z&C nâng bé lên đúng tầm mắt yêu thương — an toàn để phụ mẹ nấu ăn, tự lập ngồi vào bàn học và thỏa sức vui đùa mỗi ngày.";

const HIGHLIGHT_WORDS = new Set([
  "tự",
  "tay",
  "an",
  "toàn",
  "lập",
  "vui",
  "đùa",
]);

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

export default function KineticTextReveal() {
  const containerRef = useRef<HTMLElement>(null);
  const words = MANIFESTO_TEXT.split(" ");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.78", "end 0.65"],
  });

  return (
    <section
      id="manifesto"
      ref={containerRef}
      className="relative h-[200vh] bg-[#F4EFE6] px-6"
    >
      <div className="sticky top-0 flex h-screen items-center justify-center">
        <div className="mx-auto max-w-4xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#4A6B5D]">
            01 / Triết lý Montessori
          </p>
          <h2 className="text-3xl font-semibold leading-[1.3] tracking-tight sm:text-5xl md:text-[3.4rem]">
            {words.map((word, index) => {
              const start = index / words.length;
              const end = start + 1 / words.length;
              const cleanWord = word.replace(/[.,—]/g, "").toLowerCase();
              return (
                <ScrubWord
                  key={`${word}-${index}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                  isHighlight={HIGHLIGHT_WORDS.has(cleanWord)}
                />
              );
            })}
          </h2>
        </div>
      </div>
    </section>
  );
}
