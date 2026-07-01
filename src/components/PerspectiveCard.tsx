type Variant = "cyan" | "purple" | "magenta";

const VARIANTS: Record<Variant, { color: string; glow: string; border: string }> = {
  cyan: {
    color: "var(--neon-cyan)",
    glow: "0 0 60px oklch(0.85 0.18 200 / 0.35)",
    border: "oklch(0.85 0.18 200 / 0.35)",
  },
  purple: {
    color: "var(--neon-purple)",
    glow: "0 0 60px oklch(0.7 0.25 300 / 0.35)",
    border: "oklch(0.7 0.25 300 / 0.35)",
  },
  magenta: {
    color: "var(--neon-magenta)",
    glow: "0 0 60px oklch(0.72 0.28 340 / 0.35)",
    border: "oklch(0.72 0.28 340 / 0.35)",
  },
};

export function PerspectiveCard({
  icon,
  title,
  body,
  variant,
  delay = 0,
}: {
  icon: string;
  title: string;
  body: string;
  variant: Variant;
  delay?: number;
}) {
  const v = VARIANTS[variant];
  return (
    <article
      className="glass-panel p-6 md:p-7 flex flex-col gap-4 animate-fade-in-up opacity-0 transition-transform duration-300 hover:-translate-y-1"
      style={{
        animationDelay: `${delay}ms`,
        animationFillMode: "both",
        boxShadow: v.glow,
        borderColor: v.border,
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl text-2xl"
          style={{
            background: "oklch(1 0 0 / 0.05)",
            border: `1px solid ${v.border}`,
            boxShadow: `inset 0 0 20px ${v.border}`,
          }}
          aria-hidden
        >
          {icon}
        </div>
        <h3
          className="text-lg font-semibold tracking-tight"
          style={{ color: v.color, textShadow: `0 0 20px ${v.border}` }}
        >
          {title}
        </h3>
      </div>
      <p className="text-sm md:text-[15px] leading-relaxed text-foreground/85">{body}</p>
    </article>
  );
}
