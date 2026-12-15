import type { CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400"
      style={{ scaleX }}
    />
  );
}

export function AmbientBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Layer 1: Architectural grid with gentle scroll depth */}
      <div
        className="bg-grid-pattern bg-parallax-layer absolute -inset-y-24 inset-x-0 opacity-75"
        style={
          {
            "--scroll-shift": "-60px",
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 15%, #000 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 15%, #000 40%, transparent 100%)",
          } as CSSProperties
        }
      />

      {/* Layer 2: Cyan orb with medium scroll parallax */}
      <div
        className="bg-parallax-layer absolute -left-32 -top-32"
        style={{ "--scroll-shift": "-160px" } as CSSProperties}
      >
        <motion.div
          className="h-[34rem] w-[34rem] rounded-full bg-cyan-500/18 blur-[120px]"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, 48, -24, 0],
                  y: [0, 32, 64, 0],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Layer 3: Indigo orb with deeper scroll parallax */}
      <div
        className="bg-parallax-layer absolute -right-28 top-1/4"
        style={{ "--scroll-shift": "-240px" } as CSSProperties}
      >
        <motion.div
          className="h-[36rem] w-[36rem] rounded-full bg-indigo-500/18 blur-[130px]"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, -56, 20, 0],
                  y: [0, -40, 36, 0],
                  scale: [1, 0.94, 1.08, 1],
                }
          }
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Layer 4: Emerald orb moving upward on scroll */}
      <div
        className="bg-parallax-layer absolute bottom-[-10rem] left-1/3"
        style={{ "--scroll-shift": "-190px" } as CSSProperties}
      >
        <motion.div
          className="h-[28rem] w-[28rem] rounded-full bg-emerald-500/12 blur-[120px]"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, 40, -40, 0],
                  y: [0, -30, 15, 0],
                  scale: [1, 1.1, 0.95, 1],
                }
          }
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
