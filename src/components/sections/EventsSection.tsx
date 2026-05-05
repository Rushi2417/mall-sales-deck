"use client";

import { VideoBackground } from "../ui/VideoBackground";
import { ScrollReveal } from "../ui/ScrollReveal";
import { CTAButton } from "../ui/CTAButton";
import { GlowText } from "../ui/GlowText";

export function EventsSection() {
  return (
    <section id="events" className="relative min-h-screen py-32 flex items-center">
      <VideoBackground
        src="/videos/events.mp4"
        poster="/images/events-space.webp"
        overlay="dark"
      />

      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <ScrollReveal>
            <h2 className="mb-6 font-display text-5xl md:text-6xl lg:text-7xl text-text-primary">
              <GlowText>400 Events</GlowText> a Year. <br />
              <span className="italic">40 Million Witnesses.</span>
            </h2>
            <p className="text-xl text-text-secondary leading-relaxed max-w-2xl mx-auto">
              Mall of America isn&apos;t a venue. It&apos;s a global platform. Product launches, world tours, brand activations, and experiences that generate national press.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <ScrollReveal delay={0.1}>
            <div className="group h-full bg-surface-2/40 hover:bg-surface-2/80 backdrop-blur-md border border-border-custom hover:border-accent/50 p-8 rounded-xl transition-all duration-300 text-center flex flex-col items-center">
              <h3 className="text-xl font-display text-text-primary mb-4">Book an Event</h3>
              <p className="text-sm text-text-secondary mb-8 flex-grow">
                From intimate VIP gatherings in the North Garden to 70,000 sq ft concerts in the Rotunda.
              </p>
              <CTAButton href="/deck/events" variant="outline" className="w-full">
                View Venues
              </CTAButton>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="group h-full bg-surface-2/40 hover:bg-surface-2/80 backdrop-blur-md border border-border-custom hover:border-accent/50 p-8 rounded-xl transition-all duration-300 text-center flex flex-col items-center">
              <h3 className="text-xl font-display text-text-primary mb-4">Corporate Activation</h3>
              <p className="text-sm text-text-secondary mb-8 flex-grow">
                Immersive pop-ups, product launches, and experiential marketing to captive audiences.
              </p>
              <CTAButton href="/deck/leasing" variant="outline" className="w-full">
                Explore Paths
              </CTAButton>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="group h-full bg-surface-2/40 hover:bg-surface-2/80 backdrop-blur-md border border-border-custom hover:border-accent/50 p-8 rounded-xl transition-all duration-300 text-center flex flex-col items-center">
              <h3 className="text-xl font-display text-text-primary mb-4">Brand Partnership</h3>
              <p className="text-sm text-text-secondary mb-8 flex-grow">
                Strategic sponsorships, naming rights, and digital media dominance across the property.
              </p>
              <CTAButton href="/deck/sponsorship" variant="outline" className="w-full">
                View Packages
              </CTAButton>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
