import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
};

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 text-center">
      <h2 className="font-headline-lg text-3xl font-bold tracking-tight text-white md:text-4xl">
        {title}
      </h2>
      <div className="mx-auto mt-3 h-0.5 w-14 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400" />
      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl font-body-md text-sm leading-relaxed text-on-surface-variant md:text-base">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
