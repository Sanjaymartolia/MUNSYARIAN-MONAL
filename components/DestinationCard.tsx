import Link from "next/link";
import { Destination } from "@/lib/types";

interface Props {
  destination: Destination;
  index?: number;
}

export default function DestinationCard({ destination, index = 0 }: Props) {
  return (
    <Link
      href={`/destinations/${destination.id}`}
      className="group block card-hover rounded-2xl overflow-hidden bg-white shadow-sm border border-stone-100"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image */}
      <div className="relative h-56 sm:h-64 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url('${destination.image}')` }}
        />
        <div className="absolute inset-0 destination-overlay opacity-60 group-hover:opacity-70 transition-opacity duration-500" />

        {/* Rating badge */}
        <div className="absolute top-4 right-4 glass px-3 py-1.5 rounded-full flex items-center gap-1.5">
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

        {/* State tag */}
        <div className="absolute bottom-4 left-4">
          <span className="text-xs text-white/70 font-medium tracking-wide uppercase">
            {destination.state}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display text-xl font-semibold text-peak-900 mb-1.5 group-hover:text-peak-700 transition-colors">
          {destination.name}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">
          {destination.shortDescription}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-peak-600">
            <svg
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              viewBox="0 0 24 24"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>{destination.bestTimeToVisit}</span>
          </div>
          <span className="text-xs text-summit-600 font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
            Explore
            <svg
              width="12"
              height="12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M2 6h8M7 3l3 3-3 3" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
