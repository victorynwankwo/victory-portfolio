import { Code2, Link as LinkIcon } from "lucide-react";
import type { CSSProperties, RefObject } from "react";
import portrait from "../assets/WhatsApp Image 2026-09-02 at 11.33.20 AM.jpeg";

export function Hero({
  sectionRef,
}: {
  sectionRef: RefObject<HTMLElement | null>;
}) {
  return (
    <section
      className="flex flex-col-reverse items-center justify-between gap-stack-lg py-section-gap lg:flex-row"
      ref={sectionRef}
    >
      <div className="flex w-full flex-col items-center gap-stack-md text-center lg:w-1/2 lg:items-start lg:text-left">
        <p
          className="font-label-caps text-label-caps uppercase tracking-widest text-primary-container opacity-0 motion-safe:animate-fade-up motion-reduce:opacity-100"
          style={{ animationDelay: "100ms" }}
        >
          From Idea to code, Building Web Application that works.
        </p>
        <h1 className="mb-4 font-headline-xl text-headline-xl leading-tight text-white md:text-[56px] lg:text-[80px]">
          <span
            className="hero-line-reveal"
            style={{ "--hero-reveal-delay": "150ms" } as CSSProperties}
          >
            <span className="hero-line-reveal-content">Victory</span>
          </span>
          <span
            className="hero-line-reveal"
            style={{ "--hero-reveal-delay": "270ms" } as CSSProperties}
          >
            <span className="hero-line-reveal-content">Nwankwo</span>
          </span>
        </h1>
        <h2
          className="mb-6 opacity-0 font-headline-lg text-headline-lg text-text-muted motion-safe:animate-fade-up motion-reduce:opacity-100"
          style={{ animationDelay: "350ms" }}
        >
          Full-Stack Web Developer
        </h2>
        <p
          className="max-w-xl opacity-0 font-body-lg text-body-lg text-on-surface-variant motion-safe:animate-fade-up motion-reduce:opacity-100"
          style={{ animationDelay: "450ms" }}
        >
          I am Victory Nwankwo, a full-stack web developer with a backend
          focus, specializing in Node.js and TypeScript. I build reliable APIs,
          scalable applications, and database-driven systems, while using React
          to create interfaces that connect seamlessly with the backend.
        </p>
        <div
          className="mt-4 flex justify-center gap-4 opacity-0 motion-safe:animate-fade-up motion-reduce:opacity-100 lg:justify-start"
          style={{ animationDelay: "550ms" }}
        >
          <button
            className="cursor-pointer rounded-full bg-primary-container px-6 py-3 font-button-text text-button-text text-black transition hover:scale-105"
            type="button"
            onClick={() =>
              window.open(
                "https://wa.me/2349039563447?text=Hello%20Victory%2C%20I%27d%20like%20to%20discuss%20a%20project.",
                "_blank",
                "noopener,noreferrer",
              )
            }
          >
            Hire me
          </button>
          <button
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface-card text-on-surface transition hover:scale-105"
            type="button"
            aria-label="Open LinkedIn profile"
            onClick={() =>
              window.open(
                "https://www.linkedin.com/in/victory-nwankwo-64a7252a6?utm_source=share_via&utm_content=profile&utm_medium=member_android",
                "_blank",
                "noopener,noreferrer",
              )
            }
          >
            <LinkIcon className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface-card text-on-surface transition hover:scale-105"
            type="button"
            aria-label="Open code profile"
            onClick={() =>
              window.open(
                "https://github.com/victorynwankwo/",
                "_blank",
                "noopener,noreferrer",
              )
            }
          >
            <Code2 className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        className="mb-10 flex w-full justify-center self-center opacity-0 motion-safe:animate-fade-up motion-reduce:opacity-100 lg:mb-0 lg:w-1/2 lg:justify-end"
        style={{ animationDelay: "250ms" }}
      >
        <div className="relative h-72 w-72 overflow-hidden rounded-full border-4 border-border-subtle shadow-[0_0_40px_rgba(255,255,255,0.2)] md:h-80 md:w-80 lg:h-[400px] lg:w-[400px]">
          <img
            className="h-full w-full object-cover"
            alt="A professional portrait of Victory Nwankwo"
            src={portrait}
          />
        </div>
      </div>
    </section>
  );
}
