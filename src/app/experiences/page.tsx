import { Suspense } from "react";
import ExplorerContent from "./ExplorerContent";

export default function ExperiencesPage() {
  return (
    <>
      <section className="bg-navy px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl">
            Explore Experiences
          </h1>
          <p className="mt-3 max-w-2xl text-white/70">
            Search and filter through 100 premium travel experiences across
            the globe.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="flex items-center justify-center py-24 text-gray-500">
            Loading experiences...
          </div>
        }
      >
        <ExplorerContent />
      </Suspense>
    </>
  );
}
