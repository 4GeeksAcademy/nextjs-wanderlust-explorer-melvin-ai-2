export type ExperienceCategory =
  | "Adventure"
  | "Culture"
  | "Food & Drink"
  | "Nature"
  | "Wellness";

export interface Experience {
  id: string;
  title: string;
  description: string;
  image: string;
  category: ExperienceCategory;
  city: string;
  country: string;
  price: number;
  duration: string;
  rating: number;
}
