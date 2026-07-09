"use client";

import { useCallback, useEffect, useState } from "react";
import ExperienceCard from "@/components/ExperienceCard";
import { useFavorites } from "@/components/FavoritesProvider";
import FilterBar from "@/components/FilterBar";
import SearchBar from "@/components/SearchBar";
import { useFilters } from "@/hooks/useFilters";

export default function ExplorerContent() {
  const { filters, filteredExperiences, updateFilters } = useFilters();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [searchInput, setSearchInput] = useState(filters.search);

  useEffect(() => {
    setSearchInput(filters.search);
  }, [filters.search]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (searchInput !== filters.search) {
        updateFilters({ search: searchInput });
      }
    }, 300);

    return () => clearTimeout(timeout);
  }, [searchInput, filters.search, updateFilters]);

  const handleCategoryChange = useCallback(
    (category: string) => updateFilters({ category }),
    [updateFilters]
  );

  const handleDestinationChange = useCallback(
    (destination: string) => updateFilters({ destination }),
    [updateFilters]
  );

  return (
    <>
      <div
        className="sticky z-40 border-b border-gray-200 bg-white/95 backdrop-blur"
        style={{ top: "var(--navbar-height)" }}
      >
        <div className="mx-auto max-w-7xl space-y-4 px-4 py-5 sm:px-6 lg:px-8">
          <SearchBar value={searchInput} onChange={setSearchInput} />
          <FilterBar
            category={filters.category}
            destination={filters.destination}
            onCategoryChange={handleCategoryChange}
            onDestinationChange={handleDestinationChange}
          />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="mb-8 text-sm text-gray-500">
          Showing {filteredExperiences.length} of 100 experiences
        </p>

        {filteredExperiences.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <svg
              className="mb-4 h-16 w-16 text-gray-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <h3 className="font-serif text-xl font-semibold text-navy">
              No results found
            </h3>
            <p className="mt-2 text-gray-500">
              Try adjusting your search or filters to find more experiences.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredExperiences.map((experience) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                isFavorited={isFavorite(experience.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
