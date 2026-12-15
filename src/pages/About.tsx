import { ArrowDownToLine } from "lucide-react";
import { BentoSpotlightCard } from "../components/motion/BentoSpotlightCard";
import { FadeCycleText } from "../components/motion/FadeCycleText";
import { MagneticWrapper } from "../components/motion/MagneticWrapper";
import { ParallaxLayer } from "../components/motion/ParallaxLayer";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { profile } from "../data/profile";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-section-gap">
      <SectionHeading title="About Me" />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        <ParallaxLayer className="lg:col-span-2 lg:row-span-2" offset={16}>
          <Reveal className="h-full" delay={60}>
            <BentoSpotlightCard
              className="h-full p-8 md:p-10"
              spotlightColor="rgba(56, 189, 248, 0.14)"
            >
              <div className="flex h-full flex-col justify-between gap-8">
                <div>
                  <p className="text-sm font-medium text-cyan-300">
                    {profile.role}
                  </p>
                  <h3 className="mt-2 font-headline-lg text-2xl font-bold text-white md:text-3xl">
                    I&apos;m{" "}
                    <FadeCycleText
                      items={profile.aboutRoles}
                      className="bg-gradient-to-r from-cyan-300 to-indigo-300 bg-clip-text text-transparent"
                    />
                  </h3>
                  <div className="mt-5 space-y-4 font-body-md text-base leading-relaxed text-on-surface-variant">
                    <p>
                      I am a Full-Stack Software Engineer and AI Automation
                      Expert focused on building dependable backend systems,
                      scalable APIs, and intelligent workflow automations. I
                      work extensively with Node.js, TypeScript, Python,
                      PostgreSQL, and MongoDB, and build automated pipelines in
                      n8n that connect AI models and business tools.
                    </p>
                    <p>
                      On the frontend, I pair those backend architectures with
                      fast, clean React interfaces so every layer of the
                      product works smoothly from end to end.
                    </p>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <MagneticWrapper>
                    <a
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 font-button-text text-sm font-semibold text-white transition hover:border-cyan-300/60 hover:bg-white hover:text-slate-950"
                      href={profile.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                      Download CV
                    </a>
                  </MagneticWrapper>
                </div>
              </div>
            </BentoSpotlightCard>
          </Reveal>
        </ParallaxLayer>

        <ParallaxLayer offset={28}>
          <Reveal className="h-full" delay={130}>
            <BentoSpotlightCard
              className="h-full p-6"
              spotlightColor="rgba(52, 211, 153, 0.16)"
            >
              <h4 className="font-headline-lg text-lg font-semibold text-white">
                Software Engineering &amp; APIs
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-on-surface-variant">
                Full-stack applications in Node.js, TypeScript, Python, and
                React with REST APIs, real-time Socket.io, JWT auth, and
                Paystack payments.
              </p>
            </BentoSpotlightCard>
          </Reveal>
        </ParallaxLayer>

        <ParallaxLayer offset={38}>
          <Reveal className="h-full" delay={200}>
            <BentoSpotlightCard
              className="h-full p-6"
              spotlightColor="rgba(129, 140, 248, 0.16)"
            >
              <h4 className="font-headline-lg text-lg font-semibold text-white">
                AI &amp; Workflow Automation
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-on-surface-variant">
                Building automated n8n pipelines, AI-assisted document and data
                processing, and PostgreSQL / MongoDB integrations that remove
                manual bottlenecks.
              </p>
            </BentoSpotlightCard>
          </Reveal>
        </ParallaxLayer>
      </div>
    </section>
  );
}
