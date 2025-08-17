// src/components/LogoLoader.jsx
import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const LogoLoader = ({ isVisible = true }) => {
  const ringConfig = [
    {
      size: "w-48 h-48",
      border: "border-t-4 border-cyan-400/50 border-b-4 border-purple-500/50",
      rotate: 360,
      duration: 6,
    },
    {
      size: "w-36 h-36",
      border: "border-t-4 border-purple-400/50 border-b-4 border-cyan-500/50",
      rotate: -360,
      duration: 4,
    },
  ];

  const particleCount = 8; // More particles for richer feel

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-black/20 z-50"
        >
          <div className="relative flex items-center justify-center">
            {/* Glow Aura */}
            <motion.div
              className="absolute w-60 h-60 rounded-full bg-gradient-to-r from-cyan-400/30 to-purple-500/30 blur-3xl"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{
                repeat: Infinity,
                duration: 3,
                ease: "easeInOut",
              }}
            />

            {/* Rotating Rings */}
            {ringConfig.map((ring, i) => (
              <motion.div
                key={i}
                className={`absolute rounded-full ${ring.size} ${ring.border}`}
                animate={{ rotate: ring.rotate }}
                transition={{
                  repeat: Infinity,
                  duration: ring.duration,
                  ease: "linear",
                }}
              />
            ))}

            {/* Orbiting Particles */}
            {[...Array(particleCount)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-cyan-300 rounded-full shadow-lg shadow-cyan-400/70"
                style={{
                  top: "50%",
                  left: "50%",
                  transform: `rotate(${(360 / particleCount) * i}deg) translateX(22px)`,
                }}
                animate={{
                  rotate: 360,
                  y: [0, -2, 0],
                }}
                transition={{
                  rotate: { repeat: Infinity, duration: 2.5, ease: "linear" },
                  y: { repeat: Infinity, duration: 1.2, ease: "easeInOut" },
                }}
              />
            ))}

            {/* Logo */}
            <motion.img
              src="/Princeverse.png"
              alt="Loading..."
              className="w-28 h-28 drop-shadow-[0_0_25px_rgba(56,189,248,0.9)]"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: [0.85, 1, 0.85], opacity: 1 }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LogoLoader;
