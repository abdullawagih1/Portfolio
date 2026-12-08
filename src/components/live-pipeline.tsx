"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMode } from "@/lib/mode";
import { pipelines } from "@/content/pipeline";
import { cn } from "@/lib/utils";

const STEP_MS = 3400;

/**
 * The hero's signature element: a running pipeline. Packets travel between
 * stages and the highlighted stage advances on its own until the visitor
 * picks one. Built as an accessible tab list (arrow keys move between stages).
 */
export function LivePipeline() {
  const { mode } = useMode();
  const stages = pipelines[mode];
  const reduceMotion = useReducedMotion();
  const [active, setActive] = React.useState(0);
  const [auto, setAuto] = React.useState(true);
  const [inView, setInView] = React.useState(true);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  // Restart the tour whenever the audience mode changes.
  React.useEffect(() => {
    setActive(0);
    setAuto(true);
  }, [mode]);

  // Only animate while the pipeline is on screen.
  React.useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    if (!auto || reduceMotion || !inView) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % stages.length), STEP_MS);
    return () => window.clearInterval(t);
  }, [auto, reduceMotion, inView, stages.length]);

  const choose = (i: number) => {
    setActive(i);
    setAuto(false);
  };

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const last = stages.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = i === last ? 0 : i + 1;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = i === 0 ? last : i - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    choose(next);
    tabRefs.current[next]?.focus();
  };

  const stage = stages[active];
  const panelId = `pipeline-panel-${mode}`;

  return (
    <div
      ref={rootRef}
      className="pipeline relative rounded-[28px] border border-line bg-surface/70 p-4 backdrop-blur-sm sm:p-6 dark:border-line-dark dark:bg-surface-dark/60"
      data-running={auto && !reduceMotion && inView ? "true" : "false"}
    >
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 px-1">
        <p className="text-[14px] font-medium text-ink dark:text-ink-inverse">
          {mode === "engineer" ? "How my AI systems are built" : "How my courses are built"}
        </p>
        <p className="text-[13px] text-ink-faint dark:text-ink-inverse/50">
          {auto && !reduceMotion ? "Running. Pick a stage to stop and explore." : "Pick a stage to explore."}
        </p>
      </div>

      <div
        role="tablist"
        aria-label={mode === "engineer" ? "AI system pipeline stages" : "Course pipeline stages"}
        className="flex flex-col lg:flex-row lg:items-stretch"
      >
        {stages.map((s, i) => {
          const isActive = i === active;
          const isDone = i < active;
          return (
            <React.Fragment key={`${mode}-${s.id}`}>
              <button
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`pipeline-tab-${mode}-${s.id}`}
                aria-selected={isActive}
                aria-controls={panelId}
                tabIndex={isActive ? 0 : -1}
                onClick={() => choose(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "group relative flex flex-1 items-start gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors duration-300 lg:flex-col lg:gap-2 lg:px-4 lg:py-4",
                  isActive
                    ? "border-primary-400 bg-primary-50 dark:border-primary-400/70 dark:bg-primary-400/10"
                    : "border-line hover:border-primary-300 dark:border-line-dark dark:hover:border-primary-400/40"
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold transition-colors duration-300",
                    isActive
                      ? "bg-primary-600 text-white dark:bg-primary-400 dark:text-canvas-dark"
                      : isDone
                        ? "bg-primary-100 text-primary-700 dark:bg-primary-400/20 dark:text-primary-200"
                        : "bg-canvas-alt text-ink-soft dark:bg-canvas-dark-alt dark:text-ink-inverse/60"
                  )}
                >
                  {i + 1}
                </span>
                <span className="min-w-0">
                  <span className="block text-[16px] font-semibold leading-tight text-ink dark:text-ink-inverse">
                    {s.title}
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-ink-soft dark:text-ink-inverse/60">
                    {s.short}
                  </span>
                </span>
              </button>

              {i < stages.length - 1 && (
                <span aria-hidden="true" className="connector relative mx-auto h-5 w-px lg:mx-0 lg:h-auto lg:w-8 lg:self-center">
                  <span className="connector-line absolute bg-line dark:bg-line-dark" />
                  <span
                    className="packet absolute rounded-full bg-primary-500 dark:bg-primary-300"
                    style={{ animationDelay: `${i * 0.5}s` }}
                  />
                </span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={panelId}
        aria-labelledby={`pipeline-tab-${mode}-${stage.id}`}
        aria-live="polite"
        className="mt-5 min-h-[132px] rounded-2xl bg-canvas-alt/70 px-5 py-4 sm:min-h-[104px] dark:bg-canvas-dark-alt/70"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${mode}-${stage.id}`}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -6 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="grid gap-4 md:grid-cols-[1fr_auto] md:items-start md:gap-10"
          >
            <p className="max-w-[62ch] text-[15px] leading-relaxed text-ink-soft dark:text-ink-inverse/75">
              {stage.detail}
            </p>
            <div className="md:max-w-[300px]">
              <p className="text-[13px] text-ink-faint dark:text-ink-inverse/50">{stage.linksLabel}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {stage.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link
                      href={l.href}
                      className="inline-flex rounded-full border border-line px-3 py-1 text-[13px] font-medium text-ink transition-colors hover:border-primary-400 hover:text-primary-700 dark:border-line-dark dark:text-ink-inverse/85 dark:hover:text-primary-200"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
