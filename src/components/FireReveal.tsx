import { motion } from "framer-motion";

const FireReveal = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="relative flex flex-col items-center justify-center"
    >
      {/* Light burst behind title */}
      <motion.div
        initial={{ scale: 0, opacity: 1 }}
        animate={{ scale: 3, opacity: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute w-40 h-40 rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(25 100% 55% / 0.8), hsl(5 90% 50% / 0.4), transparent)",
        }}
      />

      {/* Fire particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
          }}
          animate={{
            x: (Math.random() - 0.5) * 600,
            y: (Math.random() - 0.5) * 400 - 200,
            scale: 0,
            opacity: 0,
          }}
          transition={{
            duration: 1.5 + Math.random(),
            delay: Math.random() * 0.3,
            ease: "easeOut",
          }}
          className="absolute w-3 h-3 rounded-full"
          style={{
            background: `hsl(${Math.random() * 30 + 10} ${80 + Math.random() * 20}% ${50 + Math.random() * 20}%)`,
            filter: "blur(1px)",
          }}
        />
      ))}

      {/* Main title */}
      <motion.h1
        initial={{ scale: 0.3, opacity: 0, filter: "blur(20px)" }}
        animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        className="font-orbitron text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-wider text-center"
      >
        <span className="gradient-text">ESPERANZA</span>
        <br />
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-2xl sm:text-4xl md:text-6xl fire-text text-accent"
        >
          2K26
        </motion.span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="mt-4 md:mt-6 font-rajdhani text-lg sm:text-xl md:text-2xl text-muted-foreground tracking-[0.3em] uppercase neon-text"
      >
        An Inter-College Cultural Fest
      </motion.p>

      {/* Date */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.6, duration: 0.5 }}
        className="mt-6 md:mt-8 px-6 py-3 glass rounded-full"
      >
        <span className="font-orbitron text-sm md:text-lg text-primary tracking-widest">
          📅 6th MARCH 2026
        </span>
      </motion.div>
    </motion.div>
  );
};

export default FireReveal;
