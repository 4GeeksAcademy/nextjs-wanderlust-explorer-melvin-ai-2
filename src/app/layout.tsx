import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import AppShell from "@/components/AppShell";
import { FavoritesProvider } from "@/components/FavoritesProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wanderlust Explorer",
  description:
    "Browse, search, and filter premium travel experiences around the world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <FavoritesProvider>
          <AppShell>{children}</AppShell>
        </FavoritesProvider>
      </body>
    </html>
  );
}
