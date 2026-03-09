"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TrekCard from "@/components/TrekCard";
import treksData from "@/data/treks.json";
import { Trek } from "@/lib/types";

const treks = treksData as Trek[];

const difficulties = ["All", "Easy", "Moderate", "Difficult"];
const durations = ["All", "1-3 days", "4-5 days", "6+ days"];

function filterByDuration(trek: Trek, duration: string): boolean {
  if (duration === "All") return true;
  if (duration === "1-3 days") return trek.durationDays <= 3;
  if (duration === "4-5 days")
    return trek.durationDays >= 4 && trek.durationDays <= 5;
  if (duration === "6+ days") return trek.durationDays >= 6;
  return true;
}

export default function TreksPage() {
  const [difficulty, setDifficulty] = useState("All");
  const [duration, setDuration] = useState("All");

  const filtered = treks.filter((trek) => {
    const matchDifficulty =
      difficulty === "All" || trek.difficulty === difficulty;
    const matchDuration = filterByDuration(trek, duration);
    return matchDifficulty && matchDuration;
  });

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 lg:px-8 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <span className="text-summit-300 text-sm font-medium tracking-[0.15em] uppercase">
            Hit the trails
          </span>
          <h1 className="font-display text-5xl lg:text-7xl font-bold text-white mt-3 mb-4">
            Trek Explorer
          </h1>
          <p className="text-white/60 text-lg max-w-xl">
            From gentle alpine meadows to challenging glacier crossings — find
            the trek that matches your spirit.
          </p>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-6 mb-12 pb-8 border-b border-stone-200">
            {/* Difficulty filter */}
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wider font-medium mb-2 block">
                Difficulty
              </label>
              <div className="flex flex-wrap gap-2">
                {difficulties.map((d) => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`px-4 py-2 text-sm rounded-full font-medium transition-all duration-300 ${
                      difficulty === d
                        ? "bg-peak-700 text-white shadow-md"
                        : "bg-stone-100 text-gray-600 hover:bg-stone-200"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Duration filter */}
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wider font-medium mb-2 block">
                Duration
              </label>
              <div className="flex flex-wrap gap-2">
                {durations.map((d) => (
                  <button
                    key={d}
                    onClick={() => setDuration(d)}
                    className={`px-4 py-2 text-sm rounded-full font-medium transition-all duration-300 ${
                      duration === d
                        ? "bg-peak-700 text-white shadow-md"
                        : "bg-stone-100 text-gray-600 hover:bg-stone-200"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Count */}
            <div className="sm:ml-auto self-end">
              <span className="text-sm text-gray-400">
                {filtered.length} trek{filtered.length !== 1 ? "s" : ""} found
              </span>
            </div>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((trek, i) => (
                <TrekCard key={trek.id} trek={trek} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  width="24"
                  height="24"
                  fill="none"
                  stroke="#9ca3af"
                  strokeWidth="2"
                  strokeLinecap="round"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2L2 22h20L12 2z" />
                </svg>
              </div>
              <h3 className="font-display text-xl text-gray-700 mb-2">
                No treks match your filters
              </h3>
              <p className="text-sm text-gray-400">
                Try adjusting your difficulty or duration filters.
              </p>
              <button
                onClick={() => {
                  setDifficulty("All");
                  setDuration("All");
                }}
                className="mt-4 text-sm font-medium text-peak-600 hover:text-peak-800 transition-colors"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
