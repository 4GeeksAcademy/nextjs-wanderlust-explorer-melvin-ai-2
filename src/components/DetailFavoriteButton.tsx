"use client";

import FavoriteButton from "@/components/FavoriteButton";
import { useFavorites } from "@/components/FavoritesProvider";

interface DetailFavoriteButtonProps {
  experienceId: string;
}

export default function DetailFavoriteButton({
  experienceId,
}: DetailFavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <FavoriteButton
      isFavorited={isFavorite(experienceId)}
      onToggleFavorite={() => toggleFavorite(experienceId)}
      className="mt-6 w-full"
    />
  );
}
