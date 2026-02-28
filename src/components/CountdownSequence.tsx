import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CountdownSequenceProps {
  onComplete: () => void;
}

const CountdownSequence = ({ onComplete }: CountdownSequenceProps) => {
  const [count, setCount] = useState(5);
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (count === 0) {
      setTimeout(() => {
        setActive(false);
        onComplete();
      }, 600);
      return;
    }
    const timer = setTimeout(() => setCount(count - 1), 1000);
    return () => clearTimeout(timer);
  }, [count, onComplete]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <AnimatePresence mode="wait">
        {count > 0 && (
          <motion.div
            key={count}
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 2, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <span className="font-orbitron text-[12rem] md:text-[16rem] font-black neon-text text-primary select-none">
              {count}
            </span>
            {/* Glow ring */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0.8 }}
              animate={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 0.9 }}
              className="absolute inset-0 rounded-full border-2 border-primary"
              style={{ filter: "blur(4px)" }}
            />
          </motion.div>
        )}
        {count === 0 && (
          <motion.div
            key="go"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 1 }}
            exit={{ scale: 3, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-orbitron text-[8rem] md:text-[12rem] font-black fire-text text-accent select-none">
              🔥
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nebula background effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute w-96 h-96 rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, hsl(270 60% 50% / 0.4), transparent)",
            top: "20%",
            left: "10%",
            animation: "nebula-drift 15s ease-in-out infinite",
          }}
        />
        <div
          className="absolute w-[30rem] h-[30rem] rounded-full opacity-15"
          style={{
            background: "radial-gradient(circle, hsl(210 100% 55% / 0.3), transparent)",
            bottom: "10%",
            right: "10%",
            animation: "nebula-drift 20s ease-in-out infinite reverse",
          }}
        />
      </div>
    </div>
  );
};

export default CountdownSequence;
