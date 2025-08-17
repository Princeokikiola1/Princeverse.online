import React, { useState } from "react";
import { motion } from "framer-motion";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      alert("Please enter a valid email.");
      return;
    }

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail("");
    }, 3000);
  };

  return (
    <section className="py-20 px-6 bg-gradient-to-r from-indigo-900 to-purple-900 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold text-white mb-4"
      >
        Stay Updated
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-zinc-300 mb-8"
      >
        Subscribe to our newsletter and never miss a drop.
      </motion.p>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto flex flex-col sm:flex-row gap-4 relative group"
        aria-label="Newsletter signup form"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-700 animate-pulse z-0"></div>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          aria-label="Email address"
          required
          className="px-4 py-3 rounded-xl bg-zinc-800 text-white placeholder-zinc-400 w-full z-10 relative focus:outline-none focus:ring-2 focus:ring-cyan-400"
        />

        <motion.button
          type="submit"
          aria-label="Subscribe"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl text-white font-semibold relative z-10 transition-all duration-300 shadow-md"
        >
          {submitted ? "Subscribed!" : "Subscribe"}
        </motion.button>
      </form>
    </section>
  );
}
