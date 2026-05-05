"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function CTABar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show CTA bar after scrolling past hero section (approx 100vh)
      setIsVisible(window.scrollY > window.innerHeight * 0.8);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 w-full z-30 transition-all duration-500 transform",
        isVisible ? "translate-y-0" : "translate-y-full"
      )}
    >
      <div className="bg-primary/90 backdrop-blur-md border-t border-border-custom px-6 py-4 flex justify-between items-center md:hidden">
        <span className="text-sm font-display tracking-widest text-text-primary uppercase">
          Mall of America
        </span>
        <a
          href="#contact"
          className="px-4 py-2 text-xs tracking-widest uppercase bg-accent text-primary font-medium"
        >
          Contact Us
        </a>
      </div>
    </div>
  );
}
