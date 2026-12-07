import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl, landingSchema, shareImageMeta } from "@/lib/seo";
import { LandingPage, type LandingContent } from "@/components/site/landing-page";

const TITLE = "Masterclasses e Treinamentos de Coquetelaria | Sampatonica";
const DESCRIPTION =
  "Masterclasses de destilados e coquetelaria para times, clientes e trade. Conteúdo, demonstração e serviço com condução técnica e envolvente em São Paulo.";

export const Route = createFileRoute("/masterclasses")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/masterclasses") },
      ...shareImageMeta,
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/masterclasses") }],
    scripts: [landingSchema("/masterclasses", TITLE, DESCRIPTION)],
  }),
  component: () => <LandingPage content={content} />,
});

const content: LandingContent = {
  solution: "masterclass",
  eyebrow: "Masterclasses & treinamentos",
  h1: "Conteúdo que se sustenta na taça e na explicação.",
  intro:
    "Conteúdo, demonstração e serviço para apresentar categorias, marcas e rituais de consumo de forma envolvente e tecnicamente correta.",
  proof: "Masterclasses conduzidas em projetos para a Diageo ao longo de mais de uma década.",
  listTitle: "O que entra no projeto",
  list: [
    "Roteiro de condução ajustado ao repertório do público",
    "Seleção de amostras, comparativos e ordem de degustação",
    "Demonstração de técnica com execução ao vivo",
    "Material de apoio e estrutura de bar para a sessão",
    "Tempo controlado, para caber na agenda sem perder conteúdo",
  ],
  blocks: [
    {
      title: "Times internos",
      text: "Formação para equipes comerciais e de marketing entenderem categoria, ocasião e argumento de venda.",
    },
    {
      title: "Trade e canal",
      text: "Sessões voltadas a bartenders, garçons e donos de operação, com foco em execução no ponto de venda.",
    },
    {
      title: "Clientes e convidados",
      text: "Formato de experiência: aprende-se algo real e se bebe bem, sem virar aula longa.",
    },
    {
      title: "Integração de equipe",
      text: "Masterclass como atividade de time, com preparo em duplas e degustação guiada.",
    },
  ],
  closingTitle: "Sem improviso na parte técnica.",
  closingText:
    "Categoria, processo produtivo, diluição, gelo, proporção e ordem de degustação mudam a percepção do produto. Quem conduz precisa saber por quê — e saber explicar em linguagem simples.",
};
