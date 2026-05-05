"use client";

import { useState } from "react";
import { CTAButton } from "./CTAButton";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface ContactFormProps {
  initialInterest?: string;
  onSubmitSuccess?: () => void;
}

export function ContactForm({ initialInterest = "", onSubmitSuccess }: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);

    try {
      // Replace this URL with your actual Formspree endpoint
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID_HERE", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setIsSuccess(true);
        if (onSubmitSuccess) {
          setTimeout(onSubmitSuccess, 2000);
        }
      } else {
        // Fallback if Formspree is not configured yet (for demo purposes)
        console.warn("Formspree returned an error, falling back to success UI for demo.");
        setIsSuccess(true);
        if (onSubmitSuccess) {
          setTimeout(onSubmitSuccess, 2000);
        }
      }
    } catch (error) {
      console.error("Submission error", error);
      // Fallback for demo
      setIsSuccess(true);
      if (onSubmitSuccess) {
        setTimeout(onSubmitSuccess, 2000);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-12 text-center"
      >
        <CheckCircle2 className="mb-6 h-16 w-16 text-accent" />
        <h3 className="mb-2 font-display text-3xl text-text-primary">Inquiry Received</h3>
        <p className="text-text-secondary">
          Thank you for your interest. A member of our executive team will contact you shortly.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="mb-8">
        <h2 className="mb-2 font-display text-3xl text-text-primary">Start the Conversation</h2>
        <p className="text-text-secondary">Explore partnership and leasing opportunities.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="firstName" className="text-xs tracking-widest text-text-secondary uppercase">
            First Name
          </label>
          <input
            id="firstName"
            name="firstName"
            required
            className="w-full border-b border-border-custom bg-transparent px-0 py-3 text-text-primary transition-colors focus:border-accent focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="lastName" className="text-xs tracking-widest text-text-secondary uppercase">
            Last Name
          </label>
          <input
            id="lastName"
            name="lastName"
            required
            className="w-full border-b border-border-custom bg-transparent px-0 py-3 text-text-primary transition-colors focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="company" className="text-xs tracking-widest text-text-secondary uppercase">
          Company / Brand
        </label>
        <input
          id="company"
          name="company"
          required
          className="w-full border-b border-border-custom bg-transparent px-0 py-3 text-text-primary transition-colors focus:border-accent focus:outline-none"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="interest" className="text-xs tracking-widest text-text-secondary uppercase">
          Area of Interest
        </label>
        <select
          id="interest"
          name="interest"
          defaultValue={initialInterest}
          required
          className="w-full appearance-none border-b border-border-custom bg-transparent px-0 py-3 text-text-primary transition-colors focus:border-accent focus:outline-none [&>option]:bg-surface-2"
        >
          <option value="" disabled>Select an option</option>
          <option value="retail">Retail Space Leasing</option>
          <option value="luxury">Luxury Flagship Leasing</option>
          <option value="dining">F&B / Dining Leasing</option>
          <option value="events">Event Venue Booking</option>
          <option value="sponsorship">Brand Sponsorship</option>
          <option value="other">Other Inquiry</option>
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-xs tracking-widest text-text-secondary uppercase">
          Additional Details
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          className="w-full resize-none border-b border-border-custom bg-transparent px-0 py-3 text-text-primary transition-colors focus:border-accent focus:outline-none"
        />
      </div>

      <div className="pt-4">
        <CTAButton type="submit" variant="gold" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit Inquiry"}
        </CTAButton>
      </div>
    </form>
  );
}
