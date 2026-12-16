import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

type ParallaxLayerProps = {
  children: ReactNode;
  className?: string;
  offset?: number;
  allowMobile?: boolean;
};

const supportsViewTimeline =
  typeof window !== "undefined" &&
  typeof CSS !== "undefined" &&
  CSS.supports("(animation-timeline: view()) and (animation-range: entry)");

function FallbackParallax({
  children,
  className = "",
  offset = 24,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full">
        {children}
      </motion.div>
    </div>
  );
}

export function ParallaxLayer({
  children,
  className = "",
  offset = 24,
  allowMobile = false,
}: ParallaxLayerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [useNativeCss] = useState(supportsViewTimeline);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 768px)").matches
      : true,
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (prefersReducedMotion || (!allowMobile && !isDesktop)) {
    return <div className={className}>{children}</div>;
  }

  if (useNativeCss) {
    const style = {
      "--parallax-from": `${offset}px`,
      "--parallax-to": `${-offset}px`,
    } as CSSProperties;

    return (
      <div
        className={`${allowMobile ? "parallax-layer-all" : "parallax-layer"} ${className}`}
        style={style}
      >
        {children}
      </div>
    );
  }

  return (
    <FallbackParallax className={className} offset={offset}>
      {children}
    </FallbackParallax>
  );
}
