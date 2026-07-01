
# AI Decision Mirror

Futuristic dark-mode reflection app: user enters a decision, gets 3 AI-generated perspectives + a dependence score.

## Backend
- Enable **Lovable Cloud** to provision `LOVABLE_API_KEY`.
- `src/lib/reflect.functions.ts` — `createServerFn` (POST) using AI SDK + Lovable AI Gateway helper.
  - Model: `google/gemini-3-flash-preview`.
  - Single call, `Output.object` with schema `{ ai, human, future, dependenceScore: "Low"|"Medium"|"High" }`.
  - System prompt enforces 2–5 sentences, consistent thoughtful tone.
  - Zod validation: non-empty, ≤500 chars.
  - Surface 429 / 402 with clear messages.

## Frontend
- `src/routes/index.tsx` — renders `DecisionMirror`, sets real head metadata (title, description, OG, Twitter).
- `src/routes/__root.tsx` — add Space Grotesk + Inter via `<link>`; update default title/description.
- `src/components/DecisionMirror.tsx` — form, loading, results state; "Try another decision" resets and smooth-scrolls to input.
- `src/components/PerspectiveCard.tsx` — glass card, per-variant neon glow (cyan / purple / magenta), icon, staggered fade-in-up.
- `src/components/ScoreBadge.tsx` — pill with green/amber/red glow.
- Loading: glowing pulsing orb + 3 skeleton glass cards.

## Design system (`src/styles.css`)
- Dark-only: background `oklch(0.12 0.03 265)`, near-white foreground.
- Neon tokens: `--neon-blue`, `--neon-purple`, `--neon-cyan`, `--neon-magenta`.
- Gradients: `--gradient-hero` (blue→purple radial), `--gradient-primary`.
- Glow shadow tokens per accent.
- `@utility glass-panel` — backdrop-blur, translucent bg, subtle border.
- Keyframes: `fade-in-up`, `pulse-glow`, `orb-spin`; stagger via delay utilities.
- Font families registered in `@theme` (Space Grotesk display, Inter body).

## Files
- `src/lib/ai-gateway.server.ts` (helper per gateway pattern)
- `src/lib/reflect.functions.ts`
- `src/components/DecisionMirror.tsx`
- `src/components/PerspectiveCard.tsx`
- `src/components/ScoreBadge.tsx`
- `src/routes/index.tsx` (replace placeholder)
- `src/routes/__root.tsx` (fonts + metadata)
- `src/styles.css` (tokens, glass, animations)

Ready to build on approval.
