import {
  Experience,
  ExperienceCategory,
} from "@/types/experience";

export const CATEGORIES: ExperienceCategory[] = [
  "Adventure",
  "Culture",
  "Food & Drink",
  "Nature",
  "Wellness",
];

const DESTINATIONS = [
  { city: "Tokyo", country: "Japan" },
  { city: "Paris", country: "France" },
  { city: "Cape Town", country: "South Africa" },
  { city: "Reykjavik", country: "Iceland" },
  { city: "Bali", country: "Indonesia" },
  { city: "Marrakech", country: "Morocco" },
  { city: "Queenstown", country: "New Zealand" },
  { city: "Barcelona", country: "Spain" },
  { city: "Kyoto", country: "Japan" },
  { city: "Santorini", country: "Greece" },
  { city: "Banff", country: "Canada" },
  { city: "Lisbon", country: "Portugal" },
  { city: "Dubai", country: "UAE" },
  { city: "Cartagena", country: "Colombia" },
  { city: "Sydney", country: "Australia" },
  { city: "Prague", country: "Czech Republic" },
  { city: "Zermatt", country: "Switzerland" },
  { city: "Hanoi", country: "Vietnam" },
  { city: "Nairobi", country: "Kenya" },
  { city: "Amalfi", country: "Italy" },
];

const TITLE_TEMPLATES: Record<ExperienceCategory, string[]> = {
  Adventure: [
    "Summit Trek in {city}",
    "White Water Rafting near {city}",
    "Canyoning Expedition in {city}",
    "Zip-Line Adventure over {city}",
    "Rock Climbing in {city}",
    "Paragliding above {city}",
    "ATV Desert Safari from {city}",
    "Cave Exploration near {city}",
  ],
  Culture: [
    "Historic Walking Tour of {city}",
    "Ancient Temples of {city}",
    "Local Artisan Workshop in {city}",
    "Museum & Gallery Pass in {city}",
    "Traditional Dance Performance in {city}",
    "Architecture Tour of {city}",
    "Night Market Culture Walk in {city}",
    "Heritage Village Visit near {city}",
  ],
  "Food & Drink": [
    "Street Food Tasting in {city}",
    "Wine Tasting in {city}",
    "Farm-to-Table Cooking Class in {city}",
    "Craft Brewery Tour in {city}",
    "Chocolate & Pastry Tour of {city}",
    "Seafood Feast in {city}",
    "Spice Market Food Walk in {city}",
    "Fine Dining Experience in {city}",
  ],
  Nature: [
    "Wildlife Safari near {city}",
    "Glacier Hiking in {city}",
    "Rainforest Canopy Walk in {city}",
    "Sunset Kayaking in {city}",
    "National Park Day Trip from {city}",
    "Whale Watching off {city}",
    "Botanical Gardens Tour in {city}",
    "Stargazing Experience near {city}",
  ],
  Wellness: [
    "Luxury Spa Retreat in {city}",
    "Sunrise Yoga in {city}",
    "Hot Springs Soak near {city}",
    "Meditation Retreat in {city}",
    "Thermal Baths of {city}",
    "Forest Bathing near {city}",
    "Ayurvedic Wellness Day in {city}",
    "Beachfront Pilates in {city}",
  ],
};

const DESCRIPTION_TEMPLATES: Record<ExperienceCategory, string[]> = {
  Adventure: [
    "Push your limits with an expertly guided adventure through breathtaking landscapes around {city}, {country}.",
    "Experience the thrill of outdoor exploration with professional guides who know every trail and hidden gem near {city}.",
    "An adrenaline-filled journey designed for curious travelers seeking unforgettable moments in {country}.",
  ],
  Culture: [
    "Immerse yourself in the rich heritage and living traditions of {city}, guided by passionate local experts.",
    "Discover the stories, art, and architecture that make {city} one of {country}'s most captivating destinations.",
    "A curated cultural experience connecting you with the heart and soul of {country}.",
  ],
  "Food & Drink": [
    "Savor authentic flavors and hidden culinary gems across {city} with tastings at beloved local spots.",
    "From market stalls to Michelin-worthy kitchens, taste the best of {country}'s regional cuisine.",
    "A delicious journey through {city}'s food scene, paired with stories from the chefs who shape it.",
  ],
  Nature: [
    "Reconnect with the natural world on a guided excursion through the stunning landscapes surrounding {city}.",
    "Witness rare wildlife and pristine scenery in one of {country}'s most remarkable natural settings.",
    "A peaceful escape into nature, with expert naturalists leading you through {city}'s wild beauty.",
  ],
  Wellness: [
    "Restore body and mind with a rejuvenating wellness experience in the serene surroundings of {city}.",
    "Unwind with holistic treatments and mindful practices designed to leave you refreshed and renewed.",
    "A luxurious wellness retreat blending local healing traditions with modern comfort in {country}.",
  ],
};

const DURATIONS = [
  "2 hours",
  "3 hours",
  "4 hours",
  "Half day",
  "Full day",
  "2 days",
  "3 days",
];

function generateExperiences(): Experience[] {
  const result: Experience[] = [];

  for (let i = 1; i <= 100; i++) {
    const category = CATEGORIES[(i - 1) % CATEGORIES.length];
    const destination = DESTINATIONS[(i - 1) % DESTINATIONS.length];
    const titles = TITLE_TEMPLATES[category];
    const descriptions = DESCRIPTION_TEMPLATES[category];
    const titleTemplate = titles[(i - 1) % titles.length];
    const descTemplate = descriptions[(i - 1) % descriptions.length];

    const title = titleTemplate.replace("{city}", destination.city);
    const description = descTemplate
      .replace("{city}", destination.city)
      .replace("{country}", destination.country);

    result.push({
      id: String(i),
      title,
      description,
      image: `https://picsum.photos/seed/experience-${i}/800/600`,
      category,
      city: destination.city,
      country: destination.country,
      price: 49 + ((i * 17) % 450),
      duration: DURATIONS[(i - 1) % DURATIONS.length],
      rating: Math.round((3.5 + (i % 15) * 0.1) * 10) / 10,
    });
  }

  return result;
}

export const experiences: Experience[] = generateExperiences();

export const DESTINATIONS_LIST = Array.from(
  new Set(
    DESTINATIONS.flatMap((d) => [`${d.city}, ${d.country}`, d.city, d.country])
  )
).sort();

export function getExperienceById(id: string): Experience | undefined {
  return experiences.find((experience) => experience.id === id);
}
