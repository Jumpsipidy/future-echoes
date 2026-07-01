type Score = "Low" | "Medium" | "High";

const CONFIG: Record<Score, { label: string; color: string; glow: string; ring: string }> = {
  Low: {
    label: "Low AI Dependence",
    color: "oklch(0.82 0.19 145)",
    glow: "0 0 30px oklch(0.82 0.19 145 / 0.55), 0 0 60px oklch(0.82 0.19 145 / 0.25)",
    ring: "oklch(0.82 0.19 145 / 0.55)",
  },
  Medium: {
    label: "Medium AI Dependence",
    color: "oklch(0.85 0.18 75)",
    glow: "0 0 30px oklch(0.85 0.18 75 / 0.55), 0 0 60px oklch(0.85 0.18 75 / 0.25)",
    ring: "oklch(0.85 0.18 75 / 0.55)",
  },
  High: {
    label: "High AI Dependence",
    color: "oklch(0.72 0.24 25)",
    glow: "0 0 30px oklch(0.72 0.24 25 / 0.6), 0 0 60px oklch(0.72 0.24 25 / 0.3)",
    ring: "oklch(0.72 0.24 25 / 0.6)",
  },
};

export function ScoreBadge({ score }: { score: Score }) {
  const c = CONFIG[score];
  return (
    <div
      className="inline-flex items-center gap-2.5 rounded-full glass-panel px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] animate-fade-in-up"
      style={{ boxShadow: c.glow, borderColor: c.ring, color: c.color }}
    >
      <span className="relative inline-flex h-2 w-2">
        <span
          className="absolute inline-flex h-full w-full rounded-full opacity-70 animate-status-pulse"
          style={{ backgroundColor: c.color }}
        />
        <span
          className="relative inline-flex h-2 w-2 rounded-full"
          style={{ backgroundColor: c.color, boxShadow: `0 0 12px ${c.color}` }}
        />
      </span>
      <span className="text-foreground/60">Reflection Score</span>
      <span aria-hidden className="text-foreground/25">·</span>
      <span>{c.label}</span>
    </div>
  );
}
