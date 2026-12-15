import { motion } from "motion/react";

type FilterTabsProps<T extends string> = {
  items: readonly T[];
  selected: T;
  onSelect: (item: T) => void;
  layoutId: string;
  ariaLabel: string;
};

export function FilterTabs<T extends string>({
  items,
  selected,
  onSelect,
  layoutId,
  ariaLabel,
}: FilterTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="mb-9 flex flex-wrap items-center justify-center gap-2"
    >
      {items.map((item) => {
        const active = selected === item;
        return (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(item)}
            className={`relative cursor-pointer rounded-full px-4 py-2 font-button-text text-xs font-medium transition-colors sm:text-sm ${
              active
                ? "text-slate-950"
                : "border border-white/10 bg-white/[0.03] text-on-surface-variant hover:border-white/20 hover:text-white"
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-300 to-indigo-300"
              />
            )}
            <span className="relative z-10">{item}</span>
          </button>
        );
      })}
    </div>
  );
}
