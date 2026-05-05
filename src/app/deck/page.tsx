import { NavBar } from "@/components/layout/NavBar";
import { SectionNav } from "@/components/layout/SectionNav";
import { ProgressBar } from "@/components/layout/ProgressBar";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { CTABar } from "@/components/layout/CTABar";

import { HeroSection } from "@/components/sections/HeroSection";
import { WhySection } from "@/components/sections/WhySection";
import { RetailSection } from "@/components/sections/RetailSection";
import { LuxurySection } from "@/components/sections/LuxurySection";
import { DiningSection } from "@/components/sections/DiningSection";
import { EntertainmentSection } from "@/components/sections/EntertainmentSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { ClosingSection } from "@/components/sections/ClosingSection";

export default function DeckPage() {
  return (
    <>
      <CustomCursor />
      <ProgressBar />
      <NavBar />
      <SectionNav />
      
      <main className="flex min-h-screen flex-col items-center justify-between">
        <HeroSection />
        <WhySection />
        <RetailSection />
        <LuxurySection />
        <DiningSection />
        <EntertainmentSection />
        <EventsSection />
        <ClosingSection />
      </main>

      <CTABar />
    </>
  );
}
