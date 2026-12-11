import { describe, expect, it } from "vitest";
import { adjacentPage, canTurnPage } from "@/data/navigation";
describe("Scroll page navigation", () => {
  it("moves down in the requested subject order", () => {
    const paths = [
      "/",
      "/menu",
      "/timings",
      "/location",
      "/contact",
      "/future-services",
      "/reviews",
      "/about",
    ];
    for (let i = 0; i < paths.length - 1; i++)
      expect(adjacentPage(paths[i] || "", 1)).toBe(paths[i + 1]);
    expect(adjacentPage("/about", 1)).toBeUndefined();
  });
  it("moves up to the previous page without looping from home", () => {
    expect(adjacentPage("/timings", -1)).toBe("/menu");
    expect(adjacentPage("/", -1)).toBeUndefined();
  });
  it("allows navigation only at the corresponding scroll boundary", () => {
    expect(canTurnPage(1, 700, 1500, 800)).toBe(true);
    expect(canTurnPage(1, 200, 1500, 800)).toBe(false);
    expect(canTurnPage(-1, 0, 1500, 800)).toBe(true);
    expect(canTurnPage(-1, 200, 1500, 800)).toBe(false);
  });
});
