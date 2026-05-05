"use client";

import { useRef, useEffect, useState, ReactNode } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface HorizontalScrollProps {
  children: ReactNode;
  className?: string;
  topContent?: ReactNode;
  bottomContent?: ReactNode;
}

export function HorizontalScroll({ children, className, topContent, bottomContent }: HorizontalScrollProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollWidth, setScrollWidth] = useState(0);

  useEffect(() => {
    const updateDimensions = () => {
      if (scrollRef.current) {
        setScrollWidth(scrollRef.current.scrollWidth);
      }
    };
    
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    const timeout = setTimeout(updateDimensions, 500);
    
    return () => {
      window.removeEventListener("resize", updateDimensions);
      clearTimeout(timeout);
    };
  }, [children]);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const x = useTransform(
    smoothProgress,
    [0, 1],
    [0, typeof window !== "undefined" ? -(scrollWidth - window.innerWidth) : 0]
  );

  return (
    <div
      ref={targetRef}
      className={cn("relative", className)}
      style={{ height: scrollWidth > 0 ? `${scrollWidth}px` : "300vh" }}
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        {topContent && (
          <div className="absolute top-0 left-0 w-full z-10">
            {topContent}
          </div>
        )}

        <motion.div
          ref={scrollRef}
          style={{ x }}
          className="flex gap-6 md:gap-8 pl-[8vw] pr-[8vw] w-max will-change-transform items-center"
        >
          {children}
        </motion.div>

        {bottomContent && (
          <div className="absolute bottom-0 left-0 w-full z-10">
            {bottomContent}
          </div>
        )}
      </div>
    </div>
  );
}
