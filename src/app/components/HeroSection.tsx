"use client";

import { useRef, MouseEvent } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

function WaterDroplets() {
  const droplets = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 8 + 4,
    delay: Math.random() * 5,
    duration: Math.random() * 3 + 4,
  }));

  return (
    <>
      {droplets.map((d) => (
        <motion.div
          key={d.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            background:
              "radial-gradient(circle, rgba(0,212,255,0.6) 0%, transparent 70%)",
          }}
          animate={{
            y: [0, -15, 0],
            opacity: [0.4, 0.9, 0.4],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: d.duration,
            delay: d.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </>
  );
}

export default function HeroSection() {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleRipple = (e: MouseEvent<HTMLButtonElement>) => {
    const button = btnRef.current;
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "ripple-effect";
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  const scrollToBooking = () => {
    const el = document.getElementById("booking");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt="Water beads on car surface"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/50 to-obsidian" />
      </div>

      {/* Water droplet particles */}
      <WaterDroplets />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.p
            className="text-electric text-sm sm:text-base font-semibold tracking-[0.3em] uppercase mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Premium Car Care
          </motion.p>

          <h1 className="font-heading font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight mb-6">
            <span className="text-white">Perfection,</span>
            <br />
            <span
              className="bg-gradient-to-r from-electric via-electric-glow to-chrome bg-clip-text text-transparent"
            >
              Redefined.
            </span>
          </h1>

          <motion.p
            className="text-chrome/70 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Experience the ultimate in automotive care. Our premium wash and
            ceramic coating services deliver a showroom shine that lasts.
          </motion.p>

          <motion.button
            ref={btnRef}
            onClick={(e) => {
              handleRipple(e);
              scrollToBooking();
            }}
            className="ripple-btn relative px-10 py-4 bg-gradient-to-r from-electric to-electric-glow text-obsidian font-bold text-base sm:text-lg rounded-full overflow-hidden cursor-pointer animate-pulse-glow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.9 }}
          >
            Start the Shine
            <span className="ml-2">→</span>
          </motion.button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-chrome/30 rounded-full flex justify-center pt-2">
            <motion.div
              className="w-1.5 h-3 bg-electric rounded-full"
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
