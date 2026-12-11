import { describe, expect, it } from "vitest";
import { restaurant, sampleMenu } from "@/data/restaurant";
describe("Confirmed restaurant rules", () => {
  it("offers only morning and evening/night tiffin sessions, never meals or lunch", () => {
    expect(sampleMenu.map((item) => item.session)).toEqual(["morning", "evening"]);
    expect(sampleMenu.map((item) => item.category)).toEqual(["Tiffins", "Tiffins"]);
    expect(sampleMenu.map((item) => item.name)).toEqual([
      "Morning tiffins",
      "Evening / night tiffins",
    ]);
    expect(sampleMenu.every((item) => item.image === "breakfast")).toBe(true);
  });
  it("keeps morning service from 6 AM to 11 AM", () => {
    expect(restaurant.hours.morning.start).toBe("06:00");
    expect(restaurant.hours.morning.end).toBe("11:00");
  });
  it("keeps evening service from 4 PM to 9 PM", () => {
    expect(restaurant.hours.evening.start).toBe("16:00");
    expect(restaurant.hours.evening.end).toBe("21:00");
  });
  it("does not invent restaurant prices", () => {
    expect(sampleMenu.length).toBeGreaterThan(0);
    for (const item of sampleMenu) expect(item.price).toBeNull();
  });
  it("does not activate unavailable services", () => {
    expect(restaurant.comingSoon).toEqual(["Home delivery", "WhatsApp contact", "Click-to-call"]);
    for (const service of restaurant.comingSoon) expect(restaurant.services).not.toContain(service);
  });
  it("does not invent unverified contact or map information", () => {
    expect(restaurant.mapUrl).toBe("");
    expect(restaurant.phone).toBe("");
    expect(restaurant.googleReviewUrl).toBe("");
  });
});
