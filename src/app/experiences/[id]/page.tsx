import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import DetailFavoriteButton from "@/components/DetailFavoriteButton";
import { getExperienceById } from "@/data/experiences";

interface DetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ExperienceDetailPage({ params }: DetailPageProps) {
  const { id } = await params;
  const experience = getExperienceById(id);

  if (!experience) {
    notFound();
  }

  return (
    <>
      <div className="relative h-[40vh] min-h-[300px] w-full sm:h-[50vh]">
        <Image
          src={experience.image}
          alt={experience.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="mb-6 text-sm text-gray-500">
          <Link href="/experiences" className="hover:text-navy">
            Experiences
          </Link>
          <span className="mx-2">/</span>
          <span className="text-navy">{experience.title}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <span className="inline-block rounded-full bg-navy/5 px-3 py-1 text-xs font-medium text-navy">
              {experience.category}
            </span>
            <h1 className="mt-4 font-serif text-3xl font-bold text-navy sm:text-4xl">
              {experience.title}
            </h1>
            <p className="mt-2 text-lg text-gray-500">
              {experience.city}, {experience.country}
            </p>
            <p className="mt-8 text-base leading-relaxed text-gray-600 sm:text-lg">
              {experience.description}
            </p>
          </div>

          <aside
            className="h-fit rounded-xl border border-gray-200 bg-white p-6 shadow-lg lg:sticky"
            style={{ top: "calc(var(--navbar-height) + 1.5rem)" }}
          >
            <div className="flex items-baseline justify-between">
              <span className="font-serif text-3xl font-bold text-navy">
                ${experience.price}
              </span>
              <span className="text-sm text-gray-500">per person</span>
            </div>

            <dl className="mt-6 space-y-4 border-t border-gray-100 pt-6">
              <div className="flex justify-between text-sm">
                <dt className="text-gray-500">Duration</dt>
                <dd className="font-medium text-navy">{experience.duration}</dd>
              </div>
              <div className="flex justify-between text-sm">
                <dt className="text-gray-500">Rating</dt>
                <dd className="flex items-center gap-1 font-medium text-navy">
                  <svg
                    className="h-4 w-4 fill-gold text-gold"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  {experience.rating.toFixed(1)}
                </dd>
              </div>
              <div className="flex justify-between text-sm">
                <dt className="text-gray-500">Category</dt>
                <dd className="font-medium text-navy">{experience.category}</dd>
              </div>
              <div className="flex justify-between text-sm">
                <dt className="text-gray-500">Location</dt>
                <dd className="font-medium text-navy">
                  {experience.city}, {experience.country}
                </dd>
              </div>
            </dl>

            <DetailFavoriteButton experienceId={experience.id} />
          </aside>
        </div>
      </div>
    </>
  );
}
