"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "../ui/ScrollReveal";
import { CTAButton } from "../ui/CTAButton";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = [
  { id: "luxury", label: "Luxury", brands: ["Gucci", "Louis Vuitton", "Hermès", "Rolex", "Cartier", "Tiffany & Co."] },
  { id: "fashion", label: "Fashion", brands: ["Zara", "H&M", "Aritzia", "Lululemon", "Nike", "Levi's"] },
  { id: "tech", label: "Tech", brands: ["Apple", "Samsung", "Microsoft", "Dyson", "Sony", "Bose"] },
  { id: "beauty", label: "Beauty", brands: ["Sephora", "MAC", "Lush", "Kiehl's", "Chanel Beauty", "Jo Malone"] },
  { id: "specialty", label: "Specialty", brands: ["Lego", "Build-A-Bear", "M&M's World", "Nespresso", "Peloton", "Tesla"] },
];

export function RetailSection() {
  const [activeTab, setActiveTab] = useState(CATEGORIES[0].id);

  return (
    <section id="retail" className="relative bg-surface py-32 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
        
        {/* Left Side - Image / Brands Gallery */}
        <div className="w-full lg:w-1/2 h-[600px] relative rounded-2xl overflow-hidden border border-border-custom bg-primary group">
          <Image
            src="/images/retail-floor.webp"
            alt="Retail Floor at Mall of America"
            fill
            className="object-cover opacity-60 mix-blend-luminosity group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
          />
          
          {/* Fallback pattern if image is missing */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-surface/90" />

          {/* Floating Brand Display */}
          <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
            <ScrollReveal direction="left">
              <div className="backdrop-blur-xl bg-black/40 border border-white/10 rounded-xl p-8 max-w-md">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h4 className="text-accent text-sm tracking-widest uppercase mb-6">
                      Featured {CATEGORIES.find(c => c.id === activeTab)?.label}
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {CATEGORIES.find(c => c.id === activeTab)?.brands.map((brand, i) => (
                        <span 
                          key={i} 
                          className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-text-primary"
                        >
                          {brand}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Right Side - Content */}
        <div className="w-full lg:w-1/2">
          <ScrollReveal>
            <h2 className="mb-6 font-display text-4xl md:text-5xl lg:text-6xl text-text-primary">
              500 Stores. <br /><span className="italic text-accent">One Address.</span>
            </h2>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-12">
              From global flagship launches to curated pop-ups, Mall of America offers a retail environment unlike any other in North America.
            </p>
          </ScrollReveal>

          {/* Tab Navigation */}
          <ScrollReveal delay={0.2} className="mb-12">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`px-6 py-3 text-sm tracking-widest uppercase transition-all duration-300 rounded-full border ${
                    activeTab === cat.id
                      ? "bg-accent border-accent text-primary font-medium"
                      : "bg-transparent border-border-custom text-text-secondary hover:border-text-muted hover:text-text-primary"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Stats & CTA */}
          <ScrollReveal delay={0.4} className="flex flex-col sm:flex-row items-start sm:items-center gap-8 mb-12">
            <div className="space-y-1">
              <span className="block text-3xl font-display text-text-primary">95%</span>
              <span className="block text-xs tracking-widest text-text-muted uppercase">Avg Occupancy</span>
            </div>
            <div className="hidden sm:block w-px h-12 bg-border-custom" />
            <div className="space-y-1">
              <span className="block text-3xl font-display text-text-primary">7.5 Yrs</span>
              <span className="block text-xs tracking-widest text-text-muted uppercase">Avg Lease Length</span>
            </div>
            <div className="hidden sm:block w-px h-12 bg-border-custom" />
            <div className="space-y-1">
              <span className="block text-3xl font-display text-text-primary">High</span>
              <span className="block text-xs tracking-widest text-text-muted uppercase">Foot Traffic / Sq Ft</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.5}>
            <CTAButton href="#contact" variant="outline">
              Inquire About Space
            </CTAButton>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
}
