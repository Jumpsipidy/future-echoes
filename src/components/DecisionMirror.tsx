import { useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { reflectOnDecision, type Reflection } from "@/lib/reflect.functions";
import { PerspectiveCard } from "./PerspectiveCard";
import { ScoreBadge } from "./ScoreBadge";
import { BackgroundBlobs } from "./BackgroundBlobs";
import { DevModePanel, useDevModel } from "./DevModePanel";
import { ArrowRight, RotateCcw, Sparkles, Terminal } from "lucide-react";

const MAX = 500;

export function DecisionMirror() {
  const reflect = useServerFn(reflectOnDecision);
  const model = useDevModel();
  const [decision, setDecision] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Reflection | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const topRef = useRef<HTMLDivElement | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = decision.trim();
    if (!value) {
      setError("Please enter a decision to reflect on.");
      return;
    }
    setError(null);
    setLoading(true);
    setResult(null);
    try {
      const data = await reflect({ data: { decision: value, model } });
      setResult(data);
      requestAnimationFrame(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
    setDecision("");
    requestAnimationFrame(() => {
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => inputRef.current?.focus(), 400);
    });
  };

  return (
    <div ref={topRef} className="relative">
      <DevModePanel />
      <BackgroundBlobs />
      <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center px-6 py-20 md:py-28">
        {/* Hero */}
        <header className="mb-16 flex flex-col items-center text-center md:mb-20">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.24em] text-foreground/70">
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--neon-cyan)] animate-status-pulse" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--neon-cyan)] shadow-[0_0_10px_var(--neon-cyan)]" />
            </span>
            AI Ethics Mirror · v1.0
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.02] tracking-tight">
            <span className="text-gradient-primary">AI Decision Mirror</span>
          </h1>
          <p className="mt-6 max-w-xl text-base md:text-lg text-foreground/65 leading-relaxed">
            Reflect on any decision through three lenses —{" "}
            <span className="text-foreground/90">AI, human, and future consequence.</span>
          </p>
        </header>

        {/* Command console input */}
        <form onSubmit={submit} className="w-full max-w-2xl">
          <label
            htmlFor="decision-input"
            className="mb-3 flex items-center justify-between px-1"
          >
            <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/80">
              <Terminal className="h-3.5 w-3.5 text-[var(--neon-cyan)]" />
              Enter your decision
            </span>
            <span className="text-[10px] uppercase tracking-widest text-foreground/40">
              Console · ready
            </span>
          </label>

          <div
            className="glass-panel-deep group relative overflow-hidden p-2 transition-all duration-500"
            style={{
              boxShadow:
                "0 0 0 1px oklch(1 0 0 / 0.06), 0 30px 80px -30px oklch(0.72 0.22 285 / 0.5), 0 0 80px -20px oklch(0.7 0.25 300 / 0.35)",
            }}
          >
            {/* subtle grid inside console */}
            <div className="pointer-events-none absolute inset-0 bg-grid-faint opacity-[0.35]" />
            <div className="pointer-events-none absolute -top-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-[var(--neon-cyan)]/60 to-transparent" />

            <div className="relative flex items-start gap-3 px-4 pt-4">
              <span
                aria-hidden
                className="mt-1.5 select-none font-mono text-sm text-[var(--neon-cyan)]/80"
              >
                &gt;
              </span>
              <textarea
                id="decision-input"
                ref={inputRef}
                value={decision}
                onChange={(e) => setDecision(e.target.value.slice(0, MAX))}
                placeholder="Should I use AI to write my college essay?"
                rows={4}
                disabled={loading}
                className="w-full resize-none bg-transparent font-mono text-[15px] leading-relaxed text-foreground placeholder:text-foreground/30 focus:outline-none disabled:opacity-60"
              />
            </div>

            <div className="relative mt-2 flex items-center justify-between gap-3 border-t border-white/5 px-4 py-3">
              <div className="flex items-center gap-2 text-[11px] text-foreground/50">
                <Sparkles className="h-3.5 w-3.5 text-[var(--neon-purple)]" />
                <span>Ask anything — AI will reflect it from 3 perspectives</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="hidden font-mono text-[11px] uppercase tracking-widest text-foreground/40 sm:inline">
                  {decision.length}/{MAX}
                </span>
                <button
                  type="submit"
                  disabled={loading || !decision.trim()}
                  className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:scale-[1.04] active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
                  style={{
                    background: "var(--gradient-primary)",
                    boxShadow:
                      "0 0 0 1px oklch(1 0 0 / 0.2) inset, 0 10px 40px -10px oklch(0.7 0.25 300 / 0.7), 0 0 30px oklch(0.72 0.22 285 / 0.5)",
                  }}
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full"
                  />
                  <span className="relative">{loading ? "Reflecting…" : "Reflect"}</span>
                  <ArrowRight className="relative h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
          {error && (
            <p className="mt-4 text-center text-sm text-[oklch(0.75_0.2_25)]">{error}</p>
          )}
        </form>

        {/* Loading */}
        {loading && (
          <section className="mt-20 flex w-full flex-col items-center gap-12 animate-fade-in">
            <LoadingOrb />
            <div className="grid w-full gap-6 md:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="glass-panel h-56 animate-pulse-glow"
                  style={{ animationDelay: `${i * 220}ms` }}
                />
              ))}
            </div>
          </section>
        )}

        {/* Results dashboard */}
        {result && !loading && (
          <section
            ref={resultsRef}
            className="mt-24 flex w-full scroll-mt-10 flex-col items-center gap-10 animate-fade-in"
          >
            <div className="flex w-full items-center gap-4">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/15" />
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-foreground/50">
                Reflection Dashboard
              </span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/15" />
            </div>

            <div className="flex flex-col items-center gap-3">
              <ScoreBadge score={result.dependenceScore} />
              <p className="max-w-sm text-center text-xs text-foreground/50">
                Indicates how much this decision relies on AI assistance
              </p>
            </div>

            <div className="grid w-full gap-6 md:grid-cols-3">
              <PerspectiveCard
                icon="🤖"
                title="AI Perspective"
                subtitle="Analytical · Technical"
                body={result.ai}
                variant="cyan"
                delay={0}
              />
              <PerspectiveCard
                icon="🧍"
                title="Human Perspective"
                subtitle="Warm · Grounded"
                body={result.human}
                variant="purple"
                delay={180}
              />
              <PerspectiveCard
                icon="⚠"
                title="Future Consequence"
                subtitle="Warning · Long-term"
                body={result.future}
                variant="magenta"
                delay={360}
              />
            </div>

            <button
              onClick={reset}
              className="group mt-4 inline-flex items-center gap-2 rounded-full glass-panel px-6 py-2.5 text-sm font-medium text-foreground/85 transition-all duration-300 hover:text-foreground hover:shadow-[0_0_40px_oklch(0.72_0.22_285/0.5)]"
            >
              <RotateCcw className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-180" />
              Try another decision
            </button>
          </section>
        )}

        <footer className="mt-32 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-foreground/35">
          Reflect · Reason · Reconsider
        </footer>
      </main>
    </div>
  );
}

function LoadingOrb() {
  return (
    <div className="relative flex h-28 w-28 items-center justify-center">
      <div
        className="absolute inset-0 rounded-full animate-pulse-glow"
        style={{ background: "var(--gradient-primary)", opacity: 0.85 }}
      />
      <div
        className="absolute inset-2 rounded-full animate-orb-spin"
        style={{
          background:
            "conic-gradient(from 0deg, transparent, var(--neon-cyan), transparent, var(--neon-magenta), transparent)",
          filter: "blur(8px)",
        }}
      />
      <div className="relative h-12 w-12 rounded-full bg-background/80 backdrop-blur" />
    </div>
  );
}
