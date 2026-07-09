import Image from "next/image";

interface FeatureRowProps {
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
}

export default function FeatureRow({
  title,
  description,
  image,
  reverse = false,
}: FeatureRowProps) {
  return (
    <div
      className={`flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12 ${
        reverse ? "lg:flex-row-reverse" : ""
      }`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg lg:w-1/2">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
      <div className="lg:w-1/2">
        <h3 className="font-serif text-2xl font-bold text-navy sm:text-3xl">
          {title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
          {description}
        </p>
      </div>
    </div>
  );
}
