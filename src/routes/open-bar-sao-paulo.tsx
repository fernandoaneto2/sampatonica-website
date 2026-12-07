import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl, landingSchema, shareImageMeta } from "@/lib/seo";
import { LandingPage, type LandingContent } from "@/components/site/landing-page";

const TITLE = "Open Bar e Bartender para Eventos em São Paulo | Sampatonica";
const DESCRIPTION =
  "Open bar e bartenders para eventos em São Paulo. Carta de drinks, equipe, insumos e operação definidos em proposta clara, para empresas, marcas e celebrações.";

export const Route = createFileRoute("/open-bar-sao-paulo")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/open-bar-sao-paulo") },
      ...shareImageMeta,
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/open-bar-sao-paulo") }],
    scripts: [landingSchema("/open-bar-sao-paulo", TITLE, DESCRIPTION)],
  }),
  component: () => <LandingPage content={content} />,
});

const content: LandingContent = {
  eyebrow: "Open bar · Bartenders · São Paulo",
  h1: "Open bar e bartenders para eventos em São Paulo, com escopo claro.",
  intro:
    "Um bom open bar depende de carta, equipe e estoque bem dimensionados. A Sampatonica planeja o formato junto com você e descreve na proposta tudo o que está incluído.",
  proof:
    "Experiência em projetos e eventos ligados a Fasano, Shopping Iguatemi, Hotel Emiliano, Fasano Boa Vista e Amazon Prime.",
  listTitle: "O que definimos no seu open bar",
  list: [
    "Formato do serviço: bar fixo, estações ou serviço volante",
    "Carta de drinks e opções sem álcool",
    "Quantidade de bartenders e apoio para o número de convidados",
    "Insumos, gelo, cristaleria e utensílios",
    "Duração, horários e reposição durante o evento",
  ],
  blocks: [
    {
      title: "Equipe na medida",
      text: "Bartenders e apoio são dimensionados pelo público e pela duração, para o atendimento ficar fluido do início ao fim.",
    },
    {
      title: "Carta enxuta e bem executada",
      text: "Menos itens, preparados com critério, reduzem fila e mantêm a qualidade durante todo o evento.",
    },
    {
      title: "Bebidas por conta de quem",
      text: "Podemos cuidar dos destilados ou trabalhar com os fornecidos por você ou por uma marca. A proposta indica cada caso.",
    },
    {
      title: "Estimativa inicial no site",
      text: "No Crie seu Bar você monta uma primeira direção do evento e recebe uma estimativa inicial de investimento.",
    },
  ],
  closingTitle: "Receba uma proposta para o seu open bar.",
  closingText:
    "Envie data, local, número de convidados e duração. Retornamos com escopo claro e caminho de carta.",
  defaultTipo: "Bar & hospitality",
};
