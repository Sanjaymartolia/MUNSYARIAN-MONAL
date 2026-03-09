import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SearchBar from "@/components/SearchBar";
import DestinationCard from "@/components/DestinationCard";
import TrekCard from "@/components/TrekCard";
import TripPlanner from "@/components/TripPlanner";
import Footer from "@/components/Footer";
import { getDestinations, getTreks } from "@/lib/data";
import Link from "next/link";

export default function HomePage() {
  const destinations = getDestinations();
  const treks = getTreks();

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <HeroSection />

      {/* Search Section */}
      <section className="relative -mt-8 z-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SearchBar destinations={destinations} />
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-summit-500 text-sm font-medium tracking-[0.15em] uppercase">
                Where to go
              </span>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-peak-950 mt-2">
                Featured Destinations
              </h2>
            </div>
            <Link
              href="/destinations"
              className="text-sm font-medium text-peak-600 hover:text-peak-800 flex items-center gap-1.5 transition-colors"
            >
              View all
              <svg
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M3 7h8M8 3l4 4-4 4" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.slice(0, 4).map((dest, i) => (
              <DestinationCard key={dest.id} destination={dest} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Treks */}
      <section className="py-24 px-6 lg:px-8 bg-peak-950 noise-bg">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-summit-400 text-sm font-medium tracking-[0.15em] uppercase">
                Hit the trails
              </span>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mt-2">
                Popular Treks
              </h2>
            </div>
            <Link
              href="/treks"
              className="text-sm font-medium text-peak-300 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              Explore all treks
              <svg
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M3 7h8M8 3l4 4-4 4" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {treks.slice(0, 3).map((trek, i) => (
              <TrekCard key={trek.id} trek={trek} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* AI Trip Planner Preview */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-summit-500 text-sm font-medium tracking-[0.15em] uppercase">
              Plan Your Journey
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-peak-950 mt-2 mb-4">
              Trip Planner
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              Tell us where you want to go and for how long. We&apos;ll craft
              a day-by-day itinerary for your Himalayan adventure.
            </p>
          </div>

          <TripPlanner />

          <div className="text-center mt-8">
            <Link
              href="/planner"
              className="text-sm font-medium text-peak-600 hover:text-peak-800 transition-colors"
            >
              Go to full planner →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-28 px-6 lg:px-8 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-peak-950/80" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready for the{" "}
            <span className="italic font-medium text-summit-300">
              mountains?
            </span>
          </h2>
          <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto">
            Start planning your Himalayan adventure today. Choose your
            destination, pick a trek, and let the mountains call.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/destinations"
              className="px-8 py-3.5 bg-summit-500 hover:bg-summit-600 text-white font-medium rounded-full transition-all hover:shadow-lg"
            >
              Explore Now
            </Link>
            <Link
              href="/planner"
              className="px-8 py-3.5 glass text-white font-medium rounded-full transition-all hover:bg-white/15"
            >
              Plan a Trip
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
