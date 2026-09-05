import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

export function Footer() {
  return (
    <footer className="mt-section-gap w-full border-t border-border-subtle bg-surface-container-lowest py-stack-lg">
      <div className="mx-auto flex max-w-container-max flex-col items-center justify-between gap-stack-md px-margin-mobile lg:flex-row lg:px-gutter">
        <div className="text-2xl font-headline-lg text-on-surface md:text-headline-lg">
          VICTORY NWANKWO
        </div>
        <div className="font-label-caps text-label-caps text-text-muted">
          © {new Date().getFullYear()} VICTORY NWANKWO.
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          <button
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white bg-transparent p-0 text-white transition-colors hover:bg-white hover:text-black"
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white bg-transparent p-0 text-white transition-colors hover:bg-white hover:text-black"
            type="button"
            aria-label="Open GitHub"
            onClick={() =>
              window.open(
                "https://github.com/victorynwankwo",
                "_blank",
                "noopener,noreferrer",
              )
            }
          >
            <FaGithub className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white bg-transparent p-0 text-white transition-colors hover:bg-white hover:text-black"
            type="button"
            aria-label="Open LinkedIn"
            onClick={() =>
              window.open(
                "https://www.linkedin.com/in/victory-nwankwo-64a7252a6?utm_source=share_via&utm_content=profile&utm_medium=member_android",
                "_blank",
                "noopener,noreferrer",
              )
            }
          >
            <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white bg-transparent p-0 text-white transition-colors hover:bg-white hover:text-black"
            type="button"
            aria-label="Open X"
            onClick={() =>
              window.open(
                "https://x.com/Vortexvictory",
                "_blank",
                "noopener,noreferrer",
              )
            }
          >
            <FaXTwitter className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
