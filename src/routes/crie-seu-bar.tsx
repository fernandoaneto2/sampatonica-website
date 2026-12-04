import { createFileRoute } from "@tanstack/react-router";
import { BarBuilder } from "@/components/site/bar-builder";
import { absoluteUrl, landingSchema, shareImageMeta } from "@/lib/seo";

const TITLE = "Crie seu Bar | Sampatonica";
const DESCRIPTION =
  "Monte uma primeira direção para o seu evento e receba uma estimativa inicial de investimento para a operação de bar Sampatonica.";

export const Route = createFileRoute("/crie-seu-bar")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/crie-seu-bar") },
      ...shareImageMeta,
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/crie-seu-bar") }],
    scripts: [landingSchema("/crie-seu-bar", "Crie seu Bar", DESCRIPTION)],
  }),
  component: CrieSeuBar,
});

function CrieSeuBar() {
  return (
    <div className="min-h-svh bg-ink text-ink-foreground">
      <BarBuilder autoStart />
    </div>
  );
}
