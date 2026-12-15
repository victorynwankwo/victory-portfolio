import { useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { motion } from "motion/react";
import { profile } from "../../data/profile";
import { BentoSpotlightCard } from "../motion/BentoSpotlightCard";
import { MagneticWrapper } from "../motion/MagneticWrapper";
import { ParallaxLayer } from "../motion/ParallaxLayer";
import { Reveal } from "../Reveal";
import {
  buildGmailComposeUrl,
  validateContactField,
  type ContactErrors,
  type ContactFieldName,
  type ContactValues,
} from "./contactValidation";

const INITIAL_VALUES: ContactValues = { name: "", email: "", message: "" };

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [values, setValues] = useState<ContactValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactErrors>({});

  const baseId = useId();
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleChange = (field: ContactFieldName, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      const nextErr = validateContactField(field, nextValue);
      setErrors((prev) => ({ ...prev, [field]: nextErr || undefined }));
    }
  };

  const handleBlur = (field: ContactFieldName) => {
    if (!values[field]) return;
    const err = validateContactField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: err || undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: ContactErrors = {};
    (["name", "email", "message"] as ContactFieldName[]).forEach((field) => {
      const err = validateContactField(field, values[field]);
      if (err) nextErrors[field] = err;
    });

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    window.open(
      buildGmailComposeUrl(profile.email, values),
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
  };

  return (
    <Reveal className="lg:col-span-7" delay={140}>
      <ParallaxLayer className="h-full" offset={28}>
        <BentoSpotlightCard
          className="h-full p-7 md:p-9"
          spotlightColor="rgba(129, 140, 248, 0.16)"
          tilt={false}
        >
        {sent ? (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex h-full flex-col items-start justify-center gap-4 py-8"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/15 text-emerald-300">
              <Check className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-headline-lg text-2xl font-bold text-white">
              Thanks, your message is ready to go.
            </h3>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setValues(INITIAL_VALUES);
              }}
              className="mt-2 cursor-pointer rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 font-button-text text-sm text-white transition hover:bg-white/10"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor={`${baseId}-name`}
                  className="text-xs font-medium text-on-surface-variant"
                >
                  Name <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameRef}
                  id={`${baseId}-name`}
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  onBlur={() => handleBlur("name")}
                  aria-invalid={errors.name ? "true" : undefined}
                  aria-describedby={errors.name ? `${baseId}-name-err` : undefined}
                  placeholder="Your name"
                  className="min-h-[48px] rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base text-white placeholder:text-outline transition focus:border-cyan-400"
                />
                {errors.name && (
                  <span
                    id={`${baseId}-name-err`}
                    role="alert"
                    className="text-xs text-rose-400"
                  >
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor={`${baseId}-email`}
                  className="text-xs font-medium text-on-surface-variant"
                >
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={emailRef}
                  id={`${baseId}-email`}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  value={values.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  onBlur={() => handleBlur("email")}
                  aria-invalid={errors.email ? "true" : undefined}
                  aria-describedby={errors.email ? `${baseId}-email-err` : undefined}
                  placeholder="you@example.com"
                  className="min-h-[48px] rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base text-white placeholder:text-outline transition focus:border-cyan-400"
                />
                {errors.email && (
                  <span
                    id={`${baseId}-email-err`}
                    role="alert"
                    className="text-xs text-rose-400"
                  >
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor={`${baseId}-message`}
                className="text-xs font-medium text-on-surface-variant"
              >
                Message <span aria-hidden="true">*</span>
              </label>
              <textarea
                ref={messageRef}
                id={`${baseId}-message`}
                name="message"
                required
                rows={4}
                value={values.message}
                onChange={(e) => handleChange("message", e.target.value)}
                onBlur={() => handleBlur("message")}
                aria-invalid={errors.message ? "true" : undefined}
                aria-describedby={errors.message ? `${baseId}-msg-err` : undefined}
                placeholder="A few words about your project..."
                className="min-h-[132px] rounded-xl border border-white/10 bg-white/[0.04] p-4 text-base text-white placeholder:text-outline transition focus:border-cyan-400"
              />
              {errors.message && (
                <span
                  id={`${baseId}-msg-err`}
                  role="alert"
                  className="text-xs text-rose-400"
                >
                  {errors.message}
                </span>
              )}
            </div>

            <div className="pt-2">
              <MagneticWrapper className="w-full sm:w-auto">
                <button
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 px-8 py-3.5 font-button-text text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110 sm:w-auto"
                  type="submit"
                >
                  Send message
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </MagneticWrapper>
            </div>
          </form>
        )}
      </BentoSpotlightCard>
      </ParallaxLayer>
    </Reveal>
  );
}
