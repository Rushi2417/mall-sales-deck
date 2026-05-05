"use client";

import { useScrollProgress } from "@/hooks/useScrollProgress";

export function ProgressBar() {
  const completion = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 z-50 h-[2px] w-full bg-primary">
      <div
        className="h-full bg-accent transition-all duration-300 ease-out"
        style={{ width: `${completion}%` }}
      />
    </div>
  );
}
