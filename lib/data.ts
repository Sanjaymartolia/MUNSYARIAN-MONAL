import destinationsData from "@/data/destinations.json";
import treksData from "@/data/treks.json";
import itinerariesData from "@/data/itineraries.json";
import { Destination, Trek, Itineraries, ItineraryDay } from "./types";

export function getDestinations(): Destination[] {
  return destinationsData as Destination[];
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return (destinationsData as Destination[]).find((d) => d.id === slug);
}

export function getTreks(): Trek[] {
  return treksData as Trek[];
}

export function getTrekById(id: string): Trek | undefined {
  return (treksData as Trek[]).find((t) => t.id === id);
}

export function getItinerary(
  destination: string,
  days: number
): ItineraryDay[] | null {
  const data = itinerariesData as unknown as Itineraries;
  const destKey = destination.toLowerCase().replace(/\s+/g, "-");

  if (data[destKey] && data[destKey][String(days)]) {
    return data[destKey][String(days)];
  }

  // Try partial match
  const matchedKey = Object.keys(data).find(
    (key) =>
      key.includes(destKey) ||
      destKey.includes(key) ||
      key.replace(/-/g, " ").includes(destination.toLowerCase()) ||
      destination.toLowerCase().includes(key.replace(/-/g, " "))
  );

  if (matchedKey && data[matchedKey]) {
    // Find closest available duration
    const available = Object.keys(data[matchedKey]).map(Number);
    const closest = available.reduce((prev, curr) =>
      Math.abs(curr - days) < Math.abs(prev - days) ? curr : prev
    );
    return data[matchedKey][String(closest)];
  }

  return null;
}

export function parseQuery(query: string): {
  destination: string;
  days: number;
} {
  // Extract days
  const daysMatch = query.match(/(\d+)\s*(?:day|days|night|nights)/i);
  const days = daysMatch ? parseInt(daysMatch[1]) : 3;

  // Extract destination
  const destinations = getDestinations();
  let destination = "";

  for (const dest of destinations) {
    if (query.toLowerCase().includes(dest.name.toLowerCase())) {
      destination = dest.id;
      break;
    }
    if (query.toLowerCase().includes(dest.id.replace(/-/g, " "))) {
      destination = dest.id;
      break;
    }
  }

  if (!destination) {
    // Default to first word-like pattern after "in" or "to"
    const locMatch = query.match(/(?:in|to|at|for)\s+(\w[\w\s]*)/i);
    if (locMatch) {
      destination = locMatch[1].trim().toLowerCase().replace(/\s+/g, "-");
    }
  }

  return { destination, days };
}
