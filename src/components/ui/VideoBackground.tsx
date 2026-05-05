"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface VideoBackgroundProps {
  src: string;
  poster?: string;
  overlay?: "dark" | "gradient" | "none";
  className?: string;
}

export function VideoBackground({
  src,
  poster,
  overlay = "dark",
  className,
}: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Only autoplay if user doesn't prefer reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
    if (!prefersReducedMotion && videoRef.current) {
      videoRef.current.play().catch((e) => {
        console.log("Autoplay prevented:", e);
      });
    }
  }, []);

  return (
    <div className={cn("absolute inset-0 w-full h-full overflow-hidden", className)}>
      {/* Fallback gradient if video fails */}
      {error && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-surface-2 to-primary animate-pulse-slow" />
      )}

      {/* Poster image fallback (shows while loading OR if video errors) */}
      {(!isVideoLoaded || error) && poster && (
        <Image
          src={poster}
          alt="Background placeholder"
          fill
          className="object-cover"
          priority
        />
      )}

      {/* Video element */}
      {!error && (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          autoPlay
          onLoadedData={() => setIsVideoLoaded(true)}
          onError={() => setError(true)}
          className={cn(
            "absolute inset-0 w-full h-full object-cover transition-opacity duration-1000",
            isVideoLoaded ? "opacity-100" : "opacity-0"
          )}
        />
      )}

      {/* Overlays */}
      {overlay === "dark" && (
        <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />
      )}
      {overlay === "gradient" && (
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
      )}
    </div>
  );
}
