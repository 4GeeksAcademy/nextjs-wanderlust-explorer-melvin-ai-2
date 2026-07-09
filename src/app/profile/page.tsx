"use client";

import Image from "next/image";
import Link from "next/link";
import { useFavorites } from "@/components/FavoritesProvider";
import { mockUser } from "@/data/user";

export default function ProfilePage() {
  const { favoriteIds } = useFavorites();

  return (
    <>
      <section className="bg-navy px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl">
            Your Profile
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-md">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
            <Image
              src={mockUser.avatar}
              alt={mockUser.name}
              width={120}
              height={120}
              className="rounded-full"
            />
            <div className="text-center sm:text-left">
              <h2 className="font-serif text-2xl font-bold text-navy">
                {mockUser.name}
              </h2>
              <p className="mt-1 text-gray-500">{mockUser.email}</p>
              <p className="mt-3 text-sm text-gray-600">{mockUser.bio}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm text-gray-500 sm:justify-start">
                <span>Member since {mockUser.memberSince}</span>
                <span>·</span>
                <span>{mockUser.location}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-gray-100 pt-8">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-lg font-semibold text-navy">
                  Saved Experiences
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Experiences you&apos;ve added to your favorites
                </p>
              </div>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 font-serif text-xl font-bold text-gold">
                {favoriteIds.length}
              </span>
            </div>
            <Link
              href="/favorites"
              className="mt-6 inline-block rounded-lg border border-navy px-6 py-2.5 text-sm font-medium text-navy transition-colors hover:bg-navy hover:text-white"
            >
              View Favorites →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
