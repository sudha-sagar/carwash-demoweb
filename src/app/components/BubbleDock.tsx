"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const navItems = [
  { id: "hero", label: "Home", icon: "💧" },
  { id: "services", label: "Services", icon: "🚿" },
  { id: "lustre", label: "Before & After", icon: "✨" },
  { id: "booking", label: "Book Now", icon: "📅" },
];

export default function BubbleDock() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.8, type: "spring", stiffness: 100 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="glass-card-solid flex items-center gap-1 px-2 py-2 sm:gap-2 sm:px-4 sm:py-3">
        {navItems.map((item) => (
          <motion.button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            onHoverStart={() => setHoveredId(item.id)}
            onHoverEnd={() => setHoveredId(null)}
            whileHover={{ scale: 1.2, y: -8 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className="relative flex flex-col items-center gap-1 px-3 py-2 sm:px-4 rounded-xl cursor-pointer"
          >
            {hoveredId === item.id && (
              <motion.div
                layoutId="bubble-indicator"
                className="absolute inset-0 rounded-xl bg-electric/10 border border-electric/20"
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              />
            )}
            <span className="text-lg sm:text-xl relative z-10">{item.icon}</span>
            <span className="text-[10px] sm:text-xs font-medium text-chrome-light/80 relative z-10 whitespace-nowrap">
              {item.label}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.nav>
  );
}
