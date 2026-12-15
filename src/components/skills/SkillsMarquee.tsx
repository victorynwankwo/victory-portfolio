import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { SiNodedotjs } from "react-icons/si";
import { skills } from "../../data/skills";
import { Reveal } from "../Reveal";
import { skillIcons } from "./skillIcons";

export function SkillsMarquee() {
  const [running, setRunning] = useState(true);
  const items = [...skills, ...skills];

  return (
    <Reveal delay={60} className="mb-9">
      <div className="glass-panel relative overflow-hidden rounded-2xl p-4">
        <div className="mb-3 flex items-center justify-between gap-4 px-2">
          <span className="text-xs font-medium text-text-muted">Core stack</span>
          <button
            type="button"
            onClick={() => setRunning((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-xs text-white transition hover:border-cyan-400/50 hover:bg-white/10"
          >
            {running ? (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                Play
              </>
            )}
          </button>
        </div>

        <div
          className="marquee-viewport overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
          }}
        >
          <div
            className="marquee-track gap-3 py-1"
            data-running={running ? "true" : "false"}
          >
            {items.map((skill, idx) => {
              const Icon = skillIcons[skill.name] ?? SiNodedotjs;
              return (
                <div
                  key={`${skill.name}-${idx}`}
                  aria-hidden={idx >= skills.length ? "true" : undefined}
                  className="inline-flex shrink-0 items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-white transition hover:border-white/25 hover:bg-white/[0.08]"
                >
                  <Icon
                    className="h-4 w-4"
                    style={{ color: skill.accent }}
                    aria-hidden="true"
                  />
                  <span className="font-medium">{skill.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
