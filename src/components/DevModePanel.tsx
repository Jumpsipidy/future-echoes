import { useEffect, useState } from "react";
import { Cpu, X } from "lucide-react";
import { GROQ_MODELS, DEFAULT_MODEL } from "@/lib/reflect.functions";

const STORAGE_KEY = "adm.devmode.model";
const ENABLED_KEY = "adm.devmode.enabled";

export function useDevModel() {
  const [model, setModel] = useState<string>(DEFAULT_MODEL);
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setModel(stored);
  }, []);
  return model;
}

export function DevModePanel() {
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [model, setModel] = useState<string>(DEFAULT_MODEL);
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    setEnabled(localStorage.getItem(ENABLED_KEY) === "1");
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setModel(stored);
  }, []);

  // Secret unlock: triple-click the tiny dot
  const bumpUnlock = () => {
    const next = clicks + 1;
    setClicks(next);
    if (next >= 3) {
      localStorage.setItem(ENABLED_KEY, "1");
      setEnabled(true);
      setClicks(0);
      setOpen(true);
    }
    setTimeout(() => setClicks(0), 900);
  };

  const pick = (m: string) => {
    setModel(m);
    localStorage.setItem(STORAGE_KEY, m);
  };

  const disable = () => {
    localStorage.removeItem(ENABLED_KEY);
    localStorage.removeItem(STORAGE_KEY);
    setEnabled(false);
    setOpen(false);
    setModel(DEFAULT_MODEL);
  };

  return (
    <>
      {/* Hidden trigger — tiny corner dot, triple-click to unlock */}
      <button
        aria-label="dev"
        onClick={enabled ? () => setOpen((o) => !o) : bumpUnlock}
        className="fixed top-4 right-4 z-40 h-6 w-6 rounded-full flex items-center justify-center transition-all"
        style={{
          background: enabled ? "var(--gradient-primary)" : "oklch(1 0 0 / 0.04)",
          boxShadow: enabled
            ? "0 0 20px oklch(0.72 0.22 285 / 0.6)"
            : "inset 0 0 0 1px oklch(1 0 0 / 0.06)",
        }}
      >
        {enabled ? (
          <Cpu className="h-3 w-3 text-white" />
        ) : (
          <span className="h-1 w-1 rounded-full bg-foreground/25" />
        )}
      </button>

      {enabled && open && (
        <div className="fixed top-12 right-4 z-50 w-72 glass-panel-deep p-4 animate-fade-in">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Cpu className="h-3.5 w-3.5 text-[var(--neon-cyan)]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/80">
                Dev Mode
              </span>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-foreground/50 hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <label className="block text-[10px] uppercase tracking-widest text-foreground/50 mb-1.5">
            Groq model
          </label>
          <select
            value={model}
            onChange={(e) => pick(e.target.value)}
            className="w-full rounded-md bg-background/60 border border-white/10 px-2.5 py-2 font-mono text-xs text-foreground focus:outline-none focus:border-[var(--neon-cyan)]/50"
          >
            {GROQ_MODELS.map((m) => (
              <option key={m} value={m} className="bg-background">
                {m}
              </option>
            ))}
          </select>

          <p className="mt-3 text-[10px] leading-relaxed text-foreground/45">
            All Groq models here are free-tier. If one is rate-limited or retired, pick another.
          </p>

          <button
            onClick={disable}
            className="mt-3 w-full text-[10px] uppercase tracking-widest text-foreground/40 hover:text-foreground/70 transition"
          >
            Disable dev mode
          </button>
        </div>
      )}
    </>
  );
}
