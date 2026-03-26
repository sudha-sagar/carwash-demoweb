"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const serviceOptions = [
  { id: "basic", label: "Basic Wash", price: "$29", icon: "💦" },
  { id: "foam", label: "Foam Shield", price: "$49", icon: "🫧" },
  { id: "ceramic", label: "Ceramic Coat", price: "$199", icon: "🛡️" },
  { id: "interior", label: "Interior Detail", price: "$89", icon: "🪄" },
  { id: "lustre", label: "Full Lustre", price: "$349", icon: "👑" },
];

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
];

export default function BookingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const fillPercent = submitted ? 100 : ((step - 1) / 3) * 100;

  const canNext = () => {
    if (step === 1) return selectedService !== "";
    if (step === 2) return selectedDate !== "" && selectedTime !== "";
    if (step === 3) return name !== "" && email !== "" && phone !== "";
    return false;
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      dates.push({
        value: d.toISOString().split("T")[0],
        label: d.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        }),
      });
    }
    return dates;
  };

  const stepVariants = {
    enter: { opacity: 0, x: 50 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 },
  };

  return (
    <section
      id="booking"
      ref={sectionRef}
      className="relative py-24 overflow-hidden min-h-screen flex items-center"
    >
      {/* Liquid Fill Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-0 left-0 right-0 liquid-fill-bg"
          style={{ height: `${fillPercent}%` }}
        />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 w-full">
        {/* Section title */}
        <div className="text-center mb-12">
          <motion.p
            className="text-electric text-sm font-semibold tracking-[0.3em] uppercase mb-3"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
          >
            Book Your Wash
          </motion.p>
          <motion.h2
            className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            Reserve Your Shine
          </motion.h2>
        </div>

        {/* Step indicator */}
        {!submitted && (
          <div className="flex items-center justify-center gap-3 mb-10">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-3">
                <motion.div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors duration-300 ${
                    s <= step
                      ? "bg-electric border-electric text-obsidian"
                      : "border-chrome/30 text-chrome/50"
                  }`}
                  animate={s === step ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  {s < step ? "✓" : s}
                </motion.div>
                {s < 3 && (
                  <div
                    className={`w-12 sm:w-20 h-0.5 rounded-full transition-colors duration-500 ${
                      s < step ? "bg-electric" : "bg-chrome/20"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Form container */}
        <motion.div
          className="glass-card-solid p-6 sm:p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="text-center py-12"
              >
                <motion.div
                  className="text-6xl mb-6"
                  animate={{ scale: [0, 1.2, 1], rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.6 }}
                >
                  🎉
                </motion.div>
                <h3 className="font-heading font-bold text-2xl text-white mb-3">
                  Booking Confirmed!
                </h3>
                <p className="text-chrome/60">
                  We&apos;ll see you soon. A confirmation has been sent to your email.
                </p>
              </motion.div>
            ) : step === 1 ? (
              <motion.div
                key="step1"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                <h3 className="font-heading font-bold text-xl text-white mb-6">
                  Select Your Service
                </h3>
                <div className="grid gap-3">
                  {serviceOptions.map((s) => (
                    <motion.button
                      key={s.id}
                      onClick={() => setSelectedService(s.id)}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 cursor-pointer text-left ${
                        selectedService === s.id
                          ? "border-electric bg-electric/10"
                          : "border-white/10 hover:border-white/20 bg-white/5"
                      }`}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    >
                      <span className="text-2xl">{s.icon}</span>
                      <div className="flex-1">
                        <span className="font-semibold text-white">{s.label}</span>
                      </div>
                      <span className="text-electric font-bold">{s.price}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : step === 2 ? (
              <motion.div
                key="step2"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                <h3 className="font-heading font-bold text-xl text-white mb-6">
                  Pick Date & Time
                </h3>
                <div className="mb-6">
                  <label className="text-chrome/60 text-sm mb-3 block">Date</label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {generateDates().map((d) => (
                      <motion.button
                        key={d.value}
                        onClick={() => setSelectedDate(d.value)}
                        className={`p-3 rounded-xl border text-center text-sm transition-all cursor-pointer ${
                          selectedDate === d.value
                            ? "border-electric bg-electric/10 text-white"
                            : "border-white/10 text-chrome/60 hover:border-white/20"
                        }`}
                        whileTap={{ scale: 0.95 }}
                      >
                        {d.label}
                      </motion.button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-chrome/60 text-sm mb-3 block">Time</label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {timeSlots.map((t) => (
                      <motion.button
                        key={t}
                        onClick={() => setSelectedTime(t)}
                        className={`p-3 rounded-xl border text-center text-sm transition-all cursor-pointer ${
                          selectedTime === t
                            ? "border-electric bg-electric/10 text-white"
                            : "border-white/10 text-chrome/60 hover:border-white/20"
                        }`}
                        whileTap={{ scale: 0.95 }}
                      >
                        {t}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="step3"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                <h3 className="font-heading font-bold text-xl text-white mb-6">
                  Your Details
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-chrome/60 text-sm mb-2 block">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-chrome/30 focus:border-electric focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-chrome/60 text-sm mb-2 block">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-chrome/30 focus:border-electric focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-chrome/60 text-sm mb-2 block">Phone</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-chrome/30 focus:border-electric focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          {!submitted && (
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
              {step > 1 ? (
                <motion.button
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-2.5 rounded-xl border border-white/10 text-chrome/60 hover:text-white hover:border-white/30 transition-colors cursor-pointer"
                  whileTap={{ scale: 0.95 }}
                >
                  ← Back
                </motion.button>
              ) : (
                <div />
              )}
              <motion.button
                onClick={() => {
                  if (step < 3) setStep(step + 1);
                  else handleSubmit();
                }}
                disabled={!canNext()}
                className={`px-8 py-3 rounded-xl font-bold transition-all cursor-pointer ${
                  canNext()
                    ? "bg-gradient-to-r from-electric to-electric-glow text-obsidian hover:shadow-lg hover:shadow-electric/30"
                    : "bg-white/5 text-chrome/30 cursor-not-allowed"
                }`}
                whileTap={canNext() ? { scale: 0.95 } : {}}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
              >
                {step < 3 ? "Continue →" : "Confirm Booking ✓"}
              </motion.button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
