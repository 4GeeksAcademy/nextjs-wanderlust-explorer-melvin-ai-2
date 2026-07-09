"use client";

import Link from "next/link";
import ExperienceCard from "@/components/ExperienceCard";
import { useFavorites } from "@/components/FavoritesProvider";
import { experiences } from "@/data/experiences";

export default function FavoritesPage() {
  const { favoriteIds, isFavorite, toggleFavorite } = useFavorites();
  const favoriteExperiences = experiences.filter((exp) =>
    favoriteIds.includes(exp.id)
  );

  return (
    <>
      <section className="bg-navy px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl">
            Your Favorites
          </h1>
          <p className="mt-3 text-white/70">
            {favoriteIds.length === 0
              ? "You haven't saved any experiences yet."
              : `${favoriteIds.length} saved experience${favoriteIds.length === 1 ? "" : "s"}`}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {favoriteExperiences.length === 0 ? (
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
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
            <h3 className="font-serif text-xl font-semibold text-navy">
              No saved experiences yet
            </h3>
            <p className="mt-2 text-gray-500">
              Tap the heart icon on any experience to save it here.
            </p>
            <Link
              href="/experiences"
              className="mt-6 inline-block rounded-lg bg-coral px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-coral/90"
            >
              Browse Experiences
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {favoriteExperiences.map((experience) => (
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
