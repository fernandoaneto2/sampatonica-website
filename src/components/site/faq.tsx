import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "./section-heading";

export const faqs = [
  {
    q: "Com quanta antecedência devo falar com vocês?",
    a: "A antecedência ideal depende da data, do porte e da complexidade do evento. Envie o briefing com a maior antecedência possível e avaliamos a viabilidade de cada data com franqueza, sem prometer o que não podemos entregar bem.",
  },
  {
    q: "A carta de drinks é personalizada?",
    a: "Sim. A carta é desenhada a partir do público, do objetivo do evento, do espaço e, quando existe, das marcas envolvidas no projeto. Também consideramos tempo de preparo e fluxo de atendimento, porque uma carta bonita que trava o bar não serve.",
  },
  {
    q: "Vocês atendem eventos fora de São Paulo?",
    a: "Nossa base é São Paulo. Projetos fora da cidade são avaliados caso a caso, de acordo com a logística e a disponibilidade para cada data. Envie o briefing e respondemos de forma objetiva.",
  },
  {
    q: "Há opções sem álcool?",
    a: "Sim. Trabalhamos coquetelaria sem álcool com o mesmo critério técnico da carta alcoólica — não como alternativa secundária, mas como parte do menu.",
  },
  {
    q: "O que está incluído no serviço?",
    a: "O escopo é definido no projeto e pode incluir carta, equipe, mise en place, insumos, gelo, utensílios, cristaleria, logística e operação no local. Como cada evento tem estrutura diferente, o que entra e o que não entra é sempre descrito de forma explícita na proposta.",
  },
  {
    q: "Vocês fazem drinks para eventos em São Paulo?",
    a: "Sim. Nossa base é São Paulo e criamos drinks para eventos corporativos, ativações de marca, casamentos, festas e celebrações privadas. A carta combina clássicos e drinks autorais, e inclui opções sem álcool.",
  },
  {
    q: "Vocês montam open bar e fornecem bartenders?",
    a: "Montamos o bar completo, com carta, bartenders, apoio e insumos. O formato de serviço, a duração e quem fornece os destilados são definidos junto com você, e a proposta descreve o que está incluído.",
  },
  {
    q: "Dá para ter gin tônica e outros clássicos na carta?",
    a: "A carta é desenhada para cada evento e pode incluir clássicos, como gin tônica, além de drinks autorais. Conte no briefing o que você imagina e indicamos o que funciona melhor para o público e o volume.",
  },
  {
    q: "Quantos bartenders preciso para o meu evento?",
    a: "Depende do número de convidados, da duração, do tamanho da carta e do formato do bar. Dimensionamos equipe e menu juntos para o serviço não formar fila.",
  },
  {
    q: "Quanto custa um bar para evento?",
    a: "O investimento varia com o número de convidados, a duração, o escopo e quem fornece as bebidas. Para uma primeira ideia, use o Crie seu Bar, que dá uma estimativa inicial. A proposta final descreve cada item.",
  },
  {
    q: "Como peço um orçamento?",
    a: "Preencha o formulário de proposta com data, local, público estimado e formato. Com esse contexto, a primeira resposta já vem com direção de operação e caminho de carta.",
  },
] as const;

export function Faq() {
  return (
    <section id="faq" className="section scroll-mt-24 bg-paper-deep">
      <div className="container-editorial grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
        <SectionHeading eyebrow="FAQ" title="Perguntas frequentes." />

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((item, i) => (
            <AccordionItem key={item.q} value={`item-${i}`} className="border-border/80">
              <AccordionTrigger className="py-7 text-left font-sans text-base font-medium hover:no-underline md:text-lg">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="max-w-2xl pb-7 text-sm leading-[1.75] text-muted-foreground md:text-base">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
