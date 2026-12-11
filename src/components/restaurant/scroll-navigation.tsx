import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { CyclingFood } from "./food-motion";
import { adjacentPage, canTurnPage } from "@/data/navigation";
export function useScrollNavigation() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const lock = useRef(false);
  useEffect(() => {
    let total = 0;
    let last = 0;
    let startY = 0;
    lock.current = true;
    const timer = window.setTimeout(() => {
      lock.current = false;
    }, 1200);
    function editable(target: EventTarget | null) {
      return (
        target instanceof Element &&
        Boolean(
          target.closest(
            'input,textarea,select,[contenteditable="true"],[role="dialog"],.chapter-menu',
          ),
        )
      );
    }
    function turn(delta: number, target: EventTarget | null, threshold: number) {
      if (lock.current || editable(target)) return;
      const direction = Math.sign(delta);
      if (
        !direction ||
        !canTurnPage(
          direction,
          window.scrollY,
          document.documentElement.scrollHeight,
          window.innerHeight,
        )
      ) {
        total = 0;
        return;
      }
      const now = performance.now();
      if (now - last > 450 || Math.sign(total) !== direction) total = 0;
      last = now;
      total += delta;
      const next = adjacentPage(pathname, direction);
      if (Math.abs(total) < threshold || !next) return;
      lock.current = true;
      sessionStorage.setItem("kfz-scroll-direction", String(direction));
      void navigate({ to: next, resetScroll: false }).then(() => {
        window.scrollTo({
          top: direction > 0 ? 0 : document.documentElement.scrollHeight,
          behavior: "instant",
        });
      });
    }
    const wheel = (event: WheelEvent) => turn(event.deltaY, event.target, 110);
    const touchStart = (event: TouchEvent) => {
      startY = event.touches[0]?.clientY ?? 0;
    };
    const touchEnd = (event: TouchEvent) => {
      const y = event.changedTouches[0]?.clientY;
      if (y !== undefined) turn(startY - y, event.target, 65);
    };
    const keyboard = (event: KeyboardEvent) => {
      if (
        editable(event.target) ||
        (event.target instanceof Element && event.target.closest("button,a"))
      )
        return;
      const delta =
        event.key === "PageDown" ||
        event.key === "ArrowDown" ||
        (event.key === " " && !event.shiftKey)
          ? 120
          : event.key === "PageUp" ||
              event.key === "ArrowUp" ||
              (event.key === " " && event.shiftKey)
            ? -120
            : 0;
      if (delta) turn(delta, event.target, 110);
    };
    window.addEventListener("wheel", wheel, { passive: true });
    window.addEventListener("touchstart", touchStart, { passive: true });
    window.addEventListener("touchend", touchEnd, { passive: true });
    window.addEventListener("keydown", keyboard);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("touchstart", touchStart);
      window.removeEventListener("touchend", touchEnd);
      window.removeEventListener("keydown", keyboard);
    };
  }, [pathname, navigate]);
}
export function FoodCursor() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const reduced = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 650, damping: 40 });
  const springY = useSpring(y, { stiffness: 650, damping: 40 });
  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!media.matches) return;
    document.documentElement.classList.add("food-pointer");
    function move(event: PointerEvent) {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target instanceof Element ? event.target : null;
      setVisible(!target?.closest('input,textarea,select,[contenteditable="true"]'));
      setActive(Boolean(target?.closest("a,button")));
    }
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => {
      document.documentElement.classList.remove("food-pointer");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);
  return (
    <motion.div
      aria-hidden="true"
      className="food-cursor"
      style={{ x: reduced ? x : springX, y: reduced ? y : springY }}
      animate={{ opacity: visible ? 1 : 0, scale: active ? 1.2 : 1, rotate: active ? -15 : 0 }}
      transition={{ duration: 0.18 }}
    >
      <CyclingFood />
    </motion.div>
  );
}
