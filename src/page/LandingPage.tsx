import { useRef } from "react";
import { About } from "../pages/About.tsx";
import { Contact } from "../pages/Contact.tsx";
import { Footer } from "../pages/Footer.tsx";
import { Header, type SectionRefs } from "../pages/Header.tsx";
import { Hero } from "../pages/Hero.tsx";
import { Projects } from "../pages/Projects.tsx";
import { Skills } from "../pages/Skills.tsx";

export function LandingPage() {
  const sectionRefs: SectionRefs = {
    top: useRef<HTMLElement>(null),
    work: useRef<HTMLElement>(null),
    skills: useRef<HTMLElement>(null),
    about: useRef<HTMLElement>(null),
    contact: useRef<HTMLElement>(null),
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-body-md text-on-surface antialiased">
      <Header sectionRefs={sectionRefs} />
      <main className="mx-auto max-w-container-max px-margin-mobile pt-24 md:px-gutter">
        <Hero sectionRef={sectionRefs.top} />
        <About sectionRef={sectionRefs.about} />
        <Skills sectionRef={sectionRefs.skills} />
        <Projects sectionRef={sectionRefs.work} />
        <Contact sectionRef={sectionRefs.contact} />
      </main>
      <Footer />
    </div>
  );
}
