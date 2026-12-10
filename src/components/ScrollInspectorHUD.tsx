"use client";

import { useState } from "react";
import {
  motion,
  useScroll,
  useVelocity,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { Activity } from "lucide-react";

/**
 * CÔNG CỤ HỌC TẬP: Live Scroll Animation Inspector HUD (Warm Glass Theme)
 * - Hiển thị thời gian thực `scrollYProgress`, vận tốc cuộn và kỹ thuật Framer Motion đang chạy.
 */
export default function ScrollInspectorHUD({ visible }: { visible: boolean }) {
  const { scrollY, scrollYProgress } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  const [percent, setPercent] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const [technique, setTechnique] = useState(
    "1. Hero Sticky Dolly Zoom (useScroll + useSpring)"
  );

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setPercent(Math.round(latest * 100));
    if (latest < 0.22) {
      setTechnique("1. Hero Sticky Dolly Zoom (useScroll + useTransform)");
    } else if (latest < 0.42) {
      setTechnique("2. Montessori Manifesto Scrubbing (Word-by-Word)");
    } else if (latest < 0.78) {
      setTechnique("3. 4-in-1 Sticky Transformation (380vh Crossfade)");
    } else if (latest < 0.9) {
      setTechnique("4. Safety Bento Spotlight (useMotionTemplate)");
    } else {
      setTechnique("5. Wood Finish Switcher (layoutId Spring)");
    }
  });

  useMotionValueEvent(scrollVelocity, "change", (latest) => {
    setVelocity(Math.round(Math.abs(latest)));
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-5 left-5 z-50 w-80 max-w-[calc(100vw-2.5rem)] rounded-2xl border border-stone-300/80 bg-[#FAF8F5]/92 p-4 text-xs shadow-xl backdrop-blur-xl"
        >
          <div className="mb-2.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-semibold text-[#9A6330]">
              <Activity className="h-3.5 w-3.5" />
              Scroll Animation Inspector
            </span>
            <span className="font-mono font-semibold text-[#1C1917]">
              {percent}%
            </span>
          </div>

          <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-stone-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#C8945D] to-[#4A6B5D] transition-[width] duration-75"
              style={{ width: `${percent}%` }}
            />
          </div>

          <div className="space-y-1.5 text-stone-500">
            <div className="flex justify-between">
              <span>scrollYProgress:</span>
              <span className="font-mono text-[#1C1917]">
                {(percent / 100).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Velocity:</span>
              <span className="font-mono text-[#1C1917]">{velocity} px/s</span>
            </div>
            <div className="pt-1 text-[11px] font-medium leading-snug text-[#4A6B5D]">
              {technique}
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
