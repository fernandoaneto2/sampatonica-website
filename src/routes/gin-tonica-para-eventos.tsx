import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl, landingSchema, shareImageMeta } from "@/lib/seo";
import { LandingPage, type LandingContent } from "@/components/site/landing-page";

const TITLE = "Gin Tônica e Drinks com Tônica para Eventos em São Paulo | Sampatonica";
const DESCRIPTION =
  "Gin tônica e drinks com tônica para eventos em São Paulo: carta, bartenders, insumos e operação. Coquetelaria para empresas, casamentos e festas.";

export const Route = createFileRoute("/gin-tonica-para-eventos")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/gin-tonica-para-eventos") },
      ...shareImageMeta,
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/gin-tonica-para-eventos") }],
    scripts: [landingSchema("/gin-tonica-para-eventos", TITLE, DESCRIPTION)],
  }),
  component: () => <LandingPage content={content} />,
});

const content: LandingContent = {
  eyebrow: "Gin tônica · Drinks com tônica · São Paulo",
  h1: "Gin tônica e drinks com tônica para o seu evento.",
  intro:
    "O gin tônica é um clássico que combina com muitos eventos: leve, aromático e fácil de servir em volume. A Sampatonica desenha a carta, a equipe e a operação para ele funcionar bem no seu.",
  proof:
    "Experiência em projetos e eventos ligados a Fasano, Shopping Iguatemi, Hotel Emiliano, Fasano Boa Vista e Amazon Prime.",
  listTitle: "Como entra no seu evento",
  list: [
    "Gin tônica clássico e variações com ervas, frutas e cítricos",
    "Outros drinks com tônica na mesma carta",
    "Opção sem álcool com a mesma atenção de preparo",
    "Gelo, cristaleria, guarnições e insumos conforme o escopo",
    "Equipe de bartenders para servir sem fila",
  ],
  blocks: [
    {
      title: "Receita com proporção correta",
      text: "Gin, tônica, gelo e guarnição na medida certa, padronizados para sair igual do começo ao fim do evento.",
    },
    {
      title: "Variações para o seu público",
      text: "Podemos propor versões mais cítricas, herbais ou frutadas, de acordo com o clima da ocasião.",
    },
    {
      title: "Serviço ágil",
      text: "Preparos pensados para o volume, para o bar acompanhar o ritmo da festa sem formar fila.",
    },
    {
      title: "Combina com outros formatos",
      text: "Pode ser a carta principal ou parte de um bar completo, com outros clássicos e drinks autorais.",
    },
  ],
  closingTitle: "Quer gin tônica no seu evento?",
  closingText:
    "Conte a data, o local e o número de convidados. Respondemos com uma direção de carta para o seu caso.",
};
