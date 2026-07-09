"use client";

import Navbar from "@/components/Navbar";
import { useFavorites } from "@/components/FavoritesProvider";

interface AppShellProps {
  children: React.ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  const { favoriteIds } = useFavorites();

  return (
    <>
      <Navbar favoriteIds={favoriteIds} />
      <main className="flex-1">{children}</main>
    </>
  );
}
