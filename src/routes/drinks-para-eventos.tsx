import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl, landingSchema, shareImageMeta } from "@/lib/seo";
import { LandingPage, type LandingContent } from "@/components/site/landing-page";

const TITLE = "Drinks para Eventos em São Paulo | Coquetelaria e Bar | Sampatonica";
const DESCRIPTION =
  "Drinks para eventos em São Paulo: carta clássica e autoral, bartenders, insumos e operação completa. Coquetelaria para empresas, marcas, casamentos e festas.";

export const Route = createFileRoute("/drinks-para-eventos")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/drinks-para-eventos") },
      ...shareImageMeta,
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/drinks-para-eventos") }],
    scripts: [landingSchema("/drinks-para-eventos", TITLE, DESCRIPTION)],
  }),
  component: () => <LandingPage content={content} />,
});

const content: LandingContent = {
  eyebrow: "Drinks para eventos · São Paulo",
  h1: "Drinks para eventos que funcionam no volume e na festa.",
  intro:
    "A Sampatonica cria e serve drinks para eventos em São Paulo: da carta à equipe, dos insumos ao serviço no local. Coquetéis clássicos e autorais, com opções sem álcool no mesmo nível.",
  proof:
    "Experiência em projetos e eventos ligados a Fasano, Shopping Iguatemi, Hotel Emiliano, Fasano Boa Vista e Amazon Prime.",
  listTitle: "O que entra nos drinks do seu evento",
  list: [
    "Carta de drinks clássicos e autorais, desenhada para o seu público",
    "Coquetelaria sem álcool tratada como parte do menu",
    "Equipe de bartenders e apoio dimensionada pelo número de convidados",
    "Insumos, gelo, cristaleria e utensílios conforme o escopo acordado",
    "Montagem, serviço e desmontagem no local",
  ],
  blocks: [
    {
      title: "Carta pensada para o evento",
      text: "Escolhemos os drinks pelo público, pela duração e pelo clima da ocasião. Um happy hour pede uma carta diferente da de um casamento.",
    },
    {
      title: "Receitas que aguentam o volume",
      text: "Cada drink é padronizado para sair igual na primeira e na centésima taça, sem atrasar o serviço.",
    },
    {
      title: "Tempo de serviço sob controle",
      text: "Cartas mais enxutas e bem preparadas evitam fila no bar. Dimensionamos equipe e menu juntos.",
    },
    {
      title: "Escopo explícito",
      text: "Descrevemos de forma clara o que está incluído e o que não está na proposta, sem letra miúda.",
    },
  ],
  closingTitle: "Conte o que você está planejando.",
  closingText:
    "Envie data, local, número de convidados e formato do evento. Respondemos com uma direção de carta e de operação para o seu caso.",
};
