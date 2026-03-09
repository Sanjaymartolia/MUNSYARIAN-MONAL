"use client";

import { useState } from "react";
import Link from "next/link";
import { Destination } from "@/lib/types";

interface Props {
  destinations: Destination[];
}

export default function SearchBar({ destinations }: Props) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const filtered = query.trim()
    ? destinations.filter(
        (d) =>
          d.name.toLowerCase().includes(query.toLowerCase()) ||
          d.state.toLowerCase().includes(query.toLowerCase()) ||
          d.tagline.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="relative w-full max-w-xl mx-auto">
      <div
        className={`relative flex items-center bg-white rounded-2xl border-2 transition-all duration-300 ${
          focused
            ? "border-peak-400 shadow-lg shadow-peak-100/50"
            : "border-stone-200 shadow-sm"
        }`}
      >
        <svg
          className="absolute left-4 text-gray-400"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 200)}
          placeholder="Search destinations..."
          className="w-full pl-12 pr-4 py-4 bg-transparent text-peak-900 placeholder:text-gray-400 focus:outline-none font-body text-sm"
        />
      </div>

      {/* Results dropdown */}
      {focused && filtered.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-white rounded-xl shadow-xl border border-stone-100 overflow-hidden z-50 animate-fade-in">
          {filtered.map((dest) => (
            <Link
              key={dest.id}
              href={`/destinations/${dest.id}`}
              className="flex items-center gap-4 px-5 py-3.5 hover:bg-peak-50 transition-colors"
            >
              <div
                className="w-10 h-10 rounded-lg bg-cover bg-center flex-shrink-0"
                style={{ backgroundImage: `url('${dest.image}')` }}
              />
              <div>
                <div className="text-sm font-medium text-peak-900">
                  {dest.name}
                </div>
                <div className="text-xs text-gray-400">{dest.state}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
