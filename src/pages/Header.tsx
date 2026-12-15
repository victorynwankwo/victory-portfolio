import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { Link } from "react-router-dom";
import { MagneticWrapper } from "../components/motion/MagneticWrapper";
import { profile } from "../data/profile";

type SectionId = "top" | "about" | "skills" | "work" | "contact";
type NavSection = Exclude<SectionId, "top">;

const sectionIds: SectionId[] = ["top", "about", "skills", "work", "contact"];

const navItems: { label: string; section: NavSection }[] = [
  { label: "About", section: "about" },
  { label: "Skills", section: "skills" },
  { label: "Work", section: "work" },
  { label: "Contact", section: "contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("top");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 36);
  });

  useEffect(() => {
    const entriesMap = new Map<Element, SectionId>();
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) entriesMap.set(el, id);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const matched = entriesMap.get(visible[0].target);
          if (matched) setActiveSection(matched);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    entriesMap.forEach((_, el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (
    event: MouseEvent<HTMLAnchorElement>,
    section: SectionId,
  ) => {
    event.preventDefault();
    setMenuOpen(false);
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-margin-mobile pt-4 md:px-gutter">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-container-max items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300 md:px-6 ${
          scrolled
            ? "glass-pill shadow-2xl"
            : "border border-white/[0.06] bg-white/[0.02] backdrop-blur-md"
        }`}
      >
        <Link
          className="font-headline-lg text-base font-bold tracking-tight text-white transition-opacity hover:opacity-85 md:text-lg"
          to="/#top"
          aria-label="Victory Nwankwo home"
          onClick={(event) => scrollToSection(event, "top")}
        >
          {profile.brandUpper}
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.03] p-1 lg:flex">
          {navItems.map(({ label, section }) => {
            const isActive = activeSection === section;
            return (
              <Link
                key={section}
                to={`/#${section}`}
                onClick={(event) => scrollToSection(event, section)}
                className={`relative rounded-full px-4 py-1.5 font-button-text text-sm transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-on-surface-variant hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full border border-white/15 bg-white/10"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:block">
          <MagneticWrapper>
            <Link
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 px-5 py-2 font-button-text text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
              to="/#contact"
              onClick={(event) => scrollToSection(event, "contact")}
            >
              Let&apos;s talk
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </MagneticWrapper>
        </div>

        <button
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition hover:bg-white/10 lg:hidden"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="glass-pill mx-auto mt-2 flex max-w-container-max flex-col gap-2 rounded-2xl p-4 lg:hidden"
          >
            {navItems.map(({ label, section }) => (
              <Link
                key={section}
                to={`/#${section}`}
                onClick={(event) => scrollToSection(event, section)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeSection === section
                    ? "bg-white/10 text-white"
                    : "text-on-surface-variant hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                {label}
              </Link>
            ))}
            <Link
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-400 px-4 py-2.5 text-sm font-semibold text-slate-950"
              to="/#contact"
              onClick={(event) => scrollToSection(event, "contact")}
            >
              Let&apos;s talk
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
