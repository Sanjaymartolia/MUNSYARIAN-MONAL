"use client";

import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-[100vh] flex items-end overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1800&q=80')",
        }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 hero-gradient" />

      {/* Atmospheric grain */}
      <div className="absolute inset-0 noise-bg opacity-40" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-20 lg:pb-28 w-full">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6 opacity-0 animate-fade-up">
            <div className="w-8 h-px bg-summit-400" />
            <span className="text-summit-300 text-sm font-medium tracking-[0.2em] uppercase">
              Discover the Peaks
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-8xl font-bold text-white leading-[0.95] mb-6 opacity-0 animate-fade-up animation-delay-200">
            Explore the
            <br />
            <span className="italic font-medium text-summit-300">
              Himalayas
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-white/60 font-light leading-relaxed max-w-xl mb-10 opacity-0 animate-fade-up animation-delay-400">
            Discover treks, hidden villages, and unforgettable journeys across
            the world&apos;s greatest mountain range.
          </p>

          {/* CTA */}
          <div className="flex flex-wrap gap-4 opacity-0 animate-fade-up animation-delay-600">
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-summit-500 hover:bg-summit-600 text-white font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-summit-500/25"
            >
              Explore Destinations
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 8h8M9 4l4 4-4 4" />
              </svg>
            </Link>
            <Link
              href="/treks"
              className="inline-flex items-center gap-2 px-7 py-3.5 glass text-white font-medium rounded-full transition-all duration-300 hover:bg-white/15"
            >
              Browse Treks
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 max-w-lg gap-8 opacity-0 animate-fade-up animation-delay-800">
          {[
            { value: "8+", label: "Destinations" },
            { value: "5+", label: "Curated Treks" },
            { value: "5,500m", label: "Max Altitude" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-2xl lg:text-3xl font-bold text-white">
                {stat.value}
              </div>
              <div className="text-xs text-white/40 mt-1 tracking-wide uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-in animation-delay-800">
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-white/30" />
        <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-float" />
      </div>
    </section>
  );
}
