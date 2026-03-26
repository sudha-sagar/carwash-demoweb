import HeroSection from "./components/HeroSection";
import ConveyorSection from "./components/ConveyorSection";
import LustreScrubber from "./components/LustreScrubber";
import BookingSection from "./components/BookingSection";

export default function Home() {
  return (
    <div className="relative">
      <HeroSection />
      <ConveyorSection />
      <LustreScrubber />
      <BookingSection />

      {/* Footer */}
      <footer className="relative py-16 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="font-heading font-bold text-2xl text-white mb-3">
            Liquid Motion
          </h3>
          <p className="text-chrome/40 text-sm mb-6">
            Premium Car Wash & Detailing
          </p>
          <div className="flex items-center justify-center gap-6 text-chrome/40 text-sm">
            <span>© 2026 Liquid Motion</span>
            <span>•</span>
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
