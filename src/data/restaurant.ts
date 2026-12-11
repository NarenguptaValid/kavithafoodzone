export const restaurant = {
  name: "Kavithafoodzone",
  tagline: "100% Pure Vegetarian",
  address: "Ballepally, Khammam, Telangana, India",
  hours: {
    morning: { start: "06:00", end: "11:00", label: "6:00 AM – 11:00 AM" },
    evening: { start: "16:00", end: "21:00", label: "4:00 PM – 9:00 PM" },
  },
  services: [
    "Dine-in",
    "Takeaway",
    "Self-service",
    "Family seating",
    "Group seating",
    "Outdoor seating",
  ],
  comingSoon: ["Home delivery", "WhatsApp contact", "Click-to-call"],
  mapUrl: "",
  phone: "",
  googleReviewUrl: "",
};
export const sampleMenu = [
  {
    id: "morning-tiffins",
    name: "Morning tiffins",
    description: "Confirmed items will be supplied by the owner.",
    session: "morning",
    category: "Tiffins",
    image: "breakfast",
    price: null,
  },
  {
    id: "evening-tiffins",
    name: "Evening / night tiffins",
    description: "Confirmed items will be supplied by the owner.",
    session: "evening",
    category: "Tiffins",
    image: "breakfast",
    price: null,
  },
] as const;
export type MenuSample = (typeof sampleMenu)[number];
export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  image: "breakfast" | "thali" | "hero";
};
export const galleryItems: GalleryItem[] = [
  { id: "1", title: "A traditional spread", category: "Food", image: "breakfast" },
  { id: "2", title: "Morning comforts", category: "Food", image: "breakfast" },
  { id: "3", title: "The joy of sharing", category: "Food", image: "breakfast" },
];
