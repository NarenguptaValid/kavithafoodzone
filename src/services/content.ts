import { galleryItems, restaurant, sampleMenu } from "@/data/restaurant";
// Frontend preview only. Replace these functions with calls to the owner's Express API.
export const contentService = {
  getRestaurant: async () => structuredClone(restaurant),
  getMenu: async () => [...sampleMenu],
  getGallery: async () => [...galleryItems],
};
export function apiUrl(path: string) {
  return `${import.meta.env["VITE_API_URL"] || ""}${path}`;
}
