import { useState } from "react";
import type { MouseEvent, RefObject } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { Link } from "react-router-dom";

export type SectionRefs = {
  top: RefObject<HTMLElement | null>;
  work: RefObject<HTMLElement | null>;
  skills: RefObject<HTMLElement | null>;
  about: RefObject<HTMLElement | null>;
  contact: RefObject<HTMLElement | null>;
};

type HeaderProps = {
  sectionRefs: SectionRefs;
};

export function Header({ sectionRefs }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["Work", "work"],
    ["Skills", "skills"],
    ["About", "about"],
    ["Contact", "contact"],
  ];
  const scrollToSection = (
    event: MouseEvent<HTMLAnchorElement>,
    section: keyof SectionRefs,
  ) => {
    event.preventDefault();
    setMenuOpen(false);
    sectionRefs[section].current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <nav className="fixed top-0 z-50 flex w-full items-center justify-between border-b border-border-subtle bg-background/80 px-margin-mobile py-4 shadow-sm backdrop-blur-md md:px-gutter">
      <div className="mx-auto flex w-full max-w-container-max items-center justify-between">
        <Link
          className="text-xl font-bold tracking-tighter text-on-surface lg:font-headline-lg lg:text-headline-lg"
          to="/#top"
          aria-label="Victory Nwankwo home"
          onClick={(event) => scrollToSection(event, "top")}
        >
          VICTORY NWANKWO
        </Link>
        <button
          className="cursor-pointer border-0 bg-transparent p-2 lg:hidden"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Menu className="h-6 w-6 text-on-surface" aria-hidden="true" />
        </button>
        <div
          className={`${menuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-4 border-b border-border-subtle bg-background p-5 lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0`}
        >
          {links.map(([label, section]) => (
            <Link
              className="text-on-surface/70 transition-colors hover:text-on-surface"
              key={label}
              to={`/#${section}`}
              onClick={(event) =>
                scrollToSection(event, section as keyof SectionRefs)
              }
            >
              {label}
            </Link>
          ))}
          <Link
            className="inline-flex items-center justify-center gap-1 rounded bg-primary-container px-4 py-2 font-button-text text-button-text text-black transition-transform hover:scale-105"
            to="/#contact"
            onClick={(event) => scrollToSection(event, "contact")}
          >
            Let's talk
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
