import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl, landingSchema, shareImageMeta } from "@/lib/seo";
import { LandingPage, type LandingContent } from "@/components/site/landing-page";

const TITLE = "Bar para Eventos Corporativos em São Paulo | Sampatonica";
const DESCRIPTION =
  "Operação completa de bar para happy hours, confraternizações, lançamentos e festas de fim de ano em São Paulo. Equipe experiente, carta sob medida e execução confiável.";

export const Route = createFileRoute("/eventos-corporativos")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/eventos-corporativos") },
      ...shareImageMeta,
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/eventos-corporativos") }],
    scripts: [landingSchema("/eventos-corporativos", TITLE, DESCRIPTION)],
  }),
  component: () => <LandingPage content={content} />,
});

const content: LandingContent = {
  solution: "corporativo",
  eyebrow: "Eventos corporativos",
  h1: "Bar corporativo que funciona no horário de pico.",
  intro:
    "Happy hours, confraternizações, lançamentos, festas de fim de ano e encontros de clientes com operação completa de bar — do dimensionamento da equipe à última reposição.",
  proof: "Mais de uma década de projetos com a Diageo, incluindo festa de final de ano em São Paulo.",
  listTitle: "O que entra no projeto",
  list: [
    "Dimensionamento de equipe por número de convidados e tempo de evento",
    "Carta desenhada para o público e para o ritmo de atendimento",
    "Mise en place, insumos, gelo, utensílios e cristaleria conforme escopo",
    "Logística de chegada, montagem, operação e desmontagem",
    "Leitura de fluxo durante o evento, com ajuste de posto e reposição",
  ],
  blocks: [
    {
      title: "Happy hour",
      text: "Formato ágil, carta curta e bem executada, atendimento cordial e fila sob controle no primeiro pico.",
    },
    {
      title: "Confraternização",
      text: "Volume alto por várias horas seguidas: equipe reforçada, reposição planejada e consistência do primeiro ao último drink.",
    },
    {
      title: "Lançamento",
      text: "Bar como parte da narrativa do produto, com serviço alinhado ao roteiro do evento.",
    },
    {
      title: "Encontro de clientes",
      text: "Padrão de hospitalidade mais próximo do serviço de sala, com atenção individual ao convidado.",
    },
  ],
  closingTitle: "Um evento corporativo se avalia pelo que não deu problema.",
  closingText:
    "Fila curta, drink igual em qualquer horário, equipe presente sem ser invasiva, bar limpo até o fim. É esse tipo de resultado que planejamos antes de falar de receita.",
};
