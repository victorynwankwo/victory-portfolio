import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import portrait from "../assets/WhatsApp Image 2026-09-02 at 11.33.20 AM.jpeg";
import { AnimatedTextReveal } from "../components/motion/AnimatedTextReveal";
import { BentoSpotlightCard } from "../components/motion/BentoSpotlightCard";
import { MagneticWrapper } from "../components/motion/MagneticWrapper";
import { profile } from "../data/profile";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 650], [0, -28]);
  const portraitY = useTransform(scrollY, [0, 650], [0, -64]);

  return (
    <section
      id="top"
      className="relative flex scroll-mt-24 flex-col justify-center pb-16 pt-12 md:pb-24 md:pt-16"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <motion.div
          style={prefersReducedMotion ? undefined : { y: textY }}
          className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left"
        >
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 text-sm font-medium text-cyan-300"
          >
            {profile.tagline}
          </motion.p>

          <h1 className="font-headline-xl text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl md:text-6xl lg:text-[70px]">
            <AnimatedTextReveal
              text={profile.name}
              wordClassName="name-gradient-animated"
              delay={0.1}
              stagger={0.09}
            />
          </h1>

          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 bg-gradient-to-r from-cyan-300 via-indigo-300 to-emerald-300 bg-clip-text font-headline-lg text-xl font-semibold text-transparent sm:text-2xl md:text-3xl"
          >
            {profile.role}
          </motion.h2>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl font-body-lg text-base leading-relaxed text-on-surface-variant md:text-lg"
          >
            {profile.heroSummary}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start"
          >
            <MagneticWrapper>
              <a
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-7 py-3.5 font-button-text text-sm font-semibold text-slate-950 shadow-xl shadow-cyan-500/25 transition hover:brightness-110"
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Hire me
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticWrapper>

            <MagneticWrapper>
              <a
                className="glass-panel inline-flex h-12 w-12 items-center justify-center rounded-full text-white transition hover:border-cyan-400/50 hover:text-cyan-300"
                aria-label="Open LinkedIn profile"
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticWrapper>

            <MagneticWrapper>
              <a
                className="glass-panel inline-flex h-12 w-12 items-center justify-center rounded-full text-white transition hover:border-indigo-400/50 hover:text-indigo-300"
                aria-label="Open GitHub profile"
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub className="h-5 w-5" aria-hidden="true" />
              </a>
            </MagneticWrapper>
          </motion.div>
        </motion.div>

        {/* Clean portrait frame — picture only, no text overlays */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          style={prefersReducedMotion ? undefined : { y: portraitY }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto w-full max-w-md lg:col-span-5"
        >
          <BentoSpotlightCard
            className="p-3"
            spotlightColor="rgba(129, 140, 248, 0.2)"
            maxTilt={6}
          >
            <div className="overflow-hidden rounded-xl border border-white/10">
              <img
                className="aspect-[4/4.4] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                alt="Portrait of Victory Nwankwo"
                src={portrait}
              />
            </div>
          </BentoSpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
