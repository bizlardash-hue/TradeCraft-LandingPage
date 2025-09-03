import React from "react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-neutral-200 dark:bg-neutral-950/70 dark:border-neutral-800 shadow-sm">
      <div className="container mx-auto max-w-screen-xl flex items-center justify-between py-4 px-6">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <span className="text-blue-600">Trade</span>
          <span className="text-neutral-900 dark:text-white">Craft</span>
        </a>
        {/* Navigation */}
        <nav className="hidden md:flex flex-1 justify-center items-center gap-8 text-base font-medium" aria-label="Main navigation">
          <a href="#features" className="hover:text-blue-600 transition">Features</a>
          <a href="#proof" className="hover:text-blue-600 transition">Performance</a>
          <a href="#get-started" className="hover:text-blue-600 transition">Get Started</a>
        </nav>
        {/* CTA Button */}
        <a
          href="#get-started"
          className="inline-flex items-center rounded-lg bg-blue-600 px-5 py-2 text-white text-base font-semibold shadow hover:bg-blue-700 transition"
        >
          Try Now
        </a>
      </div>
    </header>
  );
}