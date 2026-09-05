import { useState } from "react";
import type { FormEvent, RefObject } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { Reveal } from "../components/Reveal";

export function Contact({
  sectionRef,
}: {
  sectionRef: RefObject<HTMLElement | null>;
}) {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const nextErrors: Record<string, string> = {};

    if (name.length < 2) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.length < 10) {
      nextErrors.message = "Please add at least 10 characters.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=victorynwankwo162@gmail.com&su=${subject}&body=${body}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
  };
  return (
    <section className="py-section-gap" ref={sectionRef}>
      <div className="mb-stack-lg text-center">
        <h2 className="flex items-center justify-center gap-2 font-headline-lg text-headline-lg">
          <Mail className="h-5 w-5 text-primary-container" aria-hidden="true" />{" "}
          Get In Touch
        </h2>
        <div className="mx-auto mt-2 h-1 w-16 rounded bg-primary-container" />
      </div>
      <Reveal className="mx-auto max-w-xl" delay={100}>
        <div className="rounded-lg border border-border-subtle bg-surface-card p-8 md:p-12">
          <p className="mb-6 leading-relaxed text-on-surface-variant">
            Tell me a little about what you&apos;re building and I&apos;ll get
            back to you soon.
          </p>
          {sent ? (
            <p className="text-primary-container">
              Thanks, your message is ready to go.
            </p>
          ) : (
            <form className="flex flex-col gap-6" onSubmit={submit}>
              <label className="flex flex-col gap-2 font-label-caps text-label-caps uppercase text-on-surface-variant">
                Name
                <input
                  className="rounded border border-border-subtle bg-surface-container-lowest p-3 text-white outline-none transition focus:border-primary-container"
                  required
                  name="name"
                  placeholder="Your name"
                />
                {errors.name && (
                  <span className="text-xs normal-case text-red-400">
                    {errors.name}
                  </span>
                )}
              </label>
              <label className="flex flex-col gap-2 font-label-caps text-label-caps uppercase text-on-surface-variant">
                Email
                <input
                  className="rounded border border-border-subtle bg-surface-container-lowest p-3 text-white outline-none transition focus:border-primary-container"
                  required
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <span className="text-xs normal-case text-red-400">
                    {errors.email}
                  </span>
                )}
              </label>
              <label className="flex flex-col gap-2 font-label-caps text-label-caps uppercase text-on-surface-variant">
                Message
                <textarea
                  className="h-32 rounded border border-border-subtle bg-surface-container-lowest p-3 text-white outline-none transition focus:border-primary-container"
                  required
                  name="message"
                  placeholder="A few words about your project..."
                />
                {errors.message && (
                  <span className="text-xs normal-case text-red-400">
                    {errors.message}
                  </span>
                )}
              </label>
              <button
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded bg-primary-container py-4 font-button-text text-button-text text-black transition hover:scale-[1.02]"
                type="submit"
              >
                Send message
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}
