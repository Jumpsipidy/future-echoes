import { createFileRoute } from "@tanstack/react-router";
import { DecisionMirror } from "@/components/DecisionMirror";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Decision Mirror — Reflect on decisions with AI, human, and future perspectives" },
      {
        name: "description",
        content:
          "Enter a decision and see how AI, humans, and the future would respond. An interactive AI ethics mirror.",
      },
      { property: "og:title", content: "AI Decision Mirror" },
      {
        property: "og:description",
        content: "See how AI, humans, and the future respond to any decision you're weighing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <DecisionMirror />;
}
