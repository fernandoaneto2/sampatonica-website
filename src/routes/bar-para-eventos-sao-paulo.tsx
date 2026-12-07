import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl, landingSchema, shareImageMeta } from "@/lib/seo";
import { LandingPage, type LandingContent } from "@/components/site/landing-page";

const TITLE = "Bar para Eventos em São Paulo | Open Bar e Coquetelaria | Sampatonica";
const DESCRIPTION =
  "Bar sob medida para eventos em São Paulo: carta de drinks, equipe, insumos, logística e operação. Coquetelaria boutique para empresas, marcas e celebrações.";

export const Route = createFileRoute("/bar-para-eventos-sao-paulo")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/bar-para-eventos-sao-paulo") },
      ...shareImageMeta,
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/bar-para-eventos-sao-paulo") }],
    scripts: [landingSchema("/bar-para-eventos-sao-paulo", TITLE, DESCRIPTION)],
  }),
  component: () => <LandingPage content={content} />,
});

const content: LandingContent = {
  solution: "hospitality",
  eyebrow: "Bar sob medida · São Paulo",
  h1: "Um bar montado para o seu público, o seu espaço e a sua marca.",
  intro:
    "Carta de drinks, equipe, mise en place, insumos, logística e serviço adaptados ao público, ao espaço e à identidade do projeto — em São Paulo e região.",
  proof:
    "Experiência em projetos e eventos ligados a Fasano, Shopping Iguatemi, Hotel Emiliano, Fasano Boa Vista e Amazon Prime.",
  listTitle: "O que definimos junto",
  list: [
    "Formato de bar: ilha central, balcão, estações ou serviço volante",
    "Carta por ocasião, clima, duração e perfil de consumo",
    "Equipe por posto: bar, apoio, reposição e circulação",
    "Insumos, gelo, cristaleria e utensílios conforme escopo acordado",
    "Planta, acesso, energia, água e tempo de montagem no local",
  ],
  blocks: [
    {
      title: "Leitura do espaço",
      text: "A posição do bar decide o fluxo da festa. Avaliamos planta e circulação antes de definir estrutura.",
    },
    {
      title: "Carta com critério",
      text: "Bons ingredientes, proporção correta e receitas que se mantêm iguais no volume do evento.",
    },
    {
      title: "Sem álcool no mesmo nível",
      text: "Coquetelaria sem álcool tratada como parte do menu, com o mesmo cuidado técnico.",
    },
    {
      title: "Operação transparente",
      text: "Escopo descrito de forma explícita: o que está incluído e o que não está, sem letra miúda.",
    },
  ],
  closingTitle: "Atendimento próximo. Execução profissional.",
  closingText:
    "Cada projeto é planejado de forma próxima, com equipe experiente e escopo claro para que o bar funcione bem do início ao fim.",
};
