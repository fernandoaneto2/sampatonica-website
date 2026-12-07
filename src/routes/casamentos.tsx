import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl, landingSchema, shareImageMeta } from "@/lib/seo";
import { LandingPage, type LandingContent } from "@/components/site/landing-page";

const TITLE = "Bar para Casamentos e Celebrações em São Paulo | Sampatonica";
const DESCRIPTION =
  "Bar completo para casamentos e festas privadas em São Paulo: menu de drinks, equipe, insumos, mise en place, logística, montagem e execução do serviço.";

export const Route = createFileRoute("/casamentos")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/casamentos") },
      ...shareImageMeta,
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/casamentos") }],
    scripts: [landingSchema("/casamentos", TITLE, DESCRIPTION)],
  }),
  component: () => <LandingPage content={content} />,
});

const content: LandingContent = {
  solution: "casamentos",
  eyebrow: "Casamentos & celebrações",
  h1: "O bar do seu casamento tratado como operação, não como detalhe.",
  intro:
    "Bar completo para casamentos e festas privadas: menu, equipe, insumos, mise en place, logística, montagem e execução do serviço do começo ao fim da festa.",
  proof:
    "A Sampatonica leva aos casamentos o mesmo rigor de planejamento, bar e hospitality que aplica aos seus projetos de eventos.",
  listTitle: "O que entra no projeto",
  list: [
    "Menu de coquetéis desenhado com os noivos, incluindo opções sem álcool",
    "Equipe de bartenders e apoio dimensionada para o número de convidados",
    "Insumos, gelo, guarnições e utensílios de bar",
    "Cristaleria e material de serviço conforme o formato escolhido",
    "Mise en place, logística e montagem antecipada no espaço",
    "Operação durante a festa, com reposição e controle de fluxo",
  ],
  blocks: [
    {
      title: "Welcome drink",
      text: "Recepção com serviço rápido e bonito, calibrado para não formar fila enquanto os convidados chegam.",
    },
    {
      title: "Bar da festa",
      text: "Carta enxuta e bem executada, com tempos de preparo pensados para o pico da pista.",
    },
    {
      title: "Assessorias e produtoras",
      text: "Trabalhamos com cronograma, planta e briefing técnico, integrados ao restante da produção.",
    },
    {
      title: "Bebidas do cliente",
      text: "Quando as bebidas são fornecidas por você, cuidamos de serviço, equipe, insumos e material.",
    },
  ],
  closingTitle: "Sem estética genérica de casamento.",
  closingText:
    "O bar é desenhado a partir do espaço, do público e do tom da celebração — com o mesmo rigor de operação que aplicamos em projetos de marca. Você recebe um caminho claro de menu, equipe e logística antes de decidir.",
  defaultTipo: "Casamento",
};
