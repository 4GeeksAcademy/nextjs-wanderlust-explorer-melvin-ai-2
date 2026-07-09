"use client";

interface FavoriteButtonProps {
  isFavorited: boolean;
  onToggleFavorite: () => void;
  className?: string;
}

export default function FavoriteButton({
  isFavorited,
  onToggleFavorite,
  className = "",
}: FavoriteButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggleFavorite}
      className={`flex items-center justify-center gap-2 rounded-lg border px-6 py-3 text-sm font-medium transition-colors ${
        isFavorited
          ? "border-coral bg-coral text-white hover:bg-coral/90"
          : "border-navy bg-white text-navy hover:bg-navy hover:text-white"
      } ${className}`}
    >
      <svg
        className={`h-5 w-5 ${isFavorited ? "fill-white" : "fill-none"}`}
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
      {isFavorited ? "Saved to Favorites" : "Save to Favorites"}
    </button>
  );
}
