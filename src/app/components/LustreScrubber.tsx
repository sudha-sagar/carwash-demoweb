"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

export default function LustreScrubber() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!isDragging || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percent);
    },
    [isDragging]
  );

  const handleMouseMove = useCallback(
    (e: globalThis.MouseEvent) => handleMove(e.clientX),
    [handleMove]
  );
  const handleTouchMove = useCallback(
    (e: globalThis.TouchEvent) => handleMove(e.touches[0].clientX),
    [handleMove]
  );
  const stopDrag = useCallback(() => setIsDragging(false), []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", stopDrag);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", stopDrag);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", stopDrag);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", stopDrag);
    };
  }, [isDragging, handleMouseMove, handleTouchMove, stopDrag]);

  return (
    <section
      id="lustre"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Section title */}
        <div className="text-center mb-12">
          <motion.p
            className="text-electric text-sm font-semibold tracking-[0.3em] uppercase mb-3"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            The Lustre Scrubber
          </motion.p>
          <motion.h2
            className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Wipe to Reveal the Shine
          </motion.h2>
          <motion.p
            className="text-chrome/60 max-w-lg mx-auto text-sm sm:text-base"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Drag the slider to see the transformation
          </motion.p>
        </div>

        {/* Slider */}
        <motion.div
          ref={containerRef}
          className="relative w-full max-w-4xl mx-auto aspect-[16/10] rounded-2xl overflow-hidden cursor-ew-resize select-none border border-white/10"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          onMouseDown={() => setIsDragging(true)}
          onTouchStart={() => setIsDragging(true)}
        >
          {/* Clean image (right / after - full underneath) */}
          <Image
            src="/images/clean-car.png"
            alt="After: Ceramic coated car"
            fill
            className="object-cover"
            quality={85}
            draggable={false}
          />

          {/* Dirty image (left / before - clipped) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderPosition}%` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/dirty-car.png"
              alt="Before: Dirty car"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ minWidth: containerRef.current?.offsetWidth || "100%" }}
              draggable={false}
            />
          </div>

          {/* Divider */}
          <div
            className="absolute top-0 bottom-0 w-1 z-20"
            style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
          >
            <div className="w-full h-full bg-gradient-to-b from-electric via-chrome-light to-electric" />

            {/* Handle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 lustre-handle w-12 h-12 rounded-full flex items-center justify-center z-30">
              <div className="flex items-center gap-0.5">
                <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
                  <path d="M7 1L1 7L7 13" stroke="#0B1120" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
                  <path d="M1 1L7 7L1 13" stroke="#0B1120" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>

          {/* Labels */}
          <div className="absolute top-4 left-4 z-10 glass-card px-3 py-1.5">
            <span className="text-xs font-bold text-red-400 tracking-wider uppercase">Before</span>
          </div>
          <div className="absolute top-4 right-4 z-10 glass-card px-3 py-1.5">
            <span className="text-xs font-bold text-electric tracking-wider uppercase">After</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
