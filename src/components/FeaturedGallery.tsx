import Image from "next/image";

const GALLERY_IMAGES = [
  {
    src: "https://picsum.photos/seed/gallery-1/600/800",
    alt: "Stunning coastal sunset",
  },
  {
    src: "https://picsum.photos/seed/gallery-2/600/800",
    alt: "Mountain adventure vista",
  },
  {
    src: "https://picsum.photos/seed/gallery-3/600/800",
    alt: "Cultural festival celebration",
  },
];

export default function FeaturedGallery() {
  return (
    <section className="bg-navy py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-bold text-white sm:text-4xl">
          Decades of wanderlust at your disposal
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-0 sm:grid-cols-3">
          {GALLERY_IMAGES.map((image) => (
            <div
              key={image.src}
              className="relative aspect-[3/4] overflow-hidden"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
