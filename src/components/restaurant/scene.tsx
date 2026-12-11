import { useRef, useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { ArrowDown, ArrowUp, Leaf, Rocket } from "lucide-react";
import { useTranslation } from "react-i18next";
import { menuItems } from "@/data/menuItems";
import { Button } from "@/components/ui/button";

export function AnimatedTitle({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.h1
      className={`display ${className}`}
      aria-label={text}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: reduced ? 0 : 0.1 },
        },
      }}
    >
      {text.split("\n").map((line, i) => (
        <span className="title-mask" key={i}>
          <motion.span
            variants={{
              hidden: {
                y: reduced ? 0 : "115%",
                rotate: reduced ? 0 : 4,
              },
              visible: { y: 0, rotate: 0 },
            }}
            transition={{
              duration: 0.95,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.h1>
  );
}

export function ScrollScene({
  children,
  home = false,
}: {
  children: ReactNode;
  home?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.28]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-13%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 125]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -65]);

  return (
    <section
      ref={ref}
      className={`scroll-scene ${home ? "home-scene" : ""}`}
    >
      <div className="scene-sticky">
        <motion.img
          src={menuItems.morning[0]?.image}
          alt="South Indian vegetarian food"
          className="scene-photo"
          style={{
            scale: reduced ? 1 : scale,
            y: reduced ? 0 : y,
          }}
          fetchPriority={home ? "high" : "auto"}
        />

        <div className="scene-shade" />

        <motion.div
          className="scene-content page-width"
          style={{ y: reduced ? 0 : contentY }}
        >
          {children}
        </motion.div>

        <motion.div
          className="motion-stamp"
          style={{ rotate: reduced ? 0 : rotate }}
        >
          <Leaf size={24} />
          <span>
            PURE
            <br />
            VEGETARIAN
          </span>
        </motion.div>

        <div className="scene-scroll">
          <ArrowDown size={15} />
          <span>
            {home ? "KAVITHAFOODZONE" : "100% PURE VEGETARIAN"}
          </span>
        </div>
      </div>
    </section>
  );
}

export function NextPage({
  label,
}: {
  to: string;
  label: string;
}) {
  const { t } = useTranslation();
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);

  const clip = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(100% 0 0 0)", "inset(0% 0 0 0)"]
  );

  return (
    <section className="scroll-portal" ref={ref}>
      <motion.div
        className="scroll-portal-fill"
        style={{ clipPath: reduced ? "none" : clip }}
      />

      <motion.div
        className="page-width scroll-portal-inner"
        style={{
          y: reduced ? 0 : y,
          scale: reduced ? 1 : scale,
        }}
      >
        <h2 className="display">{t(label)}</h2>

        <motion.div
          animate={reduced ? {} : { y: [0, 9, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          <ArrowDown size={34} />
        </motion.div>
      </motion.div>
    </section>
  );
}

export function RocketReturn() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const reduced = useReducedMotion();

  const [launching, setLaunching] = useState(false);

  const label = i18n.language.startsWith("te")
    ? "ప్రారంభానికి తిరిగి వెళ్లండి"
    : i18n.language.startsWith("hi")
      ? "शुरुआत पर वापस जाएँ"
      : "Back to top";

  const returnHome = () => {
    void navigate({ to: "/", resetScroll: true });
  };

  return (
    <section className="scroll-portal rocket-return">
      <div className="page-width scroll-portal-inner">
        <h2 className="display">{t("home")}</h2>

        <Button
          variant="chapter"
          size="icon"
          className="rocket-return-button"
          aria-label={label}
          title={label}
          disabled={launching}
          onClick={() => {
            if (reduced) returnHome();
            else setLaunching(true);
          }}
        >
          <ArrowUp />
        </Button>
      </div>

      {launching &&
        createPortal(
          <motion.div
            className="rocket-launch"
            aria-hidden="true"
            initial={{ clipPath: "circle(0% at 50% 100%)" }}
            animate={{ clipPath: "circle(150% at 50% 100%)" }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="rocket-speed-lines">
              {[0, 1, 2, 3, 4].map((line) => (
                <motion.span
                  key={line}
                  initial={{ y: "-100%", opacity: 0 }}
                  animate={{ y: "200%", opacity: [0, 1, 0] }}
                  transition={{
                    delay: 0.3 + line * 0.08,
                    duration: 0.6,
                    repeat: 1,
                  }}
                />
              ))}
            </div>

            <motion.div
              className="launch-rocket"
              initial={{ y: "55vh", rotate: -45 }}
              animate={{
                y: ["55vh", "10vh", "10vh", "-90vh"],
                rotate: [-45, -48, -42, -45],
              }}
              transition={{
                duration: 1.45,
                times: [0, 0.35, 0.5, 1],
                ease: [0.45, 0, 0.2, 1],
              }}
              onAnimationComplete={returnHome}
            >
              <Rocket className="launch-rocket-icon" />

              <motion.div
                className="rocket-flame"
                animate={{
                  scaleY: [0.7, 1.25, 0.85],
                  scaleX: [1, 0.8, 1],
                }}
                transition={{
                  duration: 0.16,
                  repeat: Infinity,
                }}
              />
            </motion.div>
          </motion.div>,
          document.body
        )}
    </section>
  );
}
