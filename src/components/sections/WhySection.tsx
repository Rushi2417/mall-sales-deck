import { ScrollReveal } from "../ui/ScrollReveal";
import { StatCard } from "../ui/StatCard";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { MapPin, Users, Store, DollarSign, Briefcase, Trophy } from "lucide-react";

const STATS = [
  {
    id: 1,
    value: 40,
    suffix: "M",
    label: "Annual Visitors",
    desc: "More than Disney World, Graceland, and the Grand Canyon combined.",
    icon: <Users className="text-accent" size={24} />,
  },
  {
    id: 2,
    value: 500,
    suffix: "+",
    label: "Retail Stores",
    desc: "From emerging pop-ups to global flagship locations.",
    icon: <Store className="text-accent" size={24} />,
  },
  {
    id: 3,
    value: 5.6,
    suffix: "M",
    decimals: 1,
    label: "Square Feet",
    desc: "The largest shopping and entertainment complex in North America.",
    icon: <MapPin className="text-accent" size={24} />,
  },
  {
    id: 4,
    value: 2,
    prefix: "$",
    suffix: "B+",
    label: "Economic Impact",
    desc: "Annual contribution to the local and regional economy.",
    icon: <DollarSign className="text-accent" size={24} />,
  },
  {
    id: 5,
    value: 13,
    suffix: ",000",
    label: "Employees",
    desc: "A dedicated workforce powering a city within a city.",
    icon: <Briefcase className="text-accent" size={24} />,
  },
  {
    id: 6,
    value: 1,
    prefix: "#",
    label: "US Tourist Destination",
    desc: "A global draw with a 33 million catchment area within a 50-mile radius.",
    icon: <Trophy className="text-accent" size={24} />,
  },
];

export function WhySection() {
  return (
    <section id="why" className="relative min-h-screen bg-primary py-32">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center mb-16">
          <ScrollReveal className="w-full lg:w-1/2 text-center md:text-left">
            <h2 className="mb-6 font-display text-4xl md:text-5xl lg:text-6xl text-text-primary">
              The Numbers Are <span className="italic text-accent">Undeniable</span>.
            </h2>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
              Mall of America isn&apos;t just the largest mall in the United States. It&apos;s one of the most powerful commercial platforms on the planet.
            </p>
          </ScrollReveal>

          {/* Regional Catchment Map Visual */}
          <ScrollReveal direction="left" className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative w-[300px] h-[300px] flex items-center justify-center">
              {/* Map background grid pattern */}
              <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px] rounded-full border border-border-custom opacity-50" />
              
              {/* Animated Radar/Radius Pulses */}
              <div className="absolute w-32 h-32 bg-accent/20 rounded-full animate-ping [animation-duration:3s]" />
              <div className="absolute w-64 h-64 border border-accent/30 rounded-full animate-pulse-slow" />
              <div className="absolute w-full h-full border border-border-custom rounded-full" />
              
              {/* Center Marker */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-4 h-4 bg-accent rounded-full mb-2 shadow-[0_0_15px_rgba(201,168,76,0.8)]" />
                <span className="text-xs uppercase tracking-widest text-text-primary font-medium bg-surface/80 px-3 py-1 rounded-full backdrop-blur-sm border border-border-custom">
                  Mall of America
                </span>
                <span className="absolute top-16 whitespace-nowrap text-xs text-text-muted">
                  50-Mile Radius (33M People)
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STATS.map((stat, i) => (
            <ScrollReveal key={stat.id} delay={i * 0.1}>
              <StatCard className="h-full flex flex-col justify-between group">
                <div className="mb-8 p-3 inline-flex rounded-lg bg-surface-2/50 border border-border-custom group-hover:border-accent/30 transition-colors">
                  {stat.icon}
                </div>
                <div>
                  <div className="font-display text-5xl md:text-6xl text-text-primary mb-2">
                    <AnimatedCounter
                      end={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                    />
                  </div>
                  <h3 className="text-lg font-medium text-text-primary tracking-wide uppercase mb-3">
                    {stat.label}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {stat.desc}
                  </p>
                </div>
              </StatCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
