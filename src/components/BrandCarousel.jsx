import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const brands = [
  {
    id: 1,
    name: "TechWorld",
    tagline: "Gadgets that move the future",
    description:
      "TechWorld is your one-stop destination for cutting-edge electronics, smart devices, and futuristic gadgets.",
    image: "/brands/Techworld.png",
  },
  {
    id: 2,
    name: "UrbanWear",
    tagline: "Clothing for the bold generation",
    description:
      "Stay ahead in fashion with UrbanWear’s bold street styles and premium essentials.",
    image: "/brands/Uber.png",
  },
  {
    id: 3,
    name: "HomeEase",
    tagline: "Comfort meets technology",
    description:
      "Transform your home with sleek furniture, smart appliances, and cozy designs from HomeEase.",
    image: "/brands/Homeease.png",
  },
  {
    id: 4,
    name: "AutoPulse",
    tagline: "Revolutionizing mobility",
    description:
      "From electric scooters to luxury EVs, AutoPulse drives you into the future.",
    image: "/brands/Autopulse.png",
  },
  {
    id: 5,
    name: "LuxCartel",
    tagline: "Luxury you can afford",
    description:
      "Affordable luxury from the world’s finest brands — only at LuxCartel.",
    image: "/brands/Luxcartel.png",
  },
];

const BrandCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % brands.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 px-6 max-w-5xl mx-auto text-center relative">
      {/* Title */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 drop-shadow-[0_0_25px_rgba(255,255,255,0.25)] animate-pulse mb-12">
        ✨ Featured Stores ✨
      </h2>

      {/* Carousel */}
      <div className="relative h-[440px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={brands[current].id}
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.95 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl backdrop-blur-lg flex flex-col items-center justify-center text-white max-w-xl mx-auto hover:shadow-[0_0_35px_rgba(0,255,255,0.4)] transition-shadow duration-500"
          >
            {/* Image with gradient frame */}
            <div className="relative w-full h-48 rounded-xl overflow-hidden mb-6 border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 p-[2px]">
              <img
                src={brands[current].image}
                alt={brands[current].name}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* Brand Name */}
            <h3 className="text-2xl font-semibold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-1">
              {brands[current].name}
            </h3>

            {/* Tagline */}
            <p className="text-zinc-400 mb-2 italic">{brands[current].tagline}</p>

            {/* Description */}
            <p className="text-zinc-300 text-sm">{brands[current].description}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default BrandCarousel;
