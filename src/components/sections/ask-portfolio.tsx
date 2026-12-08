"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUp, Loader2 } from "lucide-react";
import { useMode } from "@/lib/mode";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

type Source = { n: number; title: string; href: string; score: number; snippet: string };
type Trace = {
  mode: "llm" | "retrieval-only";
  retrieval: { method: string; ms: number; corpus: number; kept: number };
  generation: { model: string; ms: number; inputTokens: number; outputTokens: number } | null;
  totalMs: number;
  costUsd: number | null;
  note?: string;
};
type Message =
  | { role: "user"; text: string }
  | { role: "assistant"; text: string; sources: Source[] }
  | { role: "error"; text: string };

const suggestions = {
  engineer: [
    "What has he built with RAG?",
    "How does he use human review in AI systems?",
    "What is UMRANY?",
    "Which industries has he worked in?",
  ],
  instructor: [
    "What does he teach?",
    "Which hackathons has he led?",
    "How many learners has he trained?",
    "What is his teaching approach?",
  ],
};

export function AskPortfolio() {
  const { mode } = useMode();
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [lastQuestion, setLastQuestion] = React.useState<string | null>(null);
  const [trace, setTrace] = React.useState<Trace | null>(null);
  const [sources, setSources] = React.useState<Source[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [input, setInput] = React.useState("");
  const listRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading]);

  async function ask(question: string) {
    const q = question.trim();
    if (!q || loading) return;
    setInput("");
    setLastQuestion(q);
    setTrace(null);
    setSources([]);
    setMessages((m) => [...m, { role: "user", text: q }]);
    setLoading(true);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, mode }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMessages((m) => [...m, { role: "error", text: data.error ?? "Something went wrong. Try again." }]);
        return;
      }
      setMessages((m) => [...m, { role: "assistant", text: data.answer, sources: data.sources ?? [] }]);
      setTrace(data.trace);
      setSources(data.sources ?? []);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "error", text: "Couldn't reach the server. Check your connection and try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="ask" className="scroll-mt-20 border-b border-line py-20 sm:py-24 dark:border-line-dark">
      <div className="container-page">
        <SectionHeading
          eyebrow="Ask my portfolio"
          title="Ask anything about my work"
          description="Answers come only from what's on this site, with sources. The panel beside the chat shows what happened behind each answer: what was retrieved, which model answered, how long it took, and what it cost."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          {/* Chat */}
          <div className="flex min-h-[460px] flex-col rounded-[24px] border border-line bg-surface dark:border-line-dark dark:bg-surface-dark">
            <div
              ref={listRef}
              aria-live="polite"
              className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6"
              style={{ maxHeight: 460 }}
            >
              {messages.length === 0 && (
                <div>
                  <p className="text-[15px] leading-relaxed text-ink-soft dark:text-ink-inverse/70">
                    Try one of these, or ask your own question.
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {suggestions[mode].map((s) => (
                      <li key={s}>
                        <button
                          type="button"
                          onClick={() => ask(s)}
                          className="rounded-full border border-line px-3.5 py-2 text-left text-[14px] text-ink transition-colors hover:border-primary-400 hover:text-primary-700 dark:border-line-dark dark:text-ink-inverse/85 dark:hover:text-primary-200"
                        >
                          {s}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {messages.map((m, i) => (
                <MessageBubble key={i} message={m} />
              ))}

              {loading && (
                <p className="flex items-center gap-2 text-[14px] text-ink-faint dark:text-ink-inverse/50">
                  <Loader2 size={15} className="animate-spin motion-reduce:animate-none" />
                  Searching the portfolio
                </p>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex items-center gap-2 border-t border-line p-3 dark:border-line-dark"
            >
              <label htmlFor="ask-input" className="sr-only">
                Your question
              </label>
              <input
                id="ask-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={400}
                placeholder="Ask about projects, experience, or teaching"
                autoComplete="off"
                className="min-w-0 flex-1 rounded-full bg-canvas-alt px-4 py-3 text-[15px] text-ink placeholder:text-ink-faint focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:bg-canvas-dark-alt dark:text-ink-inverse dark:placeholder:text-ink-inverse/40"
              />
              <button
                type="submit"
                disabled={loading || input.trim().length < 3}
                aria-label="Send question"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-primary-400 dark:text-canvas-dark dark:hover:bg-primary-300"
              >
                <ArrowUp size={18} />
              </button>
            </form>
          </div>

          {/* Under the hood */}
          <UnderTheHood question={lastQuestion} trace={trace} sources={sources} loading={loading} />
        </div>
      </div>
    </section>
  );
}

function MessageBubble({ message }: { message: Message }) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <p className="max-w-[85%] rounded-2xl rounded-br-md bg-primary-600 px-4 py-2.5 text-[15px] text-white dark:bg-primary-400 dark:text-canvas-dark">
          {message.text}
        </p>
      </div>
    );
  }
  if (message.role === "error") {
    return (
      <p role="alert" className="rounded-2xl border border-red-300 px-4 py-2.5 text-[14px] text-red-700 dark:border-red-400/40 dark:text-red-300">
        {message.text}
      </p>
    );
  }
  return (
    <div className="max-w-[92%] space-y-2 rounded-2xl rounded-bl-md bg-canvas-alt px-4 py-3 text-[15px] leading-relaxed text-ink dark:bg-canvas-dark-alt dark:text-ink-inverse/90">
      {message.text.split(/\n{2,}/).map((para, i) => (
        <p key={i}>
          <Cited text={para} sources={message.sources} />
        </p>
      ))}
    </div>
  );
}

/** Turns [1] markers into links to the cited page. Text is rendered as text, never HTML. */
function Cited({ text, sources }: { text: string; sources: Source[] }) {
  const parts = text.split(/(\[\d+\])/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[(\d+)\]$/);
        const src = m ? sources.find((s) => s.n === Number(m[1])) : undefined;
        if (!src) return <React.Fragment key={i}>{part}</React.Fragment>;
        return (
          <Link
            key={i}
            href={src.href}
            title={src.title}
            className="mx-0.5 inline-flex h-[18px] min-w-[18px] -translate-y-0.5 items-center justify-center rounded-full bg-primary-100 px-1 align-middle text-[11px] font-semibold text-primary-800 no-underline hover:bg-primary-200 dark:bg-primary-400/20 dark:text-primary-200"
          >
            {src.n}
          </Link>
        );
      })}
    </>
  );
}

