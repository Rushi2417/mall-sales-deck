import Link from "next/link";
import { ChevronLeft, Store, Diamond, UtensilsCrossed, Clock } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CTAButton } from "@/components/ui/CTAButton";
import { CustomCursor } from "@/components/layout/CustomCursor";

export default function LeasingModule() {
  const paths = [
    {
      title: "Luxury Flagship",
      icon: <Diamond className="text-accent mb-4" size={32} />,
      desc: "Prime placement in the North Garden expansion among the world's most prestigious brands.",
      sqft: "3,000 - 15,000 sq ft",
      target: "European fashion houses, fine jewelry, luxury automotive."
    },
    {
      title: "Retail & Apparel",
      icon: <Store className="text-accent mb-4" size={32} />,
      desc: "High-traffic corridors with proven adjacencies to global fast-fashion and specialty leaders.",
      sqft: "1,000 - 10,000+ sq ft",
      target: "Apparel, tech, beauty, home goods, specialty retail."
    },
    {
      title: "F&B / Dining",
      icon: <UtensilsCrossed className="text-accent mb-4" size={32} />,
      desc: "Turnkey and white-box spaces for full-service, fast-casual, and experiential dining concepts.",
      sqft: "500 - 8,000 sq ft",
      target: "Chef-driven concepts, international chains, innovative QSR."
    },
    {
      title: "Pop-Up & Short Term",
      icon: <Clock className="text-accent mb-4" size={32} />,
      desc: "Low-barrier entry for digitally native brands looking to test physical retail at scale.",
      sqft: "Kiosks to 2,000 sq ft",
      target: "DTC brands, seasonal activations, product launches."
    }
  ];

  return (
    <main className="min-h-screen bg-primary">
      <CustomCursor />
      
      <nav className="fixed top-0 left-0 w-full z-40 bg-primary/80 backdrop-blur-md border-b border-border-custom px-6 py-4">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/deck#retail" className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors">
            <ChevronLeft size={20} />
            <span className="text-sm tracking-widest uppercase">Back to Deck</span>
          </Link>
          <span className="font-display text-text-primary tracking-widest">LEASING PATHS</span>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <h1 className="font-display text-5xl md:text-7xl text-text-primary mb-6">
              Find Your <span className="text-accent italic">Footprint</span>
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl leading-relaxed mb-16">
              With 5.6 million square feet of gross leasable area, we have the exact environment to accelerate your brand&apos;s growth.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {paths.map((path, i) => (
              <ScrollReveal key={path.title} delay={i * 0.1}>
                <div className="bg-surface-2 p-8 rounded-xl border border-border-custom hover:border-accent/50 transition-all duration-300 h-full flex flex-col group">
                  {path.icon}
                  <h3 className="text-2xl font-display text-text-primary mb-3">{path.title}</h3>
                  <p className="text-text-secondary mb-6 flex-grow">{path.desc}</p>
                  
                  <div className="space-y-3 mt-auto pt-6 border-t border-border-custom">
                    <div className="flex justify-between items-center">
                      <span className="text-xs tracking-widest text-text-muted uppercase">Avg Space</span>
                      <span className="text-sm font-medium text-text-primary">{path.sqft}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs tracking-widest text-text-muted uppercase">Target</span>
                      <span className="text-sm text-text-primary text-right max-w-[60%]">{path.target}</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.4} className="text-center">
            <CTAButton href="mailto:leasing@mallofamerica.com" variant="gold">
              Contact Leasing Team
            </CTAButton>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
