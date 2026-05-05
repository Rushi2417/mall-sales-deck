"use client";

import { motion } from "framer-motion";
import { VideoBackground } from "../ui/VideoBackground";
import { GlowText } from "../ui/GlowText";
import { CTAButton } from "../ui/CTAButton";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
  const headline = "40 Million Reasons to Be Here.";
  const words = headline.split(" ");

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <VideoBackground
        src="/videos/hero-loop.mp4"
        poster="/images/hero-poster.webp"
        overlay="gradient"
      />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
          }}
          className="mb-6 flex flex-wrap justify-center gap-x-4 gap-y-2 max-w-5xl"
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="font-display text-5xl md:text-7xl lg:text-8xl text-text-primary tracking-tight"
            >
              {i === 0 ? <GlowText>{word}</GlowText> : word}
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
          className="mb-12 max-w-2xl text-lg md:text-xl text-text-secondary font-light tracking-wide"
        >
          America&apos;s most visited destination. Your most powerful address.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <CTAButton href="#why" variant="primary">
            Explore the Opportunity
          </CTAButton>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-text-muted">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="text-accent" size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
}
