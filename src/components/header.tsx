"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, FileDown } from "lucide-react";
import { siteConfig } from "@/content/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { ModeSwitch } from "@/components/mode-switch";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur dark:border-line-dark dark:bg-canvas-dark/85">
      <div className="container-page flex h-16 items-center justify-between">
        <Link
          href="/"
          className="font-display text-[15px] font-semibold tracking-tight text-ink dark:text-ink-inverse"
        >
          Abdullah Wagih
          <span className="ml-2 hidden text-[13px] font-normal text-ink-faint sm:inline">
            <span className="only-engineer">AI Engineer</span>
            <span className="only-instructor">AI Instructor</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-body text-[14px] font-medium text-ink-soft transition-colors hover:text-primary-600 dark:text-ink-inverse/75 dark:hover:text-primary-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ModeSwitch />
          <ThemeToggle />
          <CvLink className="rounded-full border border-line px-4 py-2 text-[13px] font-medium text-ink-soft transition-colors hover:border-primary-400 hover:text-primary-600 dark:border-line-dark dark:text-ink-inverse/75 dark:hover:text-primary-300" />
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink lg:hidden dark:border-line-dark dark:text-ink-inverse"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-line bg-canvas lg:hidden dark:border-line-dark dark:bg-canvas-dark"
          >
            <nav aria-label="Mobile" className="container-page flex flex-col gap-1 py-4">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-3 font-body text-[15px] font-medium text-ink-soft transition-colors hover:bg-canvas-alt hover:text-primary-600 dark:text-ink-inverse/80 dark:hover:bg-canvas-dark-alt"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 flex flex-col gap-3 border-t border-line pt-4 dark:border-line-dark">
                <div className="flex items-center justify-center gap-3">
                  <ModeSwitch />
                  <ThemeToggle />
                </div>
                <CvLink className="justify-center rounded-full border border-line px-4 py-3 text-[14px] font-medium text-ink-soft dark:border-line-dark dark:text-ink-inverse/80" />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/** Downloads the CV that matches the current mode (both rendered; CSS shows one). */
function CvLink({ className }: { className: string }) {
  return (
    <>
      <a
        href={siteConfig.cv.technical.href}
        download
        className={cn("only-engineer inline-flex items-center gap-1.5", className)}
      >
        <FileDown size={14} />
        Technical CV
      </a>
      <a
        href={siteConfig.cv.teaching.href}
        download
        className={cn("only-instructor inline-flex items-center gap-1.5", className)}
      >
        <FileDown size={14} />
        Teaching CV
      </a>
    </>
  );
}
