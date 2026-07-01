type Variant = "cyan" | "purple" | "magenta";

const VARIANTS: Record<
  Variant,
  { color: string; soft: string; border: string; glow: string; ring: string; tint: string }
> = {
  cyan: {
    color: "var(--neon-cyan)",
    soft: "oklch(0.85 0.18 200 / 0.15)",
    border: "oklch(0.85 0.18 200 / 0.4)",
    glow: "0 0 60px oklch(0.85 0.18 200 / 0.3), 0 30px 80px -30px oklch(0.85 0.18 200 / 0.5)",
    ring: "oklch(0.85 0.18 200 / 0.5)",
    tint: "radial-gradient(600px 200px at 50% -10%, oklch(0.85 0.18 200 / 0.18), transparent 70%)",
  },
  purple: {
    color: "var(--neon-purple)",
    soft: "oklch(0.7 0.25 300 / 0.18)",
    border: "oklch(0.7 0.25 300 / 0.4)",
    glow: "0 0 60px oklch(0.7 0.25 300 / 0.3), 0 30px 80px -30px oklch(0.7 0.25 300 / 0.5)",
    ring: "oklch(0.7 0.25 300 / 0.5)",
    tint: "radial-gradient(600px 200px at 50% -10%, oklch(0.7 0.25 300 / 0.2), transparent 70%)",
  },
  magenta: {
    color: "var(--neon-magenta)",
    soft: "oklch(0.72 0.28 340 / 0.18)",
    border: "oklch(0.72 0.28 340 / 0.45)",
    glow: "0 0 60px oklch(0.72 0.28 340 / 0.32), 0 30px 80px -30px oklch(0.72 0.28 340 / 0.55)",
    ring: "oklch(0.72 0.28 340 / 0.55)",
    tint: "radial-gradient(600px 200px at 50% -10%, oklch(0.72 0.28 340 / 0.22), transparent 70%)",
  },
};

export function PerspectiveCard({
  icon,
  title,
  subtitle,
  body,
  variant,
  delay = 0,
}: {
  icon: string;
  title: string;
  subtitle?: string;
  body: string;
  variant: Variant;
  delay?: number;
}) {
  const v = VARIANTS[variant];
  return (
    <article
      className="glass-panel-deep group relative flex flex-col gap-5 overflow-hidden p-7 opacity-0 animate-fade-in-up transition-all duration-500 hover:-translate-y-1.5"
      style={{
        animationDelay: `${delay}ms`,
        animationFillMode: "both",
        boxShadow: v.glow,
        borderColor: v.border,
      }}
    >
      {/* top color tint */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: v.tint }}
      />
      {/* top accent line */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 top-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${v.color}, transparent)`,
          opacity: 0.7,
        }}
      />

      <div className="relative flex items-center gap-4">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl animate-icon-float"
          style={{
            background: v.soft,
            border: `1px solid ${v.border}`,
            boxShadow: `inset 0 0 24px ${v.soft}, 0 0 20px ${v.soft}`,
          }}
          aria-hidden
        >
          {icon}
        </div>
        <div className="min-w-0">
          <h3
            className="text-lg font-semibold tracking-tight"
            style={{ color: v.color, textShadow: `0 0 24px ${v.ring}` }}
          >
            {title}
          </h3>
          {subtitle && (
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/50">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <p className="relative text-[15px] leading-relaxed text-foreground/85">{body}</p>
    </article>
  );
}
