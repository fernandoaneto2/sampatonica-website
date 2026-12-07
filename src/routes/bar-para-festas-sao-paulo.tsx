import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl, landingSchema, shareImageMeta } from "@/lib/seo";
import { LandingPage, type LandingContent } from "@/components/site/landing-page";

const TITLE = "Bar para Festas e Eventos em São Paulo | Drinks e Bartenders | Sampatonica";
const DESCRIPTION =
  "Bar para festas e eventos em São Paulo: aniversários, confraternizações, formaturas e celebrações privadas. Drinks, bartenders e operação completa.";

export const Route = createFileRoute("/bar-para-festas-sao-paulo")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/bar-para-festas-sao-paulo") },
      ...shareImageMeta,
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/bar-para-festas-sao-paulo") }],
    scripts: [landingSchema("/bar-para-festas-sao-paulo", TITLE, DESCRIPTION)],
  }),
  component: () => <LandingPage content={content} />,
});

const content: LandingContent = {
  eyebrow: "Festas e eventos · São Paulo",
  h1: "Bar para festas e eventos em São Paulo, do aniversário à confraternização.",
  intro:
    "Montamos o bar da sua festa com carta de drinks, bartenders, insumos e logística. Para celebrações privadas, confraternizações, formaturas e encontros em São Paulo e região.",
  proof:
    "Experiência em projetos e eventos ligados a Fasano, Shopping Iguatemi, Hotel Emiliano, Fasano Boa Vista e Amazon Prime.",
  listTitle: "Para quais festas e eventos",
  list: [
    "Aniversários e celebrações privadas",
    "Confraternizações de empresa e fim de ano",
    "Formaturas e encontros",
    "Casamentos e festas de noivado",
    "Eventos em casas, salões, rooftops e espaços corporativos",
  ],
  blocks: [
    {
      title: "O bar certo para o espaço",
      text: "Avaliamos planta, acesso e circulação para posicionar o bar onde ele ajuda a festa, não onde atrapalha o fluxo.",
    },
    {
      title: "Carta para a ocasião",
      text: "Do drink de boas-vindas ao último brinde, a carta acompanha o ritmo da festa e o perfil dos convidados.",
    },
    {
      title: "Equipe que cuida do serviço",
      text: "Bartenders e apoio cuidam do preparo, da reposição e do atendimento, para você aproveitar a própria festa.",
    },
    {
      title: "Sem surpresa no orçamento",
      text: "Você recebe uma proposta com escopo descrito, ou pode fazer uma estimativa inicial no Crie seu Bar.",
    },
  ],
  closingTitle: "Vamos montar o bar da sua festa.",
  closingText:
    "Conte a data, o local e o número de convidados. A primeira resposta já vem com uma direção de carta e de operação.",
  defaultTipo: "Celebração privada",
};
