import { act, cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FoodLoadMonitor } from "@/components/restaurant/food-motion";
import { getRouter } from "@/router";

function setOnline(online: boolean) {
  Object.defineProperty(navigator, "onLine", { configurable: true, value: online });
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  setOnline(true);
});

describe("Offline-only global buffering", () => {
  it("does not show buffering on normal startup", () => {
    setOnline(true);
    const { container } = render(<FoodLoadMonitor />);
    expect(container.querySelector(".food-loading")).toBeNull();
  });

  it("does not promote slow or failed images to a connection failure", () => {
    setOnline(true);
    const { container } = render(<><main><img src="/slow.jpg" alt="Tiffins" /></main><FoodLoadMonitor /></>);
    const image = container.querySelector("img");
    expect(image?.complete).toBe(false);
    expect(container.querySelector(".food-loading")).toBeNull();
    act(() => image?.dispatchEvent(new Event("error")));
    expect(container.querySelector(".food-loading")).toBeNull();
  });

  it("shows the screen when the browser loses its connection", () => {
    setOnline(true);
    const { container } = render(<FoodLoadMonitor />);
    setOnline(false);
    act(() => window.dispatchEvent(new Event("offline")));
    expect(container.querySelector(".food-loading")).not.toBeNull();
  });

  it("automatically restores the website after reconnecting", async () => {
    setOnline(false);
    const { container } = render(<FoodLoadMonitor />);
    expect(container.querySelector(".food-loading")).not.toBeNull();
    setOnline(true);
    act(() => window.dispatchEvent(new Event("online")));
    // The existing Motion exit fades out before unmounting.
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
    });
    expect(container.querySelector(".food-loading")).toBeNull();
  });

  it("removes both connectivity event listeners on unmount", () => {
    const add = vi.spyOn(window, "addEventListener");
    const remove = vi.spyOn(window, "removeEventListener");
    const { unmount } = render(<FoodLoadMonitor />);
    const offlineListener = add.mock.calls.find(([event]) => event === "offline")?.[1];
    const onlineListener = add.mock.calls.find(([event]) => event === "online")?.[1];
    expect(offlineListener).toBeTypeOf("function");
    expect(onlineListener).toBeTypeOf("function");
    unmount();
    expect(remove).toHaveBeenCalledWith("offline", offlineListener);
    expect(remove).toHaveBeenCalledWith("online", onlineListener);
  });

  it("never attaches the food buffering screen to pending navigation", () => {
    const router = getRouter();
    const Pending = router.options.defaultPendingComponent;
    expect(Pending).toBeDefined();
    if (!Pending) throw new Error("Missing navigation pending configuration");
    expect(render(<Pending />).container.childElementCount).toBe(0);
    const root = router.routesById["__root__"];
    const RootPending = root?.options.pendingComponent;
    expect(RootPending).toBeDefined();
    if (!RootPending) throw new Error("Missing root pending configuration");
    expect(render(<RootPending />).container.childElementCount).toBe(0);
  });
});