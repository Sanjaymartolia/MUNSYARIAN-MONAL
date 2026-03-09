export interface Destination {
  id: string;
  name: string;
  state: string;
  tagline: string;
  shortDescription: string;
  overview: string;
  image: string;
  heroImage: string;
  bestTimeToVisit: string;
  altitude: string;
  highlights: string[];
  travelTips: string[];
  rating: number;
}

export interface Trek {
  id: string;
  name: string;
  location: string;
  difficulty: "Easy" | "Moderate" | "Difficult";
  altitude: string;
  duration: string;
  durationDays: number;
  distance: string;
  bestSeason: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
}

export interface Itineraries {
  [destination: string]: {
    [days: string]: ItineraryDay[];
  };
}
