import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { Coffee, GlassWater } from "lucide-react";
import { useTranslation } from "react-i18next";
import "@/locales/i18n";
import { Button } from "@/components/ui/button";
export const foodFrames = ["drink", "dosa", "idli", "juice"] as const;
export function FoodSymbol({ frame = 0 }: { frame?: number }) {
  const kind = foodFrames[frame % foodFrames.length];
  if (kind === "drink") return <Coffee aria-hidden="true" />;
  if (kind === "juice") return <GlassWater aria-hidden="true" />;
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {kind === "dosa" ? (
        <>
          <ellipse cx="32" cy="49" rx="27" ry="8" />
          <path d="M11 41 27 13q3-5 7 0l19 30q-19 8-42-2Z" />
          <path d="m27 19 17 26M22 29l4 7M32 30l5 7" />
          <circle cx="10" cy="20" r="5" />
        </>
      ) : (
        <>
          <ellipse cx="32" cy="47" rx="27" ry="10" />
          <ellipse cx="22" cy="31" rx="12" ry="8" />
          <path d="M10 31v5c0 11 24 11 24 0v-5" />
          <ellipse cx="43" cy="37" rx="12" ry="8" />
          <path d="M31 37v5c0 10 24 10 24 0v-5" />
          <path d="M23 14c-5-5 5-5 0-10M42 19c-5-5 5-5 0-10" />
        </>
      )}
    </svg>
  );
}
export function CyclingFood({ className = "" }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % foodFrames.length), 950);
    return () => clearInterval(timer);
  }, [reduced]);
  return (
    <div className={`cycling-food ${className}`} data-food={foodFrames[index]}>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={reduced ? {} : { opacity: 0, scale: 0.55, rotate: -20, y: 8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
          exit={reduced ? {} : { opacity: 0, scale: 0.65, rotate: 20, y: -8 }}
          transition={{ duration: 0.23 }}
        >
          <FoodSymbol frame={index} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
export function FoodLoading({
  mode = "offline",
  onRetry,
  onContinue,
}: {
  mode?: "loading" | "offline" | "error";
  onRetry?: () => void;
  onContinue?: () => void;
}) {
  const { i18n } = useTranslation();
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const content =
    i18n.language === "te"
      ? {
          quotes: [
            "మంచి రుచి. మధుర జ్ఞాపకాలు.",
            "టిఫిన్‌తో రోజు ఆనందంగా మొదలవుతుంది.",
            "ఆప్యాయతతో వడ్డించే ప్రతి రుచి.",
          ],
          loading: "కొంచెం వేచి ఉండండి…",
          offline: "ఇంటర్నెట్ కనెక్షన్ లేదు.",
          error: "ఈసారి పూర్తిగా లోడ్ కాలేదు.",
          retry: "మళ్లీ ప్రయత్నించండి",
          continue: "చూడటం కొనసాగించండి",
        }
      : i18n.language === "hi"
        ? {
            quotes: [
              "अच्छा स्वाद। सुहानी यादें।",
              "टिफिन से दिन की अच्छी शुरुआत।",
              "हर स्वाद में अपनापन।",
            ],
            loading: "बस एक पल…",
            offline: "इंटरनेट कनेक्शन नहीं है।",
            error: "इस बार पूरी तरह लोड नहीं हुआ।",
            retry: "फिर कोशिश करें",
            continue: "देखना जारी रखें",
          }
        : {
            quotes: [
              "Good food is worth a little patience.",
              "A little tiffin. A lot of happiness.",
              "Warm flavours. Warmer welcomes.",
            ],
            loading: "A little moment…",
            offline: "Connection lost. You’re offline.",
            error: "We couldn’t finish loading this time.",
            retry: "Try again",
            continue: "Continue browsing",
          };
  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % 3), 2400);
    return () => clearInterval(timer);
  }, []);
  return (
    <motion.div
      className="food-loading"
      role={mode === "loading" ? "status" : "alert"}
      aria-live="polite"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="food-loading-inner">
        <span className="food-loading-brand">Kavithafoodzone</span>
        <div className="food-loading-plate">
          <CyclingFood />
        </div>
        <h2>{content[mode]}</h2>
        <div className="food-quote">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={reduced ? {} : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? {} : { opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
            >
              {content.quotes[index]}
            </motion.p>
          </AnimatePresence>
        </div>
        {mode !== "loading" && (
          <div className="flex flex-wrap justify-center gap-3">
            <Button onClick={onRetry ?? (() => window.location.reload())}>{content.retry}</Button>
            {onContinue && (
              <Button variant="outline" onClick={onContinue}>
                {content.continue}
              </Button>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
// Browser connectivity alone controls the global screen; routes, images and APIs do not.
export function FoodLoadMonitor() {
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    const sync = () => setOffline(!navigator.onLine);
    sync();
    window.addEventListener("offline", sync);
    window.addEventListener("online", sync);
    return () => {
      window.removeEventListener("offline", sync);
      window.removeEventListener("online", sync);
    };
  }, []);
  return (
    <AnimatePresence>
      {offline && (
        <FoodLoading
          key="offline"
          mode="offline"
          onRetry={() => setOffline(!navigator.onLine)}
        />
      )}
    </AnimatePresence>
  );
}
export function FoodTransition() {
  const reduced = useReducedMotion();
  if (reduced) return null;
  return (
    <motion.div
      className="food-transition"
      aria-hidden="true"
      initial={{ y: "-110%" }}
      animate={{ y: ["-110%", "0%", "0%", "110%"] }}
      transition={{ duration: 1.15, times: [0, 0.28, 0.6, 1], ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="food-transition-track">
        {foodFrames.map((_, index) => (
          <motion.div
            key={index}
            className="food-transition-symbol"
            initial={{ rotate: -25, scale: 0.7 }}
            animate={{ rotate: 20, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <FoodSymbol frame={index} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
