import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getDestinationBySlug, getDestinations } from "@/lib/data";
import Link from "next/link";

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const destinations = getDestinations();
  return destinations.map((d) => ({ slug: d.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const destination = getDestinationBySlug(params.slug);
  if (!destination) return { title: "Not Found" };
  return {
    title: `${destination.name} — Himalayan Trails`,
    description: destination.shortDescription,
  };
}

export default function DestinationDetailPage({ params }: PageProps) {
  const destination = getDestinationBySlug(params.slug);

  if (!destination) {
    notFound();
  }

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[65vh] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${destination.heroImage}')` }}
        />
        <div className="absolute inset-0 hero-gradient" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16 w-full">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-white/50 mb-6">
            <Link href="/" className="hover:text-white/80 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/destinations"
              className="hover:text-white/80 transition-colors"
            >
              Destinations
            </Link>
            <span>/</span>
            <span className="text-white/80">{destination.name}</span>
          </div>

          <div className="flex items-start gap-3 mb-3">
            <div className="glass px-3 py-1 rounded-full flex items-center gap-1.5">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="#e09a53"
                stroke="none"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <span className="text-white text-xs font-semibold">
                {destination.rating}
              </span>
            </div>
            <span className="text-xs text-white/60 font-medium tracking-wide uppercase mt-1">
              {destination.state}
            </span>
          </div>

          <h1 className="font-display text-5xl lg:text-7xl font-bold text-white mb-3">
            {destination.name}
          </h1>
          <p className="font-display text-xl text-summit-300 italic">
            {destination.tagline}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-16">
              {/* Overview */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-px bg-summit-400" />
                  <span className="text-summit-500 text-sm font-medium tracking-[0.15em] uppercase">
                    Overview
                  </span>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {destination.overview}
                </p>
              </div>

              {/* Highlights */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-px bg-summit-400" />
                  <span className="text-summit-500 text-sm font-medium tracking-[0.15em] uppercase">
                    Highlights
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {destination.highlights.map((highlight, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-4 bg-white rounded-xl border border-stone-100 shadow-sm"
                    >
                      <div className="w-8 h-8 rounded-lg bg-peak-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg
                          width="16"
                          height="16"
                          fill="none"
                          stroke="#3d7a6b"
                          strokeWidth="2"
                          strokeLinecap="round"
                          viewBox="0 0 24 24"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-700 leading-relaxed">
                        {highlight}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Travel Tips */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-px bg-summit-400" />
                  <span className="text-summit-500 text-sm font-medium tracking-[0.15em] uppercase">
                    Travel Tips
                  </span>
                </div>
                <div className="space-y-3">
                  {destination.travelTips.map((tip, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-4 bg-summit-50/50 rounded-xl border border-summit-100/50"
                    >
                      <div className="w-6 h-6 rounded-full bg-summit-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-summit-600">
                          {i + 1}
                        </span>
                      </div>
                      <span className="text-sm text-gray-700 leading-relaxed">
                        {tip}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Quick info card */}
                <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
                  <div className="bg-peak-700 px-6 py-4">
                    <h3 className="font-display text-lg font-semibold text-white">
                      Quick Info
                    </h3>
                  </div>
                  <div className="p-6 space-y-5">
                    <div className="flex items-start gap-3">
                      <svg
                        className="text-peak-500 mt-0.5 flex-shrink-0"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <rect
                          x="3"
                          y="4"
                          width="18"
                          height="18"
                          rx="2"
                          ry="2"
                        />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider">
                          Best Time to Visit
                        </div>
                        <div className="text-sm font-medium text-peak-800 mt-0.5">
                          {destination.bestTimeToVisit}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <svg
                        className="text-peak-500 mt-0.5 flex-shrink-0"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2L2 22h20L12 2z" />
                      </svg>
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider">
                          Altitude
                        </div>
                        <div className="text-sm font-medium text-peak-800 mt-0.5">
                          {destination.altitude}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <svg
                        className="text-peak-500 mt-0.5 flex-shrink-0"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider">
                          State
                        </div>
                        <div className="text-sm font-medium text-peak-800 mt-0.5">
                          {destination.state}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Plan a trip CTA */}
                <div className="bg-peak-950 rounded-2xl p-6 noise-bg">
                  <div className="relative z-10">
                    <h3 className="font-display text-xl font-semibold text-white mb-2">
                      Plan your trip to {destination.name}
                    </h3>
                    <p className="text-sm text-white/50 mb-5">
                      Get a custom day-by-day itinerary with our trip planner.
                    </p>
                    <Link
                      href="/planner"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-summit-500 hover:bg-summit-600 text-white text-sm font-medium rounded-full transition-all"
                    >
                      Plan Now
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
