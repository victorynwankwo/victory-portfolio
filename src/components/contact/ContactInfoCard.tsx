import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { profile } from "../../data/profile";
import { BentoSpotlightCard } from "../motion/BentoSpotlightCard";
import { ParallaxLayer } from "../motion/ParallaxLayer";
import { Reveal } from "../Reveal";

export function ContactInfoCard() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <Reveal className="lg:col-span-5" delay={60}>
      <ParallaxLayer className="h-full" offset={16}>
        <BentoSpotlightCard
          className="flex h-full flex-col justify-between p-7 md:p-9"
          spotlightColor="rgba(56, 189, 248, 0.16)"
        >
        <div>
          <h3 className="font-headline-lg text-2xl font-bold text-white">
            Start a conversation
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">
            Tell me a little about what you&apos;re building and I&apos;ll get
            back to you soon.
          </p>
        </div>

        <div className="mt-8 space-y-3">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <div className="min-w-0">
              <p className="text-xs text-text-muted">Email</p>
              <p className="truncate text-sm font-medium text-white">
                {profile.email}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2 text-xs text-white transition hover:border-cyan-400/40 hover:bg-white/10"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy
                </>
              )}
            </button>
          </div>

          <a
            href={profile.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm font-medium text-white transition hover:border-emerald-400/40 hover:bg-white/[0.07]"
          >
            <span>Message on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
          </a>
        </div>
      </BentoSpotlightCard>
      </ParallaxLayer>
    </Reveal>
  );
}
