"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    icon: "💦",
    title: "Basic Wash",
    price: "$29",
    description: "Exterior hand wash with premium soap and spot-free rinse.",
    stage: 1,
  },
  {
    icon: "🫧",
    title: "Foam Shield",
    price: "$49",
    description: "Triple-foam polish with UV protection and tire shine.",
    stage: 2,
  },
  {
    icon: "🛡️",
    title: "Ceramic Coat",
    price: "$199",
    description: "9H nano-ceramic coating for ultimate paint protection.",
    stage: 3,
  },
  {
    icon: "🪄",
    title: "Interior Detail",
    price: "$89",
    description: "Deep clean, leather conditioning, and odor elimination.",
    stage: 4,
  },
  {
    icon: "👑",
    title: "Full Lustre",
    price: "$349",
    description: "Complete exterior & interior transformation with ceramic finish.",
    stage: 5,
  },
];

function CarIcon({ progress }: { progress: number }) {
  return (
    <div className="relative w-full h-3 bg-obsidian-200 rounded-full overflow-hidden mb-12 mt-2">
      <div
        className="absolute h-full bg-gradient-to-r from-electric/30 to-electric rounded-full transition-all duration-700"
        style={{ width: `${progress}%` }}
      />
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 text-2xl"
        animate={{ left: `${progress}%` }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        style={{ marginLeft: "-14px" }}
      >
        🚗
      </motion.div>
    </div>
  );
}

export default function ConveyorSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  // Duplicate services for infinite scroll
  const allServices = [...services, ...services];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      {/* Section title */}
      <div className="text-center mb-8 px-4">
        <motion.p
          className="text-electric text-sm font-semibold tracking-[0.3em] uppercase mb-3"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          Our Services
        </motion.p>
        <motion.h2
          className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          The Conveyor
        </motion.h2>
        <motion.p
          className="text-chrome/60 max-w-lg mx-auto text-sm sm:text-base"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Watch your car travel through our premium wash stages
        </motion.p>
      </div>

      {/* Conveyor Belt */}
      <div className="relative w-full overflow-hidden py-8 px-4">
        {/* Gradient masks */}
        <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-obsidian to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-obsidian to-transparent z-10 pointer-events-none" />

        <div className="conveyor-track">
          {allServices.map((service, i) => (
            <motion.div
              key={`${service.title}-${i}`}
              className="flex-shrink-0 w-72 sm:w-80 mx-3"
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="glass-card p-6 h-full group cursor-pointer hover:border-electric/30 transition-colors duration-300">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">{service.icon}</span>
                  <span className="text-electric font-bold text-2xl">
                    {service.price}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-xl text-white mb-2 group-hover:text-electric transition-colors">
                  {service.title}
                </h3>
                <p className="text-chrome/60 text-sm leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-4 flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, s) => (
                    <div
                      key={s}
                      className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                        s < service.stage
                          ? "bg-electric"
                          : "bg-obsidian-200"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive car progress */}
      <div className="max-w-2xl mx-auto px-8 mt-8">
        <CarIcon progress={60} />
      </div>
    </section>
  );
}
