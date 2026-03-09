import { Trek } from "@/lib/types";

interface Props {
  trek: Trek;
  index?: number;
}

const difficultyColors: Record<string, string> = {
  Easy: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Moderate: "bg-amber-50 text-amber-700 border-amber-200",
  Difficult: "bg-rose-50 text-rose-700 border-rose-200",
};

export default function TrekCard({ trek, index = 0 }: Props) {
  return (
    <div
      className="group card-hover rounded-2xl overflow-hidden bg-white shadow-sm border border-stone-100"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url('${trek.image}')` }}
        />
        <div className="absolute inset-0 destination-overlay opacity-50" />

        {/* Difficulty badge */}
        <div className="absolute top-4 left-4">
          <span
            className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${
              difficultyColors[trek.difficulty]
            }`}
          >
            {trek.difficulty}
          </span>
        </div>

        {/* Altitude */}
        <div className="absolute bottom-4 right-4 glass px-3 py-1.5 rounded-full">
          <span className="text-white text-xs font-semibold">
            {trek.altitude}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display text-xl font-semibold text-peak-900 mb-2 group-hover:text-peak-700 transition-colors">
          {trek.name}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">
          {trek.description}
        </p>

        {/* Meta */}
        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-stone-100">
          <div>
            <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">
              Duration
            </div>
            <div className="text-sm font-medium text-peak-800">
              {trek.duration}
            </div>
          </div>
          <div>
            <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">
              Distance
            </div>
            <div className="text-sm font-medium text-peak-800">
              {trek.distance}
            </div>
          </div>
          <div>
            <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">
              Location
            </div>
            <div className="text-sm font-medium text-peak-800 truncate">
              {trek.location.split(",")[0]}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
