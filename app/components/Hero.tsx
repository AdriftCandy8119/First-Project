"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      {/* Subtle radial glow behind the name */}
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#38bdf8]/10 blur-3xl" />

      <motion.h1
        className="relative text-5xl font-bold tracking-tight text-white sm:text-7xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Hazem
      </motion.h1>

      <motion.p
        className="mt-4 max-w-xl text-lg text-[#94a3b8] sm:text-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        Mechatronics Engineering Student at the University of Windsor
      </motion.p>

      <motion.p
        className="mt-3 max-w-md text-sm text-[#94a3b8]/70"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        Building at the intersection of hardware, software, and design.
      </motion.p>

      <motion.a
        href="#about"
        className="mt-10 rounded-full border border-[#38bdf8]/40 px-6 py-2.5 text-sm text-[#38bdf8] transition-colors duration-200 hover:bg-[#38bdf8]/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.6 }}
      >
        Learn more &darr;
      </motion.a>
    </section>
  );
}
