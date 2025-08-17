import React from "react";
import { Sparkles, ShieldCheck, Rocket } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: <Rocket size={40} strokeWidth={1.5} />,
    title: "Ultra-Fast Delivery",
    desc: "Experience lightning-speed shipping with real-time tracking and priority handling.",
    color: "from-pink-400/80 via-red-400/80 to-orange-400/80"
  },
  {
    icon: <ShieldCheck size={40} strokeWidth={1.5} />,
    title: "Military-Grade Security",
    desc: "Your transactions are protected by the latest encryption and fraud detection.",
    color: "from-cyan-300/80 via-blue-400/80 to-indigo-400/80"
  },
  {
    icon: <Sparkles size={40} strokeWidth={1.5} />,
    title: "Futuristic Tech",
    desc: "Explore next-gen gadgets curated for innovators, dreamers, and tech lovers.",
    color: "from-purple-400/80 via-pink-400/80 to-rose-400/80"
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative bg-zinc-950 overflow-hidden">
      {/* Top Wave Divider */}
      <div className="absolute -top-[1px] left-0 w-full overflow-hidden leading-[0] rotate-180">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-16"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44C174.54,66.65,78.73,93.78,0,120V0H1200V27.35c-101.31,27.09-229.36,49.93-385.31,56.35C659.94,92.23,506.24,84.39,321.39,56.44Z"
            fill="url(#waveGradient)"
          />
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.5" />
              <stop offset="50%" stopColor="#9333ea" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.5" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Background gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-cyan-900/10 via-transparent to-purple-900/10 blur-3xl" />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-1 h-1 bg-cyan-300/60 rounded-full"
            initial={{ opacity: 0, y: 0 }}
            animate={{
              opacity: [0, 1, 0],
              y: [0, -100, 0],
              x: [0, Math.random() * 80 - 40, 0],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pt-28 text-4xl md:text-5xl font-extrabold text-white text-center mb-16 tracking-tight relative z-10"
      >
        Why <span className="bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent">Choose Us</span>?
      </motion.h2>

      {/* Features Grid */}
      <div className="grid gap-10 md:grid-cols-3 max-w-7xl mx-auto relative z-10 pb-28">
        {features.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2, duration: 0.6 }}
            whileHover={{ scale: 1.03 }}
            className="group relative p-8 rounded-3xl backdrop-blur-xl bg-zinc-900/60 border border-zinc-700/50 shadow-lg shadow-black/20 transition-all duration-500 hover:shadow-cyan-300/20"
          >
            {/* Soft Gradient Border */}
            <div className={`absolute inset-0 rounded-3xl p-[1.5px] bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition duration-500`} />
            
           {/* Icon */}
<div className="relative z-10 flex justify-center mb-6">
  <div
    className={`p-5 rounded-full bg-gradient-to-br ${item.color} border border-zinc-700 group-hover:scale-105 transition-transform duration-300`}
  >
    <motion.div
      animate={{ rotate: [0, 8, -8, 0] }}
      transition={{ repeat: Infinity, duration: 5 }}
      className="text-white" // monotone icon
    >
      {item.icon}
    </motion.div>
  </div>
</div>


            {/* Text */}
            <h3 className="relative z-10 text-xl font-semibold text-white mb-3 tracking-wide">
              {item.title}
            </h3>
            <p className="relative z-10 text-zinc-400 text-sm leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
