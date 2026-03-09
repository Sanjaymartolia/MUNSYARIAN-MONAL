import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import DestinationCard from "@/components/DestinationCard";
import { getDestinations } from "@/lib/data";

export const metadata = {
  title: "Destinations — Himalayan Trails",
  description: "Explore breathtaking Himalayan destinations from Munsyari to Leh Ladakh.",
};

export default function DestinationsPage() {
  const destinations = getDestinations();

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 lg:px-8 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <span className="text-summit-300 text-sm font-medium tracking-[0.15em] uppercase">
            Where to go
          </span>
          <h1 className="font-display text-5xl lg:text-7xl font-bold text-white mt-3 mb-4">
            Destinations
          </h1>
          <p className="text-white/60 text-lg max-w-xl mb-10">
            From sacred temples to cold deserts, from alpine meadows to ancient
            monasteries — find your Himalayan calling.
          </p>
          <SearchBar destinations={destinations} />
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {destinations.map((dest, i) => (
              <DestinationCard key={dest.id} destination={dest} index={i} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
