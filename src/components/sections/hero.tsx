"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FileDown, MessageSquareText } from "lucide-react";
import { siteConfig } from "@/content/site";
import { LivePipeline } from "@/components/live-pipeline";

/**
 * Both audiences' copy is rendered; CSS shows the one that matches
 * <html data-mode>, so a shared ?mode=instructor link never flashes the
 * wrong headline.
 */
const copy = {
  engineer: {
    headline: "I build AI systems that hold up in production.",
    body: "LLM, RAG, and agent platforms for construction, healthcare, and logistics clients in Egypt and Saudi Arabia, designed with retrieval, evaluation, and human review from the first day.",
    secondary: { label: "See the work", href: "/work" },
    cv: siteConfig.cv.technical,
  },
  instructor: {
    headline: "I teach AI the way I build it: one working system at a time.",
    body: `${siteConfig.learnersTrained} learners across DEPI, Instant Software Solutions, and AMIT Learning, taught through hands-on labs, real capstone projects, and the hackathons I design and mentor.`,
    secondary: { label: "See my teaching", href: "/teaching" },
    cv: siteConfig.cv.teaching,
  },
} as const;

const headlineClass =
  "max-w-[18ch] font-display text-[38px] font-semibold leading-[1.06] tracking-[-0.02em] text-ink sm:text-[54px] lg:text-[64px] dark:text-ink-inverse";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section className="relative overflow-hidden border-b border-line dark:border-line-dark">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:48px_48px] [mask-image:radial-gradient(ellipse_70%_55%_at_30%_0%,black,transparent)]"
        aria-hidden="true"
      />
      <div className="container-page relative pb-16 pt-14 sm:pb-20 sm:pt-20">
        {(["engineer", "instructor"] as const).map((m) => {
          const c = copy[m];
          return (
            <div key={m} className={m === "engineer" ? "only-engineer" : "only-instructor"}>
              {/* One real <h1> for crawlers; the other mode's headline is exposed as a level-1 heading only to assistive tech while it is visible. */}
              {m === "engineer" ? (
                <motion.h1 {...fade(0)} className={headlineClass}>
                  {c.headline}
                </motion.h1>
              ) : (
                <motion.p {...fade(0)} role="heading" aria-level={1} className={headlineClass}>
                  {c.headline}
                </motion.p>
              )}
              <motion.p
                {...fade(0.12)}
                className="mt-6 max-w-[60ch] text-[17px] leading-relaxed text-ink-soft sm:text-[18px] dark:text-ink-inverse/75"
              >
                {c.body}
              </motion.p>

              <motion.div {...fade(0.2)} className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#ask"
                  className="inline-flex items-center gap-2 rounded-full bg-primary-600 px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-primary-700 dark:bg-primary-400 dark:text-canvas-dark dark:hover:bg-primary-300"
                >
                  <MessageSquareText size={16} />
                  Ask my portfolio
                </a>
                <Link
                  href={c.secondary.href}
                  className="inline-flex items-center rounded-full border border-line px-5 py-3 text-[15px] font-medium text-ink transition-colors hover:border-primary-400 dark:border-line-dark dark:text-ink-inverse"
                >
                  {c.secondary.label}
                </Link>
                <a
                  href={c.cv.href}
                  download
                  className="inline-flex items-center gap-1.5 px-2 py-3 text-[15px] font-medium text-ink-soft underline decoration-line underline-offset-4 transition-colors hover:text-primary-600 dark:text-ink-inverse/70 dark:decoration-line-dark dark:hover:text-primary-300"
                >
                  <FileDown size={15} />
                  {c.cv.label}
                </a>
              </motion.div>
            </div>
          );
        })}

        <motion.div {...fade(0.3)} className="mt-12 sm:mt-14">
          <LivePipeline />
        </motion.div>
      </div>
    </section>
  );
}
