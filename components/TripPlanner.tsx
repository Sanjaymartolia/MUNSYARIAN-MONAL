"use client";

import { useState } from "react";
import { parseQuery, getItinerary } from "@/lib/data";
import { ItineraryDay } from "@/lib/types";

interface Props {
  compact?: boolean;
}

export default function TripPlanner({ compact = false }: Props) {
  const [query, setQuery] = useState("");
  const [itinerary, setItinerary] = useState<ItineraryDay[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [parsedInfo, setParsedInfo] = useState<{
    destination: string;
    days: number;
  } | null>(null);

  const handlePlan = () => {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    setItinerary(null);

    // Simulate AI thinking delay
    setTimeout(() => {
      const parsed = parseQuery(query);
      setParsedInfo(parsed);

      if (!parsed.destination) {
        setError(
          "Could not identify a destination. Try something like \"Plan 3 days in Munsyari\" or \"5 days in Spiti Valley\"."
        );
        setLoading(false);
        return;
      }

      const result = getItinerary(parsed.destination, parsed.days);

      if (result) {
        setItinerary(result);
      } else {
        setError(
          `No itinerary available for "${parsed.destination}" yet. Try Munsyari, Kedarnath, Spiti Valley, Leh Ladakh, Kasol, Tawang, Auli, or Valley of Flowers.`
        );
      }
      setLoading(false);
    }, 800);
  };

  const suggestions = [
    "Plan 3 days in Munsyari",
    "5 days in Spiti Valley",
    "3 days in Kedarnath",
    "3 days in Leh Ladakh",
  ];

  return (
    <div className={compact ? "" : "max-w-3xl mx-auto"}>
      {/* Input */}
      <div className="relative">
        <div className="flex items-stretch gap-3">
          <div className="flex-1 relative">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 text-peak-400"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              viewBox="0 0 24 24"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handlePlan()}
              placeholder='Try "Plan 3 days in Munsyari"'
              className="w-full pl-12 pr-4 py-4 bg-white border-2 border-stone-200 rounded-xl text-peak-900 placeholder:text-gray-400 focus:outline-none focus:border-peak-400 focus:shadow-lg focus:shadow-peak-100/50 transition-all font-body text-sm"
            />
          </div>
          <button
            onClick={handlePlan}
            disabled={loading || !query.trim()}
            className="px-6 bg-peak-700 hover:bg-peak-800 disabled:bg-peak-300 text-white font-medium rounded-xl transition-all duration-300 flex items-center gap-2 text-sm"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Plan
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M4 8h8M9 4l4 4-4 4" />
                </svg>
              </>
            )}
          </button>
        </div>

        {/* Suggestions */}
        {!itinerary && !error && (
          <div className="flex flex-wrap gap-2 mt-3">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => {
                  setQuery(s);
                }}
                className="text-xs px-3 py-1.5 bg-peak-50 text-peak-600 rounded-full hover:bg-peak-100 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="mt-6 p-4 bg-rose-50 border border-rose-200 rounded-xl animate-fade-in">
          <p className="text-sm text-rose-700">{error}</p>
        </div>
      )}

      {/* Itinerary result */}
      {itinerary && (
        <div className="mt-8 animate-fade-up">
          {parsedInfo && (
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 bg-summit-400 rounded-full" />
              <span className="text-sm text-gray-500">
                {itinerary.length}-day itinerary for{" "}
                <span className="font-semibold text-peak-800 capitalize">
                  {parsedInfo.destination.replace(/-/g, " ")}
                </span>
              </span>
            </div>
          )}

          <div className="space-y-4">
            {itinerary.map((day, i) => (
              <div
                key={day.day}
                className="group bg-white rounded-xl border border-stone-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow animate-fade-up"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <div className="flex items-stretch">
                  {/* Day indicator */}
                  <div className="w-20 sm:w-24 flex-shrink-0 bg-peak-700 flex flex-col items-center justify-center text-white py-5">
                    <span className="text-[10px] uppercase tracking-wider text-peak-200">
                      Day
                    </span>
                    <span className="font-display text-3xl font-bold">
                      {day.day}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-5">
                    <h4 className="font-display text-lg font-semibold text-peak-900 mb-3">
                      {day.title}
                    </h4>
                    <ul className="space-y-2">
                      {day.activities.map((activity, j) => (
                        <li key={j} className="flex items-start gap-2.5">
                          <div className="w-1.5 h-1.5 bg-summit-400 rounded-full mt-1.5 flex-shrink-0" />
                          <span className="text-sm text-gray-600 leading-relaxed">
                            {activity}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
