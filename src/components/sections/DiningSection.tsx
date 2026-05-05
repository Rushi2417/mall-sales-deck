"use client";

import { VideoBackground } from "../ui/VideoBackground";
import { ScrollReveal } from "../ui/ScrollReveal";
import { CTAButton } from "../ui/CTAButton";
import { Utensils, GlassWater, Coffee, Pizza } from "lucide-react";

const DINING_CONCEPTS = [
  { id: 1, label: "Fine Dining", count: 12, icon: <Utensils size={32} /> },
  { id: 2, label: "Casual & Experiential", count: 24, icon: <Pizza size={32} /> },
  { id: 3, label: "Bars & Nightlife", count: 8, icon: <GlassWater size={32} /> },
  { id: 4, label: "Quick Service & Cafes", count: 18, icon: <Coffee size={32} /> },
];

export function DiningSection() {
  return (
    <section id="dining" className="relative min-h-screen py-32 flex items-center">
      <VideoBackground
        src="/videos/dining.mp4"
        poster="/images/dining-scene.webp"
        overlay="dark"
      />

      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-20">
          <ScrollReveal>
            <h2 className="mb-6 font-display text-4xl md:text-5xl lg:text-6xl text-text-primary">
              50+ Concepts. <br />
              <span className="italic text-accent">Zero Chain Fatigue.</span>
            </h2>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
              From James Beard-level dining to fast-casual innovation, Mall of America&apos;s food landscape draws guests who stay, spend, and return. We are a food destination, not just a food court.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {DINING_CONCEPTS.map((concept, i) => (
            <ScrollReveal key={concept.id} delay={i * 0.1}>
              <div className="group border border-border-custom bg-black/40 backdrop-blur-md rounded-xl p-8 transition-all duration-300 hover:bg-black/60 hover:border-accent/50 text-center flex flex-col items-center">
                <div className="text-accent mb-6 transform transition-transform group-hover:scale-110 duration-300">
                  {concept.icon}
                </div>
                <div className="font-display text-4xl text-text-primary mb-2">
                  {concept.count}
                </div>
                <div className="text-sm tracking-widest text-text-secondary uppercase">
                  {concept.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.4}>
          <CTAButton href="#contact" variant="primary">
            F&B Leasing Inquiries
          </CTAButton>
        </ScrollReveal>
      </div>
    </section>
  );
}
