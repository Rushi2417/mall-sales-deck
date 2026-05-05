import Link from "next/link";
import { ChevronLeft, Target, Presentation, Star } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CTAButton } from "@/components/ui/CTAButton";
import { CustomCursor } from "@/components/layout/CustomCursor";

export default function SponsorshipModule() {
  return (
    <main className="min-h-screen bg-primary">
      <CustomCursor />
      
      {/* Mini Nav */}
      <nav className="fixed top-0 left-0 w-full z-40 bg-primary/80 backdrop-blur-md border-b border-border-custom px-6 py-4">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/deck#events" className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors">
            <ChevronLeft size={20} />
            <span className="text-sm tracking-widest uppercase">Back to Deck</span>
          </Link>
          <span className="font-display text-text-primary tracking-widest">SPONSORSHIPS</span>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal>
            <h1 className="font-display text-5xl md:text-7xl text-text-primary mb-6">
              Own the <span className="text-accent italic">Experience</span>
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl leading-relaxed mb-16">
              Strategic partnerships that integrate your brand into the fabric of America&apos;s most visited destination. From digital dominance to physical naming rights.
            </p>
          </ScrollReveal>

          {/* Tiers */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Supporting */}
            <ScrollReveal delay={0.1}>
              <div className="h-full bg-surface p-8 rounded-xl border border-border-custom flex flex-col">
                <div className="mb-6 inline-flex p-3 rounded-full bg-surface-2">
                  <Target className="text-text-secondary" size={24} />
                </div>
                <h3 className="text-2xl font-display text-text-primary mb-2">Supporting</h3>
                <p className="text-sm text-text-secondary mb-8 flex-grow">
                  Targeted digital campaigns across our 500+ screens and social media network.
                </p>
                <div className="text-xl font-medium text-text-primary mb-4">$50k - $250k</div>
              </div>
            </ScrollReveal>

            {/* Premier */}
            <ScrollReveal delay={0.2}>
              <div className="h-full bg-surface-2 p-8 rounded-xl border border-border-custom relative flex flex-col transform md:-translate-y-4 shadow-2xl shadow-accent/5">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gray-300 to-gray-400 rounded-t-xl" />
                <div className="mb-6 inline-flex p-3 rounded-full bg-surface">
                  <Presentation className="text-gray-300" size={24} />
                </div>
                <h3 className="text-2xl font-display text-text-primary mb-2">Premier</h3>
                <p className="text-sm text-text-secondary mb-8 flex-grow">
                  Physical activations, event sponsorships, and category exclusivity.
                </p>
                <div className="text-xl font-medium text-text-primary mb-4">$250k - $1M</div>
              </div>
            </ScrollReveal>

            {/* Presenting */}
            <ScrollReveal delay={0.3}>
              <div className="h-full bg-gradient-to-br from-[#1a1710] to-[#0a0a0a] p-8 rounded-xl border border-accent/30 relative flex flex-col transform md:-translate-y-8 shadow-2xl shadow-accent/10">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-light to-accent rounded-t-xl" />
                <div className="mb-6 inline-flex p-3 rounded-full bg-accent/10">
                  <Star className="text-accent" size={24} />
                </div>
                <h3 className="text-2xl font-display text-accent mb-2">Presenting</h3>
                <p className="text-sm text-text-secondary mb-8 flex-grow">
                  Naming rights to major attractions (e.g. Nickelodeon Universe) and unprecedented property-wide dominance.
                </p>
                <div className="text-xl font-medium text-accent mb-4">$1M+</div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.5} className="mt-20 text-center">
            <CTAButton href="mailto:partnerships@mallofamerica.com" variant="outline">
              Request Media Kit
            </CTAButton>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
