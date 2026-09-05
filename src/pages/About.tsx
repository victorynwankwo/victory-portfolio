import { UserRound } from "lucide-react";
import type { RefObject } from "react";
import { Reveal } from "../components/Reveal";

export function About({
  sectionRef,
}: {
  sectionRef: RefObject<HTMLElement | null>;
}) {
  return (
    <section className="py-section-gap" ref={sectionRef}>
      <div className="mb-stack-lg text-center">
        <h2 className="flex items-center justify-center gap-2 font-headline-lg text-headline-lg">
          <UserRound
            className="h-5 w-5 text-primary-container"
            aria-hidden="true"
          />{" "}
          About Me
        </h2>
        <div className="mx-auto mt-2 h-1 w-16 rounded bg-primary-container" />
      </div>
      <Reveal className="relative" delay={100}>
        <div className="relative overflow-hidden rounded-lg border border-border-subtle bg-surface-card p-8 md:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary-container opacity-5 blur-[100px]" />
          <h3 className="mb-2 font-headline-lg-mobile text-headline-lg-mobile">
            I&apos;m Victory Nwankwo
          </h3>
          <p className="mb-6 font-label-caps text-label-caps text-primary-container">
            Backend Developer | Node.js &amp; TypeScript Specialist
          </p>
          <div className="space-y-4 font-body-md text-body-md leading-relaxed text-on-surface-variant">
            <p>
              I am a passionate and results-driven Backend Developer with years
              of experience building and deploying complex web applications. My
              expertise lies in the Node.js ecosystem, including API design,
              database management, and performance optimization.
            </p>
            <p>
              I thrive on building reliable, scalable server-side architectures
              and collaborating across the full stack. I am committed to writing
              clean, maintainable code and ensuring seamless integration between
              frontend and backend systems to deliver exceptional user
              experiences.
            </p>
          </div>
          <button
            className="mt-8 cursor-pointer rounded-full border border-white bg-transparent px-6 py-3 font-button-text text-button-text text-white transition-colors hover:bg-white hover:text-black"
            type="button"
            onClick={() =>
              window.open(
                "https://docs.google.com/document/d/1IhG73TCc_EL_0jA2aQb7o7toWTlkbGGaMjYtE8ZpkZw/export?format=pdf",
                "_blank",
                "noopener,noreferrer",
              )
            }
          >
            Download CV
          </button>
        </div>
      </Reveal>
    </section>
  );
}
