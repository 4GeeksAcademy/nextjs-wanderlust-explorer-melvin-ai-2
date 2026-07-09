import Image from "next/image";
import Link from "next/link";
import FeatureRow from "@/components/FeatureRow";
import FeaturedGallery from "@/components/FeaturedGallery";

const FEATURES = [
  {
    title: "Adventure at every scale",
    description:
      "From summit treks to canyon expeditions, discover adrenaline-filled journeys guided by local experts across the world's most breathtaking landscapes.",
    image: "https://picsum.photos/seed/feature-adventure/800/500",
  },
  {
    title: "Culture & heritage experiences",
    description:
      "Immerse yourself in centuries of tradition with curated walking tours, artisan workshops, and performances that reveal the soul of each destination.",
    image: "https://picsum.photos/seed/feature-culture/800/500",
    reverse: true,
  },
  {
    title: "Culinary journeys worth savoring",
    description:
      "Taste your way through vibrant food scenes — from street market tastings to fine dining — crafted for travelers who explore with their palate.",
    image: "https://picsum.photos/seed/feature-food/800/500",
  },
  {
    title: "Wellness retreats & renewal",
    description:
      "Restore body and mind with luxury spa days, sunrise yoga, and holistic wellness experiences set in the world's most serene locations.",
    image: "https://picsum.photos/seed/feature-wellness/800/500",
    reverse: true,
  },
];

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-[70vh] items-end">
        <Image
          src="https://picsum.photos/seed/hero-wanderlust/1920/1080"
          alt="Scenic travel destination"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/40 to-navy/20" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-32 sm:px-6 lg:px-8">
          <p className="text-sm font-medium uppercase tracking-widest text-gold">
            Premium Travel Experiences
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Discover extraordinary journeys around the world
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            Browse 100 curated experiences — from adventure treks to wellness
            retreats — and find your next unforgettable destination.
          </p>
          <Link
            href="/experiences"
            className="mt-8 inline-block rounded-lg bg-coral px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-coral/90"
          >
            Explore Experiences
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-16 px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold text-navy sm:text-4xl">
            Award-winning experiences, curated for you
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Whether you seek adventure, culture, cuisine, or calm — every
            experience is hand-selected for quality and authenticity.
          </p>
        </div>

        {FEATURES.map((feature) => (
          <FeatureRow
            key={feature.title}
            title={feature.title}
            description={feature.description}
            image={feature.image}
            reverse={feature.reverse}
          />
        ))}
      </section>

      <FeaturedGallery />
    </>
  );
}
