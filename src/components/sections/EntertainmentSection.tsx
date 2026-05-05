"use client";

import { VideoBackground } from "../ui/VideoBackground";
import { ScrollReveal } from "../ui/ScrollReveal";
import { CTAButton } from "../ui/CTAButton";
import { FerrisWheel, Fish, Plane, Gamepad2, Ticket, Tent } from "lucide-react";
import { motion } from "framer-motion";

const ATTRACTIONS = [
  { id: 1, name: "Nickelodeon Universe", desc: "7-acre indoor theme park with 27 rides", icon: <FerrisWheel size={32} />, color: "from-orange-500/20 to-transparent" },
  { id: 2, name: "SEA LIFE Aquarium", desc: "10,000 sea creatures in a 1.3M gallon tank", icon: <Fish size={32} />, color: "from-blue-500/20 to-transparent" },
  { id: 3, name: "FlyOver America", desc: "Immersive flight simulation ride", icon: <Plane size={32} />, color: "from-cyan-500/20 to-transparent" },
  { id: 4, name: "Crayola Experience", desc: "Interactive family discovery center", icon: <Tent size={32} />, color: "from-yellow-500/20 to-transparent" },
  { id: 5, name: "Escape Games & VR", desc: "State-of-the-art interactive gaming", icon: <Gamepad2 size={32} />, color: "from-purple-500/20 to-transparent" },
  { id: 6, name: "Comedy & Entertainment", desc: "Live shows, bowling, and mini golf", icon: <Ticket size={32} />, color: "from-pink-500/20 to-transparent" },
];

export function EntertainmentSection() {
  return (
    <section id="entertainment" className="relative min-h-screen py-32 bg-primary overflow-hidden">
      <VideoBackground
        src="/videos/entertainment.mp4"
        poster="/images/events-space.webp"
        overlay="dark"
        className="opacity-40"
      />
      
      {/* Dynamic background element */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-[#051525] opacity-60 mix-blend-multiply" />
      
      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <ScrollReveal className="text-center max-w-4xl mx-auto mb-20">
          <h2 className="mb-6 font-display text-4xl md:text-5xl lg:text-6xl text-text-primary uppercase tracking-tight">
            This Isn&apos;t a Mall With a Theme Park. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">This Is a Destination.</span>
          </h2>
          <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
            Nickelodeon Universe. SEA LIFE Aquarium. Flyover America. 27 rides. 10,000 sea creatures. All under one roof. We are the definition of retail-entertainment integration.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {ATTRACTIONS.map((attr, i) => (
            <ScrollReveal key={attr.id} delay={i * 0.1}>
              <motion.div 
                whileHover={{ y: -10 }}
                className="group relative h-full rounded-2xl border border-white/5 bg-surface-2/50 backdrop-blur-sm overflow-hidden"
              >
                {/* Color gradient hover effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${attr.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative p-8 flex flex-col h-full">
                  <div className="mb-6 p-4 inline-flex rounded-xl bg-white/5 border border-white/10 group-hover:bg-white/10 transition-colors text-white">
                    {attr.icon}
                  </div>
                  <h3 className="text-xl font-medium text-text-primary mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/70 transition-all">
                    {attr.name}
                  </h3>
                  <p className="text-text-secondary mt-auto">
                    {attr.desc}
                  </p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3} className="text-center">
          <CTAButton href="#contact" variant="outline" className="border-white/20 hover:bg-white hover:text-black hover:border-white">
            Explore All Attractions
          </CTAButton>
        </ScrollReveal>
      </div>
    </section>
  );
}
