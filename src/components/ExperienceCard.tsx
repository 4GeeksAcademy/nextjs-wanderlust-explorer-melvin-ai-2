"use client";

import Image from "next/image";
import Link from "next/link";
import { Experience } from "@/types/experience";

interface ExperienceCardProps {
  experience: Experience;
  isFavorited: boolean;
  onToggleFavorite: (id: string) => void;
}

export default function ExperienceCard({
  experience,
  isFavorited,
  onToggleFavorite,
}: ExperienceCardProps) {
  return (
    <article className="group overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link href={`/experiences/${experience.id}`}>
          <Image
            src={experience.image}
            alt={experience.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </Link>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite(experience.id);
          }}
          aria-label={isFavorited ? "Remove from favorites" : "Add to favorites"}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow transition-colors hover:bg-white"
        >
          <svg
            className={`h-5 w-5 ${isFavorited ? "fill-coral text-coral" : "fill-none text-gray-600"}`}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>

      <div className="p-5">
        <span className="inline-block rounded-full bg-navy/5 px-3 py-1 text-xs font-medium text-navy">
          {experience.category}
        </span>
        <Link href={`/experiences/${experience.id}`}>
          <h3 className="mt-3 font-serif text-lg font-semibold text-navy transition-colors group-hover:text-gold">
            {experience.title}
          </h3>
        </Link>
        <p className="mt-1 text-sm text-gray-500">
          {experience.city}, {experience.country}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-semibold text-navy">
            ${experience.price}
          </span>
          <span className="flex items-center gap-1 text-sm text-gray-600">
            <svg className="h-4 w-4 fill-gold text-gold" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            {experience.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </article>
  );
}
