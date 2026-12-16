import {
  AmbientBackground,
  ScrollProgressBar,
} from "../components/AmbientBackground";
import { About } from "../pages/About.tsx";
import { Contact } from "../pages/Contact.tsx";
import { Header } from "../pages/Header.tsx";
import { Hero } from "../pages/Hero.tsx";
import { Projects } from "../pages/Projects.tsx";
import { Skills } from "../pages/Skills.tsx";

export function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip font-body-md text-on-surface antialiased">
      <ScrollProgressBar />
      <AmbientBackground />
      <Header />
      <main className="relative z-10 mx-auto max-w-container-max px-margin-mobile pb-20 pt-28 sm:pt-32 md:px-gutter">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}
