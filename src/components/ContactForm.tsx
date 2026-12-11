"use client";

import { Send } from "lucide-react";

export function ContactForm() {
  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-border bg-white focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20";

  return (
    <form
      aria-describedby="contact-delivery-notice"
      onSubmit={(e) => {
        e.preventDefault();
      }}
      className="space-y-4"
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <input
          required
          type="text"
          name="name"
          aria-label="Your name (required)"
          autoComplete="name"
          placeholder="Your Name *"
          className={inputClass}
          suppressHydrationWarning
        />
        <input
          required
          type="tel"
          name="phone"
          aria-label="Phone number (required)"
          autoComplete="tel"
          placeholder="Phone Number *"
          className={inputClass}
          suppressHydrationWarning
        />
      </div>
      <input
        type="email"
        name="email"
        aria-label="Email address"
        autoComplete="email"
        placeholder="Email Address"
        className={inputClass}
        suppressHydrationWarning
      />
      <input
        type="text"
        name="subject"
        aria-label="Subject"
        placeholder="Subject"
        className={inputClass}
        suppressHydrationWarning
      />
      <textarea
        required
        name="message"
        aria-label="Your message (required)"
        rows={5}
        placeholder="Your Message *"
        className={`${inputClass} resize-none`}
        suppressHydrationWarning
      />
      <button
        type="submit"
        disabled
        aria-label="Online message delivery unavailable"
        className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold py-3 rounded-full"
        suppressHydrationWarning
      >
        <Send size={18} /> Online messaging unavailable
      </button>
    </form>
  );
}
