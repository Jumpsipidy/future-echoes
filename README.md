# AI Decision Mirror (`future-echoes`)

An interactive web prototype by **Elijas Damarodas** ([Jumpsipidy](https://jumpsipidy.online)) where you enter a decision you are weighing and see it reflected through three distinct lenses: **AI**, **human**, and **future consequence**.

**Live prototype:** [aidecisionmirrortool.vercel.app](https://aidecisionmirrortool.vercel.app) · **Experiments log:** [jumpsipidy.online/en/experiments](https://jumpsipidy.online/en/experiments/)

<a href="https://aidecisionmirrortool.vercel.app">
  <img src="./docs/preview.webp" alt="AI Decision Mirror prototype interface" width="100%" />
</a>

## What it explores

- Focused, single-prompt console input for framing difficult personal or technical decisions.
- Structured three-lens reflections powered by the **Vercel AI SDK** (`ai` + `@ai-sdk/groq`).
- Built openly with **AI-assisted engineering** (including **Claude**) for rapid architecture, copy, and UI prototyping.

## Tech stack

- **Framework:** [TanStack Start](https://tanstack.com/start) + React 19 + TypeScript
- **AI Layer:** Vercel AI SDK (`@ai-sdk/groq`, `@ai-sdk/openai-compatible`) + Zod
- **Styling & UI:** Tailwind CSS v4 + Radix UI primitives + Lucide icons
- **Tooling:** Vite + Bun / Node.js

## Local development

```bash
bun install   # or: npm install
bun run dev   # or: npm run dev
bun run build # or: npm run build
```

## Links

- **Live Prototype:** [aidecisionmirrortool.vercel.app](https://aidecisionmirrortool.vercel.app)
- **Website & Experiments:** [jumpsipidy.online](https://jumpsipidy.online) · [Experiments](https://jumpsipidy.online/en/experiments/)
- **Author:** [Elijas Damarodas (@Jumpsipidy)](https://github.com/Jumpsipidy)
