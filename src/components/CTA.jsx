import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from "framer-motion";


export default function CTA() {
  const navigate = useNavigate();

  useEffect(() => {
    const button = document.getElementById('cta-button');
    if (button) {
      button.classList.add('animate-pulse');
      const timeout = setTimeout(() => {
        button.classList.remove('animate-pulse');
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, []);

  return (
    <section className="relative py-24 px-6 text-center bg-gradient-to-r from-purple-900 via-zinc-900 to-indigo-900 overflow-hidden">
      {/* Glowing animated background blobs */}
      <div className="absolute -top-10 -left-10 w-72 h-72 bg-purple-700 rounded-full opacity-20 blur-3xl animate-ping z-0" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-500 rounded-full opacity-20 blur-3xl animate-pulse z-0" />
      <div className="absolute inset-0 bg-gradient-radial from-cyan-500/10 to-transparent z-0" />

      {/* Glass overlay for text clarity */}
      <div className="relative z-10 max-w-4xl mx-auto bg-white/5 backdrop-blur-sm p-10 rounded-2xl border border-white/10 shadow-2xl">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-white mb-6"
        >
          Ready to Explore the Future?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-lg text-zinc-300 mb-10 max-w-2xl mx-auto"
        >
          Dive into our futuristic marketplace and discover amazing products curated just for you.
        </motion.p>

       <motion.button
  initial={{ scale: 0.95, opacity: 0 }}
  animate={{ scale: [0.95, 1, 0.95], opacity: 1 }}
  transition={{
    duration: 1.5,
    repeat: Infinity,
    repeatType: "reverse",
    ease: "easeInOut"
  }}
  onClick={() => navigate("/products")}
  aria-label="View all products"
  tabIndex={0}
  className="mt-6 px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-purple-400"
>
  View All Products
</motion.button>
      </div>
    </section>
  );
}
