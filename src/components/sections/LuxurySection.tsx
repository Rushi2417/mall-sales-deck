"use client";

import { ScrollReveal } from "../ui/ScrollReveal";
import { HorizontalScroll } from "../ui/HorizontalScroll";
import { CTAButton } from "../ui/CTAButton";
import { GlowText } from "../ui/GlowText";
import Image from "next/image";
import { motion } from "framer-motion";

const LUXURY_CARDS = [
  {
    src: "/images/luxury-storefront-1.webp",
    label: "North Garden Atrium",
    sublabel: "Luxury Flagship District",
  },
  {
    src: "/images/luxury-storefront-2.webp",
    label: "High-End Storefronts",
    sublabel: "Premium Retail Adjacencies",
  },
  {
    src: "/images/luxury-storefront-3.webp",
    label: "Exclusive Boutiques",
    sublabel: "Limited-Edition Formats",
  },
  {
    src: "/images/luxury-storefront-4.webp",
    label: "Curated Experiences",
    sublabel: "VIP Clienteling Space",
  },
  {
    src: "/images/luxury-storefront-5.webp",
    label: "Private Events",
    sublabel: "After-Hours Activations",
  },
];

export function LuxurySection() {
  const headerContent = (
    <div className="px-6 md:px-16 pt-24 pb-8 bg-gradient-to-b from-[#F5F0E8] via-[#F5F0E8] to-transparent pointer-events-none">
      <ScrollReveal className="max-w-4xl pointer-events-auto">
        <span className="block text-xs uppercase tracking-[0.3em] text-[#C9A84C] mb-4 font-medium">
          Premium Positioning
        </span>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#0a0a0a] font-medium tracking-tight leading-tight mb-4">
          The Midwest&apos;s Only True{" "}
          <span className="italic relative inline-block">
            Luxury Destination
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-2 left-0 w-full h-[2px] bg-[#C9A84C] origin-left"
            />
          </span>
        </h2>
        <p className="text-lg md:text-xl text-[#0a0a0a]/70 leading-relaxed max-w-2xl">
          Elevated positioning. Affluent clientele. The North Garden wing attracts a
          distinct demographic that shops, dines, and stays longer.
        </p>
      </ScrollReveal>
    </div>
  );

  const footerContent = (
    <div className="px-6 md:px-16 pb-24 pt-8 bg-gradient-to-t from-[#F5F0E8] via-[#F5F0E8] to-transparent pointer-events-none">
      <div className="flex flex-col md:flex-row justify-between items-end gap-12 border-t border-[#0a0a0a]/10 pt-12 max-w-7xl mx-auto pointer-events-auto">
        <ScrollReveal direction="up" className="max-w-2xl">
          <span className="text-[#C9A84C] text-6xl font-display leading-none block mb-2">&ldquo;</span>
          <p className="font-display text-xl md:text-2xl text-[#0a0a0a] italic leading-relaxed">
            The North Garden has redefined how luxury operates in the Midwest. The foot
            traffic is entirely distinct — and the clientele&apos;s spend-per-visit is 3×
            the mall average.
          </p>
          <p className="mt-4 text-xs uppercase tracking-widest text-[#0a0a0a]/50 font-medium">
            — Global VP of Retail, European Fashion House
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2} className="shrink-0 pointer-events-auto">
          <CTAButton href="#contact" variant="primary">
            Explore Flagship Opportunities
          </CTAButton>
        </ScrollReveal>
      </div>
    </div>
  );

  return (
    <section id="luxury" className="relative bg-[#F5F0E8]">
      {/* Horizontal Scroll Gallery */}
      <HorizontalScroll topContent={headerContent} bottomContent={footerContent}>
        {LUXURY_CARDS.map((card, i) => (
          <div
            key={i}
            className="relative flex-shrink-0 w-[75vw] md:w-[40vw] lg:w-[35vw] h-[45vh] md:h-[50vh] rounded-xl overflow-hidden group shadow-2xl border border-[#0a0a0a]/10"
          >
            {/* Fallback background */}
            <div className="absolute inset-0 bg-[#E8E0D0] flex items-center justify-center">
              <span className="font-display text-[#0a0a0a]/20 text-xl text-center px-4">
                {card.label}
              </span>
            </div>

            {/* Image */}
            <Image
              src={card.src}
              alt={card.label}
              fill
              sizes="(max-width: 768px) 75vw, 40vw"
              className="object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-[#0a0a0a]/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

            {/* Card label */}
            <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
              <p className="text-white font-display text-xl">{card.label}</p>
              <p className="text-white/80 text-xs uppercase tracking-widest mt-1 font-medium">
                {card.sublabel}
              </p>
            </div>
          </div>
        ))}
      </HorizontalScroll>
    </section>
  );
}
