import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl, landingSchema, shareImageMeta } from "@/lib/seo";
import { LandingPage, type LandingContent } from "@/components/site/landing-page";

const TITLE = "Ativações de Marca com Coquetelaria em São Paulo | Sampatonica";
const DESCRIPTION =
  "Ativações de marca com bar, degustação e serviço no ponto de contato. Execução consistente em varejo, eventos e espaços parceiros em São Paulo.";

export const Route = createFileRoute("/ativacoes-de-marca")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/ativacoes-de-marca") },
      ...shareImageMeta,
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/ativacoes-de-marca") }],
    scripts: [landingSchema("/ativacoes-de-marca", TITLE, DESCRIPTION)],
  }),
  component: () => <LandingPage content={content} />,
});

const content: LandingContent = {
  solution: "ativacoes",
  eyebrow: "Ativações de marca",
  h1: "O produto na mão do consumidor, do jeito certo.",
  intro:
    "Experiências pensadas para colocar o produto na mão do consumidor com qualidade, narrativa e execução consistente no ponto de contato.",
  proof: "Ativações realizadas em Casa Santa Luzia e Empório Santa Maria.",
  listTitle: "O que entra no projeto",
  list: [
    "Definição do ritual de degustação e do argumento de marca no balcão",
    "Receitas replicáveis, pensadas para volume e tempo de preparo",
    "Equipe treinada no discurso do produto, não só na técnica",
    "Padronização entre dias, turnos e pontos diferentes",
    "Logística de insumos, reposição e controle de consumo",
  ],
  blocks: [
    {
      title: "Varejo e mercados",
      text: "Ativação em ambiente de compra, com abordagem discreta, higiene visível e serviço rápido.",
    },
    {
      title: "Eventos e feiras",
      text: "Alto fluxo, contato curto: cada convidado precisa sair com a percepção correta do produto.",
    },
    {
      title: "Espaços parceiros",
      text: "Serviço adequado ao padrão da casa, sem descaracterizar o espaço nem a marca.",
    },
    {
      title: "Séries de ativação",
      text: "Mesma experiência repetida em datas e locais diferentes, com o mesmo nível de execução.",
    },
  ],
  closingTitle: "Ativação boa é a que se repete igual.",
  closingText:
    "Consistência é o que separa uma boa ideia de um bom resultado. Trabalhamos para que o consumidor do último dia tenha a mesma experiência do primeiro.",
};
