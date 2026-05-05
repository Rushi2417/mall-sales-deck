"use client";

import { useState } from "react";
import { VideoBackground } from "../ui/VideoBackground";
import { ScrollReveal } from "../ui/ScrollReveal";
import { CTAButton } from "../ui/CTAButton";
import { Modal } from "../ui/Modal";
import { ContactForm } from "../ui/ContactForm";
import { Store, Building2, Ticket } from "lucide-react";

export function ClosingSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [interestType, setInterestType] = useState<string>("");

  const openContact = (type: string) => {
    setInterestType(type);
    setIsModalOpen(true);
  };

  return (
    <section id="contact" className="relative min-h-screen py-32 flex items-center bg-primary">
      <VideoBackground
        src="/videos/hero-loop.mp4"
        poster="/images/aerial.webp"
        overlay="dark"
        className="opacity-40"
      />

      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="mb-6 font-display text-5xl md:text-6xl lg:text-7xl text-text-primary">
            Your Next Chapter <span className="italic text-accent">Starts Here</span>.
          </h2>
          <p className="text-xl text-text-secondary leading-relaxed">
            Whether you&apos;re looking to lease space, activate a brand moment, or book the stage — the team is ready.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <ScrollReveal delay={0.1}>
            <div className="bg-surface/60 backdrop-blur-md border border-border-custom p-8 rounded-xl text-center">
              <Store className="mx-auto text-text-secondary mb-4" size={32} />
              <h3 className="text-lg tracking-widest uppercase text-text-primary mb-6">Lease Space</h3>
              <CTAButton onClick={() => openContact("retail")} variant="outline" className="w-full">
                Retail & Dining
              </CTAButton>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="bg-surface/60 backdrop-blur-md border border-border-custom p-8 rounded-xl text-center relative overflow-hidden">
              {/* Highlight background for center card */}
              <div className="absolute inset-0 bg-gradient-to-b from-accent/10 to-transparent pointer-events-none" />
              <Building2 className="mx-auto text-accent mb-4 relative z-10" size={32} />
              <h3 className="text-lg tracking-widest uppercase text-text-primary mb-6 relative z-10">Partner With Us</h3>
              <CTAButton onClick={() => openContact("sponsorship")} variant="gold" className="w-full relative z-10">
                Sponsorships
              </CTAButton>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="bg-surface/60 backdrop-blur-md border border-border-custom p-8 rounded-xl text-center">
              <Ticket className="mx-auto text-text-secondary mb-4" size={32} />
              <h3 className="text-lg tracking-widest uppercase text-text-primary mb-6">Book a Venue</h3>
              <CTAButton onClick={() => openContact("events")} variant="outline" className="w-full">
                Events & Acts
              </CTAButton>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <ContactForm initialInterest={interestType} onSubmitSuccess={() => setTimeout(() => setIsModalOpen(false), 2000)} />
      </Modal>
    </section>
  );
}
