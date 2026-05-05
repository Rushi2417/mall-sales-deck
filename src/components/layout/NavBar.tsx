"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Overview", href: "#overview" },
  { name: "Retail", href: "#retail" },
  { name: "Luxury", href: "#luxury" },
  { name: "Dining", href: "#dining" },
  { name: "Entertainment", href: "#entertainment" },
  { name: "Events", href: "#events" },
];

export function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 z-40 w-full transition-all duration-300",
        isScrolled
          ? "bg-primary/80 py-4 backdrop-blur-md border-b border-border-custom"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group relative z-50 flex items-center gap-2">
          <span className="font-display text-xl tracking-wide text-text-primary">
            MALL <span className="text-accent italic font-light">of</span> AMERICA
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm tracking-widest text-text-secondary hover:text-accent transition-colors uppercase"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-4 px-5 py-2 text-sm tracking-widest uppercase border border-accent text-accent hover:bg-accent hover:text-primary transition-all duration-300"
          >
            Contact Us
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden relative z-50 text-text-primary hover:text-accent transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-primary/95 backdrop-blur-lg z-40 flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden",
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl font-display tracking-widest text-text-primary hover:text-accent transition-colors uppercase"
          >
            {link.name}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setIsMobileMenuOpen(false)}
          className="mt-8 px-8 py-3 text-sm tracking-widest uppercase border border-accent text-accent"
        >
          Contact Us
        </a>
      </div>
    </header>
  );
}
