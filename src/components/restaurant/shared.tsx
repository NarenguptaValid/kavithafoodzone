
import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useScroll } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { ArrowUpRight, Menu, X, Utensils, MapPin, LockKeyhole } from "lucide-react";
import { useTranslation } from "react-i18next";
import "@/locales/i18n";
import { Button } from "@/components/ui/button";
import { publicPages } from "@/data/navigation";
import { FoodCursor, useScrollNavigation } from "./scroll-navigation";
import { FoodTransition } from "./food-motion";

export const navItems = publicPages;

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Kavithafoodzone home">
      <span className="brand-symbol">
        <Utensils size={23} />
      </span>
      <span>
        <span className="brand-name">Kavithafoodzone</span>
        <span className="brand-tagline block">100% Pure Vegetarian</span>
      </span>
    </Link>
  );
}

export function VegBadge() {
  const { t } = useTranslation();

  return (
    <span className="veg-badge">
      <span className="veg-dot" />
      {t("pure")}
    </span>
  );
}

export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{
        opacity: reduced ? 1 : 0,
        y: reduced ? 0 : 65,
      }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Header() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <motion.div
        className="scroll-progress"
        style={{ scaleX: scrollYProgress }}
      />

      <header className="site-header">
        <div className="page-width header-inner">
          <Brand />

          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={`nav-link ${pathname === n.to ? "active" : ""}`}
              >
                {t(n.key)}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <select
              aria-label="Language"
              className="language-select"
              value={i18n.language}
              onChange={(e) => i18n.changeLanguage(e.target.value)}
            >
              <option value="en">EN</option>
              <option value="te">తెలుగు</option>
              <option value="hi">हिन्दी</option>
            </select>

            <Button asChild variant="default" className="hidden sm:inline-flex">
              <Link to="/admin">
                <LockKeyhole size={16} />
                Owner Login
              </Link>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="chapter-menu-toggle"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Page navigation"
            className="chapter-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {navItems.map((n, i) => (
              <motion.div
                key={n.to}
                initial={{ x: 40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link to={n.to}>
                  {t(n.key)}
                  <ArrowUpRight size={22} />
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: navItems.length * 0.05 }}
            >
              <Link to="/admin">
                <span className="flex items-center gap-2">
                  <LockKeyhole size={18} />
                  Owner Login
                </span>
                <ArrowUpRight size={22} />
              </Link>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  return (
    <footer className="chapter-footer page-width">
      <span>© 2026 Kavithafoodzone</span>
      <Link to="/admin">
        Owner preview <ArrowUpRight size={12} />
      </Link>
    </footer>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const reduced = useReducedMotion();

  useScrollNavigation();

  return (
    <>
      <FoodCursor />
      <Header />
      <FoodTransition key={`food-${pathname}`} />

      <motion.main
        key={pathname}
        initial={reduced ? {} : { y: 55 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.main>

      <Footer />
    </>
  );
}

export function MapPanel() {
  const { t } = useTranslation();

  return (
    <div className="map-panel">
      <div>
        <MapPin size={42} />
        <h3>{t("mapPending")}</h3>
        <p>{t("mapBrief")}</p>
      </div>
    </div>
  );
}

export function meta(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Kavithafoodzone` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Kavithafoodzone` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
