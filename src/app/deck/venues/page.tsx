import Link from "next/link";
import { ChevronLeft, Info } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CTAButton } from "@/components/ui/CTAButton";
import { CustomCursor } from "@/components/layout/CustomCursor";

export default function VenuesModule() {
  const venues = [
    {
      id: "rotunda",
      name: "The Huntington Bank Rotunda",
      desc: "Our premier, 70,000 square foot space situated in the very center of the mall. Known for hosting massive concerts, celebrity book signings, and global product launches.",
      capacity: "Up to 5,000",
      bestFor: "Concerts, major PR events, large-scale consumer activations",
      features: ["Full A/V rig", "Green rooms", "Multi-level viewing", "Direct load-in access"]
    },
    {
      id: "north-garden",
      name: "North Garden Atrium",
      desc: "An elegant, naturally lit space located in our luxury wing. Perfect for premium brand moments, intimate galas, and VIP receptions.",
      capacity: "Up to 500",
      bestFor: "Luxury brand activations, corporate receptions, press conferences",
      features: ["Natural skylight", "Premium adjacencies", "Customizable floor plan", "High-end aesthetic"]
    },
    {
      id: "nickelodeon",
      name: "Nickelodeon Universe Buyout",
      desc: "Rent out the entire 7-acre indoor theme park for the ultimate private corporate event or massive fan experience.",
      capacity: "Up to 7,000",
      bestFor: "Corporate holiday parties, massive team building, private VIP nights",
      features: ["Unlimited rides", "Custom catering", "Branded lighting", "Entertainment staff"]
    }
  ];

  return (
    <main className="min-h-screen bg-primary pb-20">
      <CustomCursor />
      
      <nav className="fixed top-0 left-0 w-full z-40 bg-primary/80 backdrop-blur-md border-b border-border-custom px-6 py-4">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/deck#events" className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors">
            <ChevronLeft size={20} />
            <span className="text-sm tracking-widest uppercase">Back to Deck</span>
          </Link>
          <span className="font-display text-text-primary tracking-widest">VENUES</span>
        </div>
      </nav>

      <section className="pt-32 px-6">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal className="mb-20 text-center">
            <h1 className="font-display text-5xl md:text-7xl text-text-primary mb-6">
              Stages of <span className="text-accent italic">All Sizes</span>
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
              Explore our diverse portfolio of event spaces, each offering unique capabilities and built-in foot traffic.
            </p>
          </ScrollReveal>

          <div className="space-y-12">
            {venues.map((venue, i) => (
              <ScrollReveal key={venue.id} delay={i * 0.1}>
                <div className="bg-surface-2 rounded-2xl border border-border-custom overflow-hidden flex flex-col md:flex-row">
                  {/* Placeholder for venue image */}
                  <div className="md:w-2/5 bg-surface relative min-h-[300px]">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/50 to-primary/80 flex items-center justify-center p-8 text-center">
                      <span className="font-display text-text-muted text-2xl">{venue.name} <br/>Image</span>
                    </div>
                  </div>
                  
                  <div className="p-8 md:p-12 md:w-3/5 flex flex-col justify-center">
                    <h2 className="text-3xl font-display text-text-primary mb-4">{venue.name}</h2>
                    <p className="text-text-secondary mb-8">{venue.desc}</p>
                    
                    <div className="grid grid-cols-2 gap-6 mb-8">
                      <div>
                        <span className="block text-xs tracking-widest text-text-muted uppercase mb-1">Capacity</span>
                        <span className="text-text-primary font-medium">{venue.capacity}</span>
                      </div>
                      <div>
                        <span className="block text-xs tracking-widest text-text-muted uppercase mb-1">Best For</span>
                        <span className="text-text-primary text-sm">{venue.bestFor}</span>
                      </div>
                    </div>
                    
                    <div>
                      <span className="block text-xs tracking-widest text-text-muted uppercase mb-3 flex items-center gap-2">
                        <Info size={14} /> Key Features
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {venue.features.map(feature => (
                          <span key={feature} className="px-3 py-1 bg-primary border border-border-custom rounded-full text-xs text-text-secondary">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.4} className="mt-20 text-center">
            <CTAButton href="mailto:events@mallofamerica.com" variant="outline">
              Check Availability & Pricing
            </CTAButton>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
