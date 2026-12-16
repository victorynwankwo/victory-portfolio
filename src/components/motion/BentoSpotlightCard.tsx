import { useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

type BentoSpotlightCardProps = {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  tilt?: boolean;
  maxTilt?: number;
};

export function BentoSpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(56, 189, 248, 0.16)",
  tilt = true,
  maxTilt = 6,
}: BentoSpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 240, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 240, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  const canTilt =
    tilt &&
    !prefersReducedMotion &&
    typeof window !== "undefined" &&
    !window.matchMedia("(pointer: coarse)").matches;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    if (canTilt) {
      rawRotateX.set(-(y / rect.height - 0.5) * maxTilt * 2);
      rawRotateY.set((x / rect.width - 0.5) * maxTilt * 2);
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
      style={{
        rotateX: canTilt ? rotateX : 0,
        rotateY: canTilt ? rotateY : 0,
        transformPerspective: 1000,
      }}
      className={`glass-panel group relative overflow-hidden rounded-2xl transition-colors duration-300 hover:border-white/20 ${className}`}
    >
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{ background: spotlightBg, opacity: hovered ? 1 : 0 }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
