import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../components/page/contexts/AuthContext";

const slides = [
  {
    title: "Revolutionize Your Shopping Experience",
    subtitle: "Explore our next-gen online store, built for the future.",
    image: "/images/hero04.webp",
    cta: "Shop Now",
    path: "/shop",
  },
  {
    title: "Discover Futuristic Products",
    subtitle: "Gadgets, Gear & Goodies – curated just for you.",
    image: "/images/hero02.webp",
    cta: "Browse Collection",
    path: "/collection",
  },
  {
    title: "Smart. Fast. Secure.",
    subtitle: "Next-level eCommerce with blazing performance.",
    image: "/images/hero03.webp",
    cta: "Get Started",
    path: "/dashboard",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleCTA = () => {
    if (user) {
      navigate(slides[current].path);
    } else {
      navigate("/auth");
    }
  };

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background Images */}
      {slides.map((slide, index) => (
        <motion.div
          key={index}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            current === index ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          initial={{ opacity: 0 }}
          animate={{ opacity: current === index ? 1 : 0 }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-[6000ms]"
            style={{
              backgroundImage: `url(${slide.image})`,
              filter: "brightness(0.5) contrast(1.2) saturate(1.1)",
            }}
          />
        </motion.div>
      ))}

      {/* Hero Content */}
      <div className="relative z-20 flex items-center justify-center h-full px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-14 text-center max-w-3xl shadow-[0_0_80px_rgba(255,255,255,0.1)]"
        >
          <motion.h1
            key={slides[current].title}
            className="text-3xl md:text-6xl font-extrabold text-white drop-shadow-lg tracking-wide mb-4 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {slides[current].title}
          </motion.h1>

          <motion.p
            key={slides[current].subtitle}
            className="text-lg md:text-xl text-zinc-300 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {slides[current].subtitle}
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.08, boxShadow: "0 0 25px rgba(34,211,238,0.8)" }}
            whileTap={{ scale: 0.96 }}
            onClick={handleCTA}
            className="mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white font-semibold shadow-lg transition-all"
          >
            {slides[current].cta}
          </motion.button>
        </motion.div>
      </div>

      {/* Progress Dots */}
      <div className="absolute bottom-8 w-full flex justify-center gap-4 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-4 h-4 rounded-full transition-all duration-300 ${
              current === index
                ? "bg-cyan-400 shadow-[0_0_10px_3px_rgba(34,211,238,0.8)]"
                : "bg-gray-700"
            }`}
          />
        ))}
      </div>
    </section>
  );
}


