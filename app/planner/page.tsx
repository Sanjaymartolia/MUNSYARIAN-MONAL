import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TripPlanner from "@/components/TripPlanner";

export const metadata = {
  title: "Trip Planner — Himalayan Trails",
  description:
    "Plan your Himalayan trip with our intelligent itinerary generator.",
};

export default function PlannerPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 lg:px-8 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 hero-gradient" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <span className="text-summit-300 text-sm font-medium tracking-[0.15em] uppercase">
            Plan your journey
          </span>
          <h1 className="font-display text-5xl lg:text-7xl font-bold text-white mt-3 mb-4">
            Trip Planner
          </h1>
          <p className="text-white/60 text-lg max-w-xl">
            Tell us where you want to go and for how long. We&apos;ll generate
            a curated day-by-day itinerary for your Himalayan adventure.
          </p>
        </div>
      </section>

      {/* Planner */}
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* How it works */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
            {[
              {
                step: "01",
                title: "Choose destination",
                desc: 'Name any Himalayan destination — "Munsyari", "Spiti", "Kedarnath" and more.',
              },
              {
                step: "02",
                title: "Set duration",
                desc: "Specify how many days you have — we have itineraries for 3 and 5 day trips.",
              },
              {
                step: "03",
                title: "Get your plan",
                desc: "Receive a day-by-day itinerary with activities, highlights, and local experiences.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 bg-white rounded-2xl border border-stone-100 shadow-sm"
              >
                <div className="font-display text-3xl font-bold text-peak-200 mb-3">
                  {item.step}
                </div>
                <h3 className="font-display text-lg font-semibold text-peak-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Planner component */}
          <div className="bg-stone-50 rounded-3xl p-8 sm:p-12 border border-stone-200">
            <TripPlanner />
          </div>

          {/* Available destinations */}
          <div className="mt-16 text-center">
            <h3 className="font-display text-2xl font-semibold text-peak-900 mb-6">
              Available Destinations
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Munsyari",
                "Kedarnath",
                "Spiti Valley",
                "Leh Ladakh",
                "Kasol",
                "Valley of Flowers",
                "Tawang",
                "Auli",
              ].map((name) => (
                <span
                  key={name}
                  className="px-4 py-2 bg-white rounded-full border border-stone-200 text-sm text-peak-700 font-medium shadow-sm"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
