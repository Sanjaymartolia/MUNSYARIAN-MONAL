import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-peak-950 text-white/70 noise-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
                <path d="M20 4L6 32H34L20 4Z" className="fill-peak-400" />
                <path
                  d="M20 12L12 28H28L20 12Z"
                  className="fill-summit-400"
                  opacity="0.7"
                />
              </svg>
              <span className="font-display text-xl font-semibold text-white tracking-wide">
                Himalayan Trails
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm text-white/50">
              Discover the magic of the Himalayas — from sacred temples to
              alpine meadows, from frozen glaciers to hidden villages. Your
              mountain journey starts here.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-display text-lg text-white mb-4">Explore</h4>
            <ul className="space-y-2.5">
              {[
                { href: "/destinations", label: "Destinations" },
                { href: "/treks", label: "Trek Explorer" },
                { href: "/planner", label: "Trip Planner" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-summit-400 transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-display text-lg text-white mb-4">
              Top Destinations
            </h4>
            <ul className="space-y-2.5">
              {["Munsyari", "Kedarnath", "Spiti Valley", "Leh Ladakh"].map(
                (name) => (
                  <li key={name}>
                    <Link
                      href={`/destinations/${name
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                      className="text-sm hover:text-summit-400 transition-colors duration-300"
                    >
                      {name}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Himalayan Trails. Crafted with
            love for the mountains.
          </p>
          <p className="text-xs text-white/40">
            Tread lightly. Leave only footprints.
          </p>
        </div>
      </div>
    </footer>
  );
}
