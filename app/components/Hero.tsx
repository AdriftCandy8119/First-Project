"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

      <motion.div
        className="relative mb-8"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
      >
        <div className="h-36 w-36 overflow-hidden rounded-full border-2 border-accent/40 shadow-lg shadow-accent/20 sm:h-44 sm:w-44">
          <Image
            src="/images/headshot.jpg"
            alt="Hazem headshot"
            width={176}
            height={176}
            className="h-full w-full object-cover"
            priority
          />
        </div>
      </motion.div>

      <motion.h1
        className="relative text-5xl font-bold tracking-tight text-foreground sm:text-7xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        Hazem
      </motion.h1>

      <motion.p
        className="mt-4 max-w-xl text-lg text-muted sm:text-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        Mechatronics Engineering Student at the University of Windsor
      </motion.p>

      <motion.p
        className="mt-3 max-w-md text-sm text-muted/70"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.45 }}
      >
        Building at the intersection of hardware, software, and design.
      </motion.p>

      <motion.a
        href="#about"
        className="mt-10 rounded-full border border-accent/40 px-6 py-2.5 text-sm text-accent-light transition-colors duration-200 hover:bg-accent/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.6 }}
      >
        Learn more &darr;
      </motion.a>
    </section>
  );
}
