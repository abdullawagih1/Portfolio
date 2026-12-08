"use client";

import { useMode, type Mode } from "@/lib/mode";
import { cn } from "@/lib/utils";

const options: { value: Mode; label: string; hint: string }[] = [
  { value: "engineer", label: "Engineer", hint: "Projects, architecture and engineering experience" },
  { value: "instructor", label: "Instructor", hint: "Teaching, curricula and hackathons" },
];

/** Segmented control that switches the whole site between the two audiences. */
export function ModeSwitch({ className }: { className?: string }) {
  const { mode, setMode } = useMode();

  return (
    <div
      role="group"
      aria-label="View the portfolio as"
      className={cn(
        "inline-flex rounded-full border border-line bg-canvas-alt p-0.5 dark:border-line-dark dark:bg-canvas-dark-alt",
        className
      )}
    >
      {options.map((o) => {
        const active = mode === o.value;
        return (
          <button
            key={o.value}
            type="button"
            title={o.hint}
            aria-pressed={active}
            onClick={() => setMode(o.value)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors",
              active
                ? "bg-primary-600 text-white shadow-sm dark:bg-primary-400 dark:text-canvas-dark"
                : "text-ink-soft hover:text-ink dark:text-ink-inverse/65 dark:hover:text-ink-inverse"
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
