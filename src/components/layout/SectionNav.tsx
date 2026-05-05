"use client";

import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "hero", label: "Overview" },
  { id: "why", label: "The Numbers" },
  { id: "retail", label: "Retail" },
  { id: "luxury", label: "Luxury" },
  { id: "dining", label: "Dining" },
  { id: "entertainment", label: "Entertainment" },
  { id: "events", label: "Events" },
  { id: "contact", label: "Contact" },
];

export function SectionNav() {
  const activeSection = useActiveSection(SECTIONS.map((s) => s.id));

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-4">
      {SECTIONS.map((section) => {
        const isActive = activeSection === section.id;
        
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="group relative flex items-center justify-end"
            aria-label={`Scroll to ${section.label}`}
          >
            {/* Tooltip */}
            <span
              className={cn(
                "absolute right-6 px-2 py-1 text-xs tracking-widest uppercase transition-all duration-300 pointer-events-none whitespace-nowrap",
                isActive 
                  ? "opacity-100 text-accent translate-x-0" 
                  : "opacity-0 text-text-secondary translate-x-4 group-hover:opacity-100 group-hover:translate-x-0"
              )}
            >
              {section.label}
            </span>
            
            {/* Dot */}
            <span
              className={cn(
                "block rounded-full transition-all duration-300",
                isActive
                  ? "w-2 h-8 bg-accent"
                  : "w-2 h-2 bg-text-muted group-hover:bg-accent-light group-hover:h-4"
              )}
            />
          </a>
        );
      })}
    </div>
  );
}