function fmtMs(ms: number) {
  return ms < 1 ? "<1 ms" : ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(2)} s`;
}

function fmtCost(usd: number | null) {
  if (usd === null) return "unknown price";
  if (usd === 0) return "$0";
  return usd < 0.0001 ? "<$0.0001" : `$${usd.toFixed(4)}`;
}

function UnderTheHood({
  question,
  trace,
  sources,
  loading,
}: {
  question: string | null;
  trace: Trace | null;
  sources: Source[];
  loading: boolean;
}) {
  const steps: { title: string; rows: string[] }[] = [
    {
      title: "Question",
      rows: question ? [question.length > 90 ? `${question.slice(0, 87)}…` : question] : ["Waiting for a question"],
    },
    {
      title: "Retrieve",
      rows: trace
        ? [
            `${trace.retrieval.method} over ${trace.retrieval.corpus} passages`,
            `${trace.retrieval.kept} kept in ${fmtMs(trace.retrieval.ms)}`,
          ]
        : [loading ? "Searching" : "Keyword retrieval over this site's content"],
    },
    {
      title: "Generate",
      rows: trace
        ? trace.generation
          ? [
              trace.generation.model,
              `${trace.generation.inputTokens} in, ${trace.generation.outputTokens} out, ${fmtMs(trace.generation.ms)}`,
            ]
          : ["Skipped", trace.note ?? "Answer quotes the retrieved passages"]
        : [loading ? "Writing the answer" : "Grounded answer with citations"],
    },
    {
      title: "Answer",
      rows: trace
        ? [`${fmtMs(trace.totalMs)} end to end`, `Cost ${fmtCost(trace.costUsd)}`]
        : [loading ? "On its way" : "Total time and cost"],
    },
  ];
  const maxScore = Math.max(...sources.map((s) => s.score), 1);

  return (
    <aside
      aria-label="Under the hood"
      className="pipeline pipeline-vertical rounded-[24px] border border-line bg-surface p-5 sm:p-6 dark:border-line-dark dark:bg-surface-dark"
      data-running={loading ? "true" : "false"}
    >
      <h3 className="text-[16px] font-semibold text-ink dark:text-ink-inverse">Under the hood</h3>

      <ol className="mt-4">
        {steps.map((s, i) => {
          const done = Boolean(trace) || (i === 0 && Boolean(question));
          return (
            <li key={s.title}>
              <div className="flex gap-3">
                <span
                  className={cn(
                    "mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full transition-colors",
                    done ? "bg-primary-500 dark:bg-primary-300" : "bg-line dark:bg-line-dark"
                  )}
                  aria-hidden="true"
                />
                <div className="min-w-0 -translate-y-1">
                  <p className="text-[14px] font-medium text-ink dark:text-ink-inverse">{s.title}</p>
                  {s.rows.map((r) => (
                    <p key={r} className="break-words font-mono text-[12.5px] leading-relaxed text-ink-soft dark:text-ink-inverse/60">
                      {r}
                    </p>
                  ))}
                </div>
              </div>
              {i < steps.length - 1 && (
                <span aria-hidden="true" className="connector relative ml-[4.5px] block h-6 w-px">
                  <span className="connector-line absolute bg-line dark:bg-line-dark" />
                  <span className="packet absolute rounded-full bg-primary-500 dark:bg-primary-300" style={{ animationDelay: `${i * 0.35}s` }} />
                </span>
              )}
            </li>
          );
        })}
      </ol>

      {sources.length > 0 && (
        <div className="mt-6 border-t border-line pt-4 dark:border-line-dark">
          <p className="text-[14px] font-medium text-ink dark:text-ink-inverse">Retrieved passages</p>
          <ol className="mt-3 space-y-3">
            {sources.map((s) => (
              <li key={s.n} className="text-[13px]">
                <div className="flex items-baseline justify-between gap-3">
                  <Link href={s.href} className="font-medium text-ink hover:text-primary-700 dark:text-ink-inverse/90 dark:hover:text-primary-200">
                    {s.n}. {s.title}
                  </Link>
                  <span className="shrink-0 font-mono text-[12px] text-ink-faint dark:text-ink-inverse/45">{s.score.toFixed(2)}</span>
                </div>
                <span aria-hidden="true" className="mt-1.5 block h-1 rounded-full bg-canvas-alt dark:bg-canvas-dark-alt">
                  <span
                    className="block h-1 rounded-full bg-primary-400"
                    style={{ width: `${Math.max(8, (s.score / maxScore) * 100)}%` }}
                  />
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </aside>
  );
}
