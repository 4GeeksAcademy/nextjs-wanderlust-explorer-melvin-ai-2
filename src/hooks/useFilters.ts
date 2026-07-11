"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { experiences } from "@/data/experiences";
import { Experience, ExperienceCategory } from "@/types/experience";

export interface FilterState {
  search: string;
  category: string;
  destination: string;
}

function matchesTitleSearch(title: string, search: string): boolean {
  try {
    return new RegExp(search, "i").test(title);
  } catch {
    return false;
  }
}

function filterExperiences(
  items: Experience[],
  { search, category, destination }: FilterState
): Experience[] {
  return items.filter((experience) => {
    if (search && !matchesTitleSearch(experience.title, search)) {
      return false;
    }

    if (category && experience.category !== category) {
      return false;
    }

    if (destination) {
      const dest = destination.toLowerCase();
      const matchesCity = experience.city.toLowerCase().includes(dest);
      const matchesCountry = experience.country.toLowerCase().includes(dest);
      const matchesCombined = `${experience.city}, ${experience.country}`
        .toLowerCase()
        .includes(dest);

      if (!matchesCity && !matchesCountry && !matchesCombined) {
        return false;
      }
    }

    return true;
  });
}

export function useFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = useMemo<FilterState>(
    () => ({
      search: searchParams.get("q") ?? "",
      category: searchParams.get("category") ?? "",
      destination: searchParams.get("destination") ?? "",
    }),
    [searchParams]
  );

  const filteredExperiences = useMemo(
    () => filterExperiences(experiences, filters),
    [filters]
  );

  const updateFilters = useCallback(
    (updates: Partial<FilterState>) => {
      const next = { ...filters, ...updates };
      const params = new URLSearchParams();

      if (next.search) params.set("q", next.search);
      if (next.category) params.set("category", next.category);
      if (next.destination) params.set("destination", next.destination);

      const query = params.toString();
      router.push(query ? `${pathname}?${query}` : pathname);
    },
    [filters, pathname, router]
  );

  return {
    filters,
    filteredExperiences,
    updateFilters,
  };
}

export function isValidCategory(value: string): value is ExperienceCategory {
  return [
    "Adventure",
    "Culture",
    "Food & Drink",
    "Nature",
    "Wellness",
  ].includes(value);
}
