type Score = "Low" | "Medium" | "High";

const CONFIG: Record<Score, { label: string; color: string; glow: string; ring: string }> = {
  Low: {
    label: "Low AI Dependence",
    color: "oklch(0.78 0.19 145)",
    glow: "0 0 24px oklch(0.78 0.19 145 / 0.55)",
    ring: "oklch(0.78 0.19 145 / 0.5)",
  },
  Medium: {
    label: "Medium AI Dependence",
    color: "oklch(0.82 0.18 75)",
    glow: "0 0 24px oklch(0.82 0.18 75 / 0.55)",
    ring: "oklch(0.82 0.18 75 / 0.5)",
  },
  High: {
    label: "High AI Dependence",
    color: "oklch(0.7 0.24 25)",
    glow: "0 0 26px oklch(0.7 0.24 25 / 0.6)",
    ring: "oklch(0.7 0.24 25 / 0.55)",
  },
};

export function ScoreBadge({ score }: { score: Score }) {
  const c = CONFIG[score];
  return (
    <div
      className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-widest glass-panel animate-fade-in-up"
      style={{ boxShadow: c.glow, borderColor: c.ring, color: c.color }}
    >
      <span
        className="inline-block h-2 w-2 rounded-full"
        style={{ backgroundColor: c.color, boxShadow: `0 0 10px ${c.color}` }}
      />
      Reflection Score · {c.label}
    </div>
  );
}
