"use client";

import { CATEGORIES, DESTINATIONS_LIST } from "@/data/experiences";

interface FilterBarProps {
  category: string;
  destination: string;
  onCategoryChange: (value: string) => void;
  onDestinationChange: (value: string) => void;
}

export default function FilterBar({
  category,
  destination,
  onCategoryChange,
  onDestinationChange,
}: FilterBarProps) {
  return (
    <div className="flex w-full flex-col gap-3 sm:flex-row sm:gap-4">
      <div className="w-full sm:flex-1">
        <label htmlFor="category" className="sr-only">
          Filter by category
        </label>
        <select
          id="category"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-navy focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="w-full sm:flex-1">
        <label htmlFor="destination" className="sr-only">
          Filter by destination
        </label>
        <select
          id="destination"
          value={destination}
          onChange={(e) => onDestinationChange(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-navy focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
        >
          <option value="">All Destinations</option>
          {DESTINATIONS_LIST.map((dest) => (
            <option key={dest} value={dest}>
              {dest}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
