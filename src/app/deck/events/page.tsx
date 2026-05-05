import Link from "next/link";
import { ChevronLeft, Calendar, Users, MapPin, MonitorPlay } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CTAButton } from "@/components/ui/CTAButton";
import { CustomCursor } from "@/components/layout/CustomCursor";

export default function EventsModule() {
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
          <span className="font-display text-text-primary tracking-widest">EVENTS PLATFORM</span>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal>
            <h1 className="font-display text-5xl md:text-7xl text-text-primary mb-6">
              Global <span className="text-accent italic">Activations</span>
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl leading-relaxed mb-12">
              From intimate VIP gatherings in the luxury wing to 70,000 sq ft concerts in the Rotunda. We provide the stage, the audience, and the infrastructure.
            </p>
          </ScrollReveal>

          {/* Capabilities Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <ScrollReveal delay={0.1}>
              <div className="bg-surface-2 p-8 rounded-xl border border-border-custom hover:border-accent/50 transition-colors">
                <Calendar className="text-accent mb-4" size={32} />
                <h3 className="text-xl text-text-primary mb-2 tracking-wide">400+ Annual Events</h3>
                <p className="text-text-secondary">Consistent programming that draws local, national, and international media coverage.</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="bg-surface-2 p-8 rounded-xl border border-border-custom hover:border-accent/50 transition-colors">
                <Users className="text-accent mb-4" size={32} />
                <h3 className="text-xl text-text-primary mb-2 tracking-wide">Captive Audience</h3>
                <p className="text-text-secondary">Access to 40 million annual visitors with built-in foot traffic and multi-demographic reach.</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="bg-surface-2 p-8 rounded-xl border border-border-custom hover:border-accent/50 transition-colors">
                <MapPin className="text-accent mb-4" size={32} />
                <h3 className="text-xl text-text-primary mb-2 tracking-wide">Turnkey Spaces</h3>
                <p className="text-text-secondary">Flexible footprints from 500 sq ft pop-ups to 70,000 sq ft full-scale concert venues.</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="bg-surface-2 p-8 rounded-xl border border-border-custom hover:border-accent/50 transition-colors">
                <MonitorPlay className="text-accent mb-4" size={32} />
                <h3 className="text-xl text-text-primary mb-2 tracking-wide">A/V & Production</h3>
                <p className="text-text-secondary">In-house staging, lighting, LED screens, and dedicated production support teams.</p>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.5} className="mt-16 text-center">
            <CTAButton href="mailto:events@mallofamerica.com" variant="gold">
              Inquire About Booking
            </CTAButton>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
