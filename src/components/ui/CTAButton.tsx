"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface CTAButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "gold";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

export function CTAButton({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  type = "button",
  disabled = false,
}: CTAButtonProps) {
  const baseStyles = "inline-flex items-center justify-center px-8 py-4 text-sm font-medium tracking-widest uppercase transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-cta text-primary hover:bg-cta-hover",
    outline: "border border-border-custom text-text-primary hover:border-text-primary",
    gold: "bg-accent text-primary hover:bg-accent-light",
  };

  const classes = cn(baseStyles, variants[variant], className);

  if (href) {
    // If it's an anchor link or external link, use standard anchor, else use Next Link
    if (href.startsWith("#") || href.startsWith("http")) {
      return (
        <a href={href} className={classes} onClick={onClick}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled}>
      {children}
    </button>
  );
}
