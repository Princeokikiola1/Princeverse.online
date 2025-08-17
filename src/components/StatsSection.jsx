import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, PackageCheck, MapPin } from "lucide-react";

function Counter({ target, duration = 2000, gradient }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = Math.ceil(target / (duration / 30));

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        start = target;
        clearInterval(timer);
      }
      setCount(start);
    }, 30);

    return () => clearInterval(timer);
  }, [target, duration]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <span
        className={`text-5xl font-extrabold text-transparent bg-clip-text ${gradient}`}
      >
        {count.toLocaleString()}
        <span className="opacity-80">+</span>
      </span>
    </motion.div>
  );
}

export default function StatsSection() {
  return (
    <section className="relative py-24 px-6 bg-gradient-to-br from-zinc-900 via-black to-zinc-950 border-t border-zinc-800 text-center overflow-hidden">
      {/* Neon Background Glow */}
      <div className="absolute inset-0 bg-gradient-radial from-cyan-500/10 to-transparent blur-2xl animate-pulse opacity-20 z-0" />

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-white mb-6 z-10 relative"
      >
        Our Global Impact
      </motion.h2>

      <p className="text-lg text-zinc-400 max-w-2xl mx-auto mb-16 z-10 relative">
        We’re proud to serve a growing community, expand our product offerings, and connect with customers in cities worldwide.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto relative z-10">
        {/* Users */}
        <motion.div
          whileInView={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4 }}
          className="bg-zinc-800/80 border border-cyan-400/20 backdrop-blur-md rounded-2xl p-10 hover:scale-105 transition-transform shadow-md hover:shadow-cyan-500/30"
        >
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-full bg-gradient-to-br from-cyan-500/30 to-cyan-700/30">
              <Users className="text-white w-10 h-10" />
            </div>
          </div>
          <Counter target={5000} gradient="bg-gradient-to-r from-cyan-400 to-cyan-300" />
          <p className="mt-2 text-zinc-400 text-lg">Happy Users</p>
          <p className="text-sm text-zinc-500">and counting every day</p>
        </motion.div>

        {/* Products */}
        <motion.div
          whileInView={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-zinc-800/80 border border-purple-400/20 backdrop-blur-md rounded-2xl p-10 hover:scale-105 transition-transform shadow-md hover:shadow-purple-500/30"
        >
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-full bg-gradient-to-br from-purple-500/30 to-purple-700/30">
              <PackageCheck className="text-white w-10 h-10" />
            </div>
          </div>
          <Counter target={200} gradient="bg-gradient-to-r from-purple-400 to-purple-300" />
          <p className="mt-2 text-zinc-400 text-lg">Products Delivered</p>
          <p className="text-sm text-zinc-500">from tech to essentials</p>
        </motion.div>

        {/* Cities */}
        <motion.div
          whileInView={{ opacity: 1, scale: 1 }}
          initial={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="bg-zinc-800/80 border border-indigo-400/20 backdrop-blur-md rounded-2xl p-10 hover:scale-105 transition-transform shadow-md hover:shadow-indigo-500/30"
        >
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-full bg-gradient-to-br from-indigo-500/30 to-indigo-700/30">
              <MapPin className="text-white w-10 h-10" />
            </div>
          </div>
          <Counter target={100} gradient="bg-gradient-to-r from-indigo-400 to-indigo-300" />
          <p className="mt-2 text-zinc-400 text-lg">Cities Reached</p>
          <p className="text-sm text-zinc-500">across multiple regions</p>
        </motion.div>
      </div>
    </section>
  );
}
