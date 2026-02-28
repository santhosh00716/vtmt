import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CountdownSequence from "@/components/CountdownSequence";
import FireReveal from "@/components/FireReveal";
import StarField from "@/components/StarField";
import EventsSection from "@/components/sections/EventsSection";
import RegisterSection from "@/components/sections/RegisterSection";
import ContactSection from "@/components/sections/ContactSection";
import Navbar from "@/components/Navbar";
import { Rocket } from "lucide-react";

const Index = () => {
  const [phase, setPhase] = useState<"countdown" | "reveal" | "warp" | "content">("countdown");
  const contentRef = useRef<HTMLDivElement>(null);

  const handleCountdownComplete = useCallback(() => {
    setPhase("reveal");
  }, []);

  const handleReturnToEarth = () => {
    setPhase("warp");
    setTimeout(() => {
      setPhase("content");
      setTimeout(() => {
        contentRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <StarField />

      {/* Countdown */}
      <AnimatePresence>
        {phase === "countdown" && (
          <CountdownSequence onComplete={handleCountdownComplete} />
        )}
      </AnimatePresence>

      {/* Warp transition overlay */}
      <AnimatePresence>
        {phase === "warp" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{
              background: "radial-gradient(ellipse at center, hsl(210 100% 55% / 0.3), hsl(230 25% 5%))",
            }}
          >
            {/* Warp streaks */}
            {Array.from({ length: 40 }).map((_, i) => {
              const angle = (i / 40) * 360;
              return (
                <motion.div
                  key={i}
                  initial={{ scale: 0, opacity: 0.8 }}
                  animate={{ scale: 15, opacity: 0 }}
                  transition={{
                    duration: 2,
                    delay: i * 0.03,
                    ease: "easeIn",
                  }}
                  className="absolute w-1 h-20 bg-primary/60"
                  style={{
                    transform: `rotate(${angle}deg)`,
                    transformOrigin: "center center",
                    borderRadius: "50%",
                    filter: "blur(2px)",
                  }}
                />
              );
            })}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.5, times: [0, 0.2, 0.7, 1] }}
              className="font-orbitron text-xl md:text-3xl text-primary neon-text z-10"
            >
              Entering Earth's Atmosphere...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero section — visible after reveal */}
      {(phase === "reveal" || phase === "warp" || phase === "content") && (
        <>
          {phase !== "content" && (
            <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
              <FireReveal />

              {/* Return to Earth button */}
              <motion.button
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2, duration: 0.6 }}
                onClick={handleReturnToEarth}
                className="mt-10 md:mt-14 group relative px-8 py-4 font-orbitron text-sm md:text-base tracking-widest uppercase overflow-hidden rounded-full glass cursor-pointer"
                style={{ animationName: "pulse-glow", animationDuration: "2s", animationIterationCount: "infinite" }}
              >
                <span className="relative z-10 flex items-center gap-3 text-primary">
                  <Rocket className="w-5 h-5 group-hover:animate-bounce" />
                  Return to Earth
                </span>
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
            </section>
          )}

          {/* Main content sections */}
          {phase === "content" && (
            <motion.div
              ref={contentRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <Navbar />
              <div id="home" className="min-h-screen flex flex-col items-center justify-center px-4 relative z-10">
                <FireReveal />
              </div>
              <EventsSection />
              <RegisterSection />
              <ContactSection />

              {/* Footer */}
              <footer className="relative z-10 py-8 border-t border-border text-center">
                <p className="font-rajdhani text-muted-foreground text-sm">
                  © 2026 Esperanza 2K26 — Vel Tech Multi Tech Dr. Rangarajan Dr. Sakunthala Engineering College
                </p>
                <p className="font-rajdhani text-muted-foreground text-xs mt-1">
                  Department of Computer Science & Engineering (AI & ML)
                </p>
              </footer>
            </motion.div>
          )}
        </>
      )}
    </div>
  );
};

export default Index;
