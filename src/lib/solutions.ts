import svcCorporativo from "@/assets/svc-corporativo.jpg";
import svcAtivacoes from "@/assets/svc-ativacoes.jpg";
import svcMasterclass from "@/assets/svc-masterclass.jpg";
import svcCasamentos from "@/assets/svc-casamentos.jpg";
import svcHospitality from "@/assets/svc-hospitality.jpg";
import svcLocacao from "@/assets/svc-locacao.jpg";

export type SolutionSlug =
  | "corporativo"
  | "ativacoes"
  | "masterclass"
  | "casamentos"
  | "hospitality"
  | "locacao";

export type Solution = {
  slug: SolutionSlug;
  to:
    | "/eventos-corporativos"
    | "/ativacoes-de-marca"
    | "/masterclasses"
    | "/casamentos"
    | "/bar-para-eventos-sao-paulo"
    | "/locacao-copos-material-bar";
  title: string;
  text: string;
  image: string;
  /** object-position nos cards 4:3 do celular */
  focus: string;
  eyebrow: string;
  summary: string;
  highlights: readonly string[];
  cta: string;
};

export const solutions: readonly Solution[] = [
  {
    slug: "corporativo",
    to: "/eventos-corporativos",
    title: "Eventos Corporativos",
    text: "Happy hours, confraternizações e encontros de relacionamento.",
    image: svcCorporativo,
    focus: "50% 42%",
    eyebrow: "Eventos corporativos",
    summary:
      "Happy hours, confraternizações, lançamentos e encontros de clientes com operação completa de bar, do dimensionamento da equipe à última reposição.",
    highlights: [
      "Equipe dimensionada por convidados e duração",
      "Carta desenhada para o público e o ritmo do evento",
      "Insumos, gelo, utensílios e cristaleria conforme escopo",
      "Montagem, operação e desmontagem",
    ],
    cta: "Solicitar proposta",
  },
  {
    slug: "ativacoes",
    to: "/ativacoes-de-marca",
    title: "Ativações de Marca",
    text: "Experiências de produto, cocktails autorais e ações de PDV.",
    image: svcAtivacoes,
    focus: "50% 50%",
    eyebrow: "Ativações de marca",
    summary:
      "Experiências pensadas para colocar o produto na mão do consumidor, com qualidade, narrativa e execução consistente no ponto de contato.",
    highlights: [
      "Ritual de degustação e argumento de marca no balcão",
      "Receitas replicáveis, pensadas para volume",
      "Equipe treinada no discurso do produto",
      "Mesma experiência entre dias, turnos e pontos",
    ],
    cta: "Solicitar proposta",
  },
  {
    slug: "masterclass",
    to: "/masterclasses",
    title: "Masterclasses & Experiências",
    text: "Treinamentos, tastings e workshops conduzidos.",
    image: svcMasterclass,
    focus: "50% 40%",
    eyebrow: "Masterclasses & treinamentos",
    summary:
      "Conteúdo, demonstração e serviço para apresentar categorias, marcas e rituais de consumo de forma envolvente e tecnicamente correta.",
    highlights: [
      "Roteiro ajustado ao repertório do público",
      "Amostras, comparativos e ordem de degustação",
      "Demonstração de técnica ao vivo",
      "Estrutura de bar e material de apoio",
    ],
    cta: "Solicitar proposta",
  },
  {
    slug: "casamentos",
    to: "/casamentos",
    title: "Casamentos",
    text: "Bar completo para casamentos e celebrações privadas.",
    image: svcCasamentos,
    focus: "50% 78%",
    eyebrow: "Casamentos & celebrações",
    summary:
      "Bar completo para casamentos e festas privadas: menu, equipe, insumos, logística, montagem e execução do começo ao fim da festa.",
    highlights: [
      "Menu de coquetéis desenhado com os noivos",
      "Equipe de bartenders e apoio para o número de convidados",
      "Opções sem álcool e welcome drink",
      "Montagem antecipada e operação durante a festa",
    ],
    cta: "Solicitar proposta",
  },
  {
    slug: "hospitality",
    to: "/bar-para-eventos-sao-paulo",
    title: "Bar & Hospitality",
    text: "Carta, equipe, insumos, montagem e serviço sob medida.",
    image: svcHospitality,
    focus: "50% 45%",
    eyebrow: "Bar sob medida · São Paulo",
    summary:
      "Carta de drinks, equipe, mise en place, insumos, logística e serviço adaptados ao público, ao espaço e à identidade do projeto.",
    highlights: [
      "Formato de bar: ilha, balcão, estações ou serviço volante",
      "Carta por ocasião, clima e duração",
      "Equipe por posto: bar, apoio e reposição",
      "Planta, acesso, energia e tempo de montagem",
    ],
    cta: "Solicitar proposta",
  },
  {
    slug: "locacao",
    to: "/locacao-copos-material-bar",
    title: "Locação de Copos & Material de Bar",
    text: "Taças, copos, utensílios e equipamentos para eventos.",
    image: svcLocacao,
    focus: "50% 40%",
    eyebrow: "Locação de copos & material de bar",
    summary:
      "Locação de taças, copos, utensílios e equipamentos de bar, disponível também quando você não precisa da operação completa.",
    highlights: [
      "Taças e copos para coquetéis, vinho e espumante",
      "Shakers, mixing glass, coadores e dosadores",
      "Equipamentos de apoio para o bar",
      "Indicação de quantidade por convidado",
    ],
    cta: "Consultar locação",
  },
];

export const howItWorks = [
  { n: "01", title: "Conversa inicial", text: "Entendemos suas necessidades e o tipo de evento." },
  {
    n: "02",
    title: "Proposta sob medida",
    text: "Apresentamos a solução ideal com todos os detalhes.",
  },
  { n: "03", title: "Planejamento", text: "Alinhamos menu, equipe, logística e cronograma." },
  { n: "04", title: "Execução", text: "Cuidamos de tudo no dia do evento." },
] as const;

export function solutionBySlug(slug: SolutionSlug): Solution {
  const found = solutions.find((s) => s.slug === slug);
  if (!found) throw new Error(`Solução desconhecida: ${slug}`);
  return found;
}
