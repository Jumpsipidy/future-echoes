import { useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { reflectOnDecision, type Reflection } from "@/lib/reflect.functions";
import { PerspectiveCard } from "./PerspectiveCard";
import { ScoreBadge } from "./ScoreBadge";

const MAX = 500;

export function DecisionMirror() {
  const reflect = useServerFn(reflectOnDecision);
  const [decision, setDecision] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Reflection | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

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
      const data = await reflect({ data: { decision: value } });
      setResult(data);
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
      inputRef.current?.focus();
      inputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  };

  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center px-5 py-16 md:py-24">
      {/* Hero */}
      <header className="mb-10 flex flex-col items-center text-center">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full glass-panel px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-foreground/70">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--neon-cyan)] shadow-[0_0_10px_var(--neon-cyan)]" />
          AI ethics mirror
        </span>
        <h1 className="font-display text-4xl md:text-6xl font-bold leading-[1.05]">
          <span className="text-gradient-primary">AI Decision Mirror</span>
        </h1>
        <p className="mt-4 max-w-xl text-sm md:text-base text-foreground/70">
          Enter a decision and see how AI, humans, and the future respond.
        </p>
      </header>

      {/* Input */}
      <form onSubmit={submit} className="w-full max-w-2xl">
        <div
          className="glass-panel p-2 transition-shadow"
          style={{ boxShadow: "0 0 60px oklch(0.72 0.22 285 / 0.2)" }}
        >
          <textarea
            ref={inputRef}
            value={decision}
            onChange={(e) => setDecision(e.target.value.slice(0, MAX))}
            placeholder="Type your decision here… (e.g. Should I use AI to do my homework?)"
            rows={4}
            disabled={loading}
            className="w-full resize-none rounded-lg bg-transparent p-4 text-[15px] leading-relaxed text-foreground placeholder:text-foreground/40 focus:outline-none disabled:opacity-60"
          />
          <div className="flex items-center justify-between gap-3 border-t border-white/5 px-3 py-2">
            <span className="text-[11px] uppercase tracking-widest text-foreground/40">
              {decision.length}/{MAX}
            </span>
            <button
              type="submit"
              disabled={loading || !decision.trim()}
              className="group relative inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
              style={{
                background: "var(--gradient-primary)",
                boxShadow: "0 0 30px oklch(0.7 0.25 300 / 0.6)",
              }}
            >
              {loading ? "Reflecting…" : "Reflect"}
              <span aria-hidden>→</span>
            </button>
          </div>
        </div>
        {error && (
          <p className="mt-3 text-center text-sm text-[oklch(0.75_0.2_25)]">{error}</p>
        )}
      </form>

      {/* Loading */}
      {loading && (
        <section className="mt-14 flex w-full flex-col items-center gap-10">
          <LoadingOrb />
          <div className="grid w-full gap-5 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="glass-panel h-52 animate-pulse-glow"
                style={{ animationDelay: `${i * 200}ms` }}
              />
            ))}
          </div>
        </section>
      )}

      {/* Results */}
      {result && !loading && (
        <section className="mt-14 flex w-full flex-col items-center gap-8">
          <ScoreBadge score={result.dependenceScore} />
          <div className="grid w-full gap-5 md:grid-cols-3">
            <PerspectiveCard
              icon="🤖"
              title="AI Perspective"
              body={result.ai}
              variant="cyan"
              delay={0}
            />
            <PerspectiveCard
              icon="🧍"
              title="Human Perspective"
              body={result.human}
              variant="purple"
              delay={150}
            />
            <PerspectiveCard
              icon="⚠"
              title="Future Consequence"
              body={result.future}
              variant="magenta"
              delay={300}
            />
          </div>
          <button
            onClick={reset}
            className="mt-4 inline-flex items-center gap-2 rounded-full glass-panel px-5 py-2 text-sm font-medium text-foreground/85 transition-all hover:text-foreground hover:shadow-[0_0_30px_oklch(0.72_0.22_285/0.4)]"
          >
            <span aria-hidden>↻</span> Try another decision
          </button>
        </section>
      )}

      <footer className="mt-24 text-center text-xs text-foreground/40">
        Reflect · Reason · Reconsider
      </footer>
    </main>
  );
}

function LoadingOrb() {
  return (
    <div className="relative flex h-24 w-24 items-center justify-center">
      <div
        className="absolute inset-0 rounded-full animate-pulse-glow"
        style={{ background: "var(--gradient-primary)", opacity: 0.85 }}
      />
      <div
        className="absolute inset-2 rounded-full animate-orb-spin"
        style={{
          background:
            "conic-gradient(from 0deg, transparent, var(--neon-cyan), transparent, var(--neon-magenta), transparent)",
          filter: "blur(6px)",
        }}
      />
      <div className="relative h-10 w-10 rounded-full bg-background/80 backdrop-blur" />
    </div>
  );
}
