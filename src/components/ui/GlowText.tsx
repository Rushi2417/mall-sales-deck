"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlowTextProps {
  children: ReactNode;
  className?: string;
  as?: React.ElementType;
}

export function GlowText({ children, className, as: Component = "span" }: GlowTextProps) {
  return (
    <Component
      className={cn(
        "relative inline-block bg-gradient-to-r from-accent-light via-accent to-accent-light bg-[length:200%_auto] bg-clip-text text-transparent animate-shimmer",
        className
      )}
    >
      {children}
    </Component>
  );
}
