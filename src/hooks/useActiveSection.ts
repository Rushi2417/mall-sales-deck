"use client";

import { useEffect, useState } from "react";

export function useActiveSection(sectionIds: string[]) {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0]);

  useEffect(() => {
    const observers = new Map<string, IntersectionObserver>();
    const visibilityMap = new Map<string, number>();

    const callback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        visibilityMap.set(entry.target.id, entry.intersectionRatio);
      });

      // Find the section with the highest visibility ratio
      let maxRatio = 0;
      let mostVisibleSection = activeSection;

      visibilityMap.forEach((ratio, id) => {
        if (ratio > maxRatio) {
          maxRatio = ratio;
          mostVisibleSection = id;
        }
      });

      if (maxRatio > 0 && mostVisibleSection !== activeSection) {
        setActiveSection(mostVisibleSection);
      }
    };

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        const observer = new IntersectionObserver(callback, {
          root: null,
          rootMargin: "-20% 0px -20% 0px", // Trigger when element is well within viewport
          threshold: [0, 0.25, 0.5, 0.75, 1],
        });
        observer.observe(element);
        observers.set(id, observer);
      }
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [sectionIds, activeSection]);

  return activeSection;
}
