import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ProposalSection } from "@/components/site/proposal-section";
import { Reveal } from "@/components/site/reveal";
import {
  MaskReveal,
  Parallax,
  ProgressRail,
  useHeroMedia,
  useHeroOverlay,
  useHeroText,
} from "@/components/site/scroll-motion";
import { Faq, faqs } from "@/components/site/faq";
import { BarBuilderTeaser } from "@/components/site/bar-builder";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { absoluteUrl, faqSchema, shareImageMeta } from "@/lib/seo";

import heroImg from "@/assets/hero-bartender.jpg";
import svcCorporativo from "@/assets/svc-corporativo.jpg";
import svcAtivacoes from "@/assets/svc-ativacoes.jpg";
import svcMasterclass from "@/assets/svc-masterclass.jpg";
import svcCasamentos from "@/assets/svc-casamentos.jpg";
import svcHospitality from "@/assets/svc-hospitality.jpg";
import svcLocacao from "@/assets/svc-locacao.jpg";
import workDiageo from "@/assets/work-diageo.jpg";
import workActivation from "@/assets/work-activation.jpg";
import workWedding from "@/assets/work-wedding.jpg";
import diageoBand from "@/assets/diageo-approved.png";

const TITLE = "Sampatonica | Drinks, Bar e Coquetelaria para Eventos em São Paulo";
const DESCRIPTION =
  "Drinks, bar e coquetelaria para eventos em São Paulo: eventos corporativos, ativações de marca, masterclasses, casamentos, festas e locação de copos e material.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/") },
      ...shareImageMeta,
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/") }],
    scripts: [faqSchema(faqs)],
  }),
  component: Home,
});

const clients = [
  "Diageo",
  "Fasano",
  "Iguatemi",
  "Hotel Emiliano",
  "Amazon Prime",
  "Casa Santa Luzia",
  "Empório Santa Maria",
];

const services = [
  {
    title: "Eventos Corporativos",
    text: "Happy hours, confraternizações e encontros de relacionamento.",
    image: svcCorporativo,
    focus: "50% 42%",
    to: "/eventos-corporativos",
  },
  {
    title: "Ativações de Marca",
    text: "Experiências de produto, cocktails autorais e ações de PDV.",
    image: svcAtivacoes,
    focus: "50% 50%",
    to: "/ativacoes-de-marca",
  },
  {
    title: "Masterclasses & Experiências",
    text: "Treinamentos, tastings e workshops conduzidos.",
    image: svcMasterclass,
    focus: "50% 40%",
    to: "/masterclasses",
  },
  {
    title: "Casamentos",
    text: "Bar completo para casamentos e celebrações privadas.",
    image: svcCasamentos,
    focus: "50% 78%",
    to: "/casamentos",
  },
  {
    title: "Bar & Hospitality",
    text: "Carta, equipe, insumos, montagem e serviço sob medida.",
    image: svcHospitality,
    focus: "50% 45%",
    to: "/bar-para-eventos-sao-paulo",
  },
  {
    title: "Locação de Copos & Material de Bar",
    text: "Taças, copos, utensílios e equipamentos para eventos.",
    image: svcLocacao,
    focus: "50% 40%",
    to: "/locacao-copos-material-bar",
  },
] as const;

const work = [
  {
    tag: "Evento corporativo",
    title: "Diageo",
    subtitle: "Uma parceria de mais de uma década.",
    image: workDiageo,
    drift: [26, -26] as const,
  },
  {
    tag: "Ativação de marca",
    title: "Amazon Prime",
    subtitle: "Experiências que aproximam.",
    image: workActivation,
    drift: [40, -18] as const,
  },
  {
    tag: "Casamento",
    title: "Celebrações privadas",
    subtitle: "Bar completo, do welcome drink ao último brinde.",
    image: workWedding,
    drift: [16, -34] as const,
  },
] as const;

const steps = [
  { n: "01", title: "Conversa inicial", text: "Entendemos suas necessidades e o tipo de evento." },
  {
    n: "02",
    title: "Proposta sob medida",
    text: "Apresentamos a solução ideal com todos os detalhes.",
  },
  { n: "03", title: "Planejamento", text: "Alinhamos menu, equipe, logística e cronograma." },
  { n: "04", title: "Execução", text: "Cuidamos de tudo no dia do evento." },
];

function Home() {
  const heroText = useHeroText<HTMLDivElement>();
  const heroMedia = useHeroMedia<HTMLDivElement>();
  const heroOverlay = useHeroOverlay<HTMLDivElement>();

  return (
    <>
      {/* HERO */}
      <section className="relative bg-ink text-ink-foreground lg:h-[124svh]">
        <div className="grid lg:sticky lg:top-0 lg:h-svh lg:min-h-svh lg:grid-cols-[45fr_55fr]">
          <div className="relative z-10 -mt-24 flex items-center px-5 pt-0 pb-14 md:-mt-28 md:px-10 md:pb-20 lg:mt-0 lg:pt-24 lg:pb-20 xl:px-16">
            <div ref={heroText} className="max-w-xl will-change-transform">
              <div className="animate-rise">
              <p className="eyebrow text-amber">Coquetelaria · Eventos · Hospitality</p>
              <h1 className="mt-6 text-balance text-[2.6rem] leading-[1.02] sm:text-5xl lg:text-[3.6rem] xl:text-[4.1rem]">
                Um bar bem feito
                <br className="hidden sm:block" /> muda a experiência
                <br className="hidden sm:block" /> inteira.
              </h1>
              <p className="mt-7 max-w-lg text-sm leading-[1.8] text-ink-muted md:text-base">
                A Sampatonica cria e executa operações de bar e coquetelaria para empresas, marcas,
                casamentos e celebrações — do menu e da equipe à logística, montagem e serviço.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  to="/"
                  hash="proposta"
                  className="inline-flex min-h-12 items-center gap-2 bg-amber px-6 text-[0.72rem] font-semibold tracking-[0.16em] text-ink uppercase transition-colors hover:bg-amber/80"
                >
                  Solicitar uma proposta <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/"
                  hash="trabalhos"
                  className="inline-flex min-h-12 items-center border border-ink-border px-6 text-[0.72rem] font-semibold tracking-[0.16em] uppercase transition-colors hover:bg-ink-foreground/10"
                >
                  Ver trabalhos
                </Link>
              </div>
              <p className="mt-7 text-xs text-ink-muted">
                Precisa só de copos e material de bar?{" "}
                <Link
                  to="/locacao-copos-material-bar"
                  className="link-underline text-ink-foreground max-md:inline-block max-md:py-2"
                >
                  Ver locação →
                </Link>
              </p>
              </div>
            </div>
          </div>

          <div className="relative order-first h-[50svh] min-h-[300px] overflow-hidden [mask-image:linear-gradient(to_bottom,#000_52%,transparent_100%)] md:h-[56svh] lg:order-none lg:h-auto lg:min-h-full lg:[mask-image:linear-gradient(to_right,transparent_0%,#000_32%)]">
            <div ref={heroMedia} className="absolute inset-0 will-change-transform">
              <img
                src={heroImg}
                alt="Bartender finalizando um coquetel em taça coupe"
                width={1672}
                height={941}
                className="h-full w-full object-cover"
              />
            </div>
            <div
              ref={heroOverlay}
              className="absolute inset-0 bg-gradient-to-r from-ink via-ink/20 to-transparent max-lg:bg-gradient-to-b max-lg:from-ink/70 max-lg:via-transparent max-lg:via-40% max-lg:to-ink"
              aria-hidden
            />
            <p
              className="absolute right-4 bottom-8 hidden text-[0.6rem] leading-[1.9] font-semibold tracking-[0.3em] text-ink-foreground/60 uppercase lg:block"
              aria-hidden
            >
              Bons
              <br />
              drinks
              <br />
              criam
              <br />
              melhores
              <br />
              histórias
            </p>
          </div>
        </div>
      </section>

      {/* CLIENT STRIP */}
      <section aria-label="Clientes e projetos" className="bg-paper-deep py-8">
        <div className="container-editorial flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-10">
          <Reveal>
            <p className="eyebrow shrink-0 text-muted-foreground">
              Confiança de grandes marcas e clientes
            </p>
          </Reveal>
          <ul className="hidden flex-wrap items-center gap-x-8 gap-y-3 md:flex">
            {clients.map((name, index) => (
              <Reveal key={name} delay={120 + index * 70}>
                <li className="text-[0.7rem] font-semibold tracking-[0.14em] text-foreground/60 uppercase">
                  {name}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
        {/* Mobile: nomes rolando horizontalmente */}
        <div
          className="mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] motion-reduce:overflow-x-auto md:hidden"
        >
          <div className="animate-marquee flex w-max items-center">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
                {clients.map((name) => (
                  <li
                    key={name}
                    className="px-5 text-[0.7rem] font-semibold tracking-[0.14em] whitespace-nowrap text-foreground/60 uppercase"
                  >
                    {name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="servicos" className="scroll-mt-24 bg-background py-14 md:py-28">
        <div className="container-editorial">
          <Reveal>
            <div className="grid gap-5 md:gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <p className="eyebrow text-muted-foreground">Nossos serviços</p>
                <h2 className="mt-4 max-w-xl text-[2.45rem] leading-[1.04] md:mt-5 md:text-[2.9rem] md:leading-[1.1]">
                  Soluções completas em bar e coquetelaria.
                </h2>
              </div>
              <p className="max-w-md text-[0.98rem] leading-[1.65] text-muted-foreground md:text-sm md:leading-[1.8] lg:pb-2">
                Cada projeto é desenhado para o contexto do evento: público, espaço, ritmo e
                objetivo.
              </p>
            </div>
          </Reveal>

          <Carousel
            opts={{ align: "start", loop: false, dragFree: false, watchDrag: true }}
            className="mt-10 md:mt-14"
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {services.map((service, index) => (
                <CarouselItem
                  key={service.title}
                  className="basis-[92%] pl-4 sm:basis-[62%] md:basis-[48%] md:pl-6 lg:basis-[40%] xl:basis-[36%]"
                >
                  <Reveal delay={140 + index * 70}>
                    <Link to={service.to} className="group block">
                      <MaskReveal delay={180 + index * 70}>
                        <div className="overflow-hidden bg-ink">
                          <img
                            src={service.image}
                            alt={service.title}
                            loading="lazy"
                            width={900}
                            height={1100}
                            draggable={false}
                            style={{ objectPosition: service.focus }}
                            className="aspect-[4/3] w-full select-none object-cover transition-transform duration-[900ms] ease-out md:aspect-[4/5] group-hover:scale-[1.025]"
                          />
                        </div>
                      </MaskReveal>
                      <h3 className="mt-5 max-w-md text-[1.75rem] leading-[1.08] md:mt-6 md:text-[1.7rem] md:leading-[1.1]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 max-w-md pr-4 text-[0.98rem] leading-[1.6] text-muted-foreground md:mt-3 md:pr-0 md:text-base md:leading-[1.75]">
                        {service.text}
                      </p>
                    </Link>
                  </Reveal>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-6 flex items-center justify-between gap-3 md:mt-8 md:justify-end">
              <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase md:hidden">
                Deslize para explorar →
              </p>
              <div className="flex items-center gap-3">
                <CarouselPrevious aria-label="Serviço anterior" className="static h-11 w-11 translate-y-0" />
                <CarouselNext aria-label="Próximo serviço" className="static h-11 w-11 translate-y-0" />
              </div>
            </div>
          </Carousel>
        </div>
      </section>

      <BarBuilderTeaser />

      {/* FEATURED WORK */}
      <section id="trabalhos" className="scroll-mt-20 bg-paper-deep py-20 md:py-28">
        <div className="container-editorial">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow text-muted-foreground">Trabalhos em destaque</p>
                <h2 className="mt-5 text-3xl leading-[1.1] md:text-[2.9rem]">
                  Experiências que deixam marca.
                </h2>
              </div>
              <Link
                to="/"
                hash="servicos"
                className="link-underline max-md:inline-flex max-md:min-h-11 max-md:items-center shrink-0 text-[0.7rem] font-semibold tracking-[0.16em] uppercase"
              >
                Ver todos os trabalhos →
              </Link>
            </div>
          </Reveal>

          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {work.map((item) => (
              <li key={item.title}>
                <article className="group relative overflow-hidden bg-ink">
                  <MaskReveal>
                    <Parallax
                      from={item.drift[0]}
                      to={item.drift[1]}
                      scaleFrom={1.06}
                      scaleTo={1.0}
                    >
                      <img
                        src={item.image}
                        alt={`${item.tag}: ${item.title}`}
                        loading="lazy"
                        width={1100}
                        height={1300}
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </Parallax>
                  </MaskReveal>
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent"
                    aria-hidden
                  />
                  <Reveal delay={320} className="absolute inset-x-0 bottom-0">
                    <div className="p-6 text-ink-foreground">
                      <p className="eyebrow text-amber">{item.tag}</p>
                      <h3 className="mt-3 text-2xl">{item.title}</h3>
                      <p className="mt-2 flex items-center gap-2 text-sm text-ink-muted">
                        {item.subtitle}
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-500 group-hover:translate-x-1" />
                      </p>
                    </div>
                  </Reveal>
                </article>
              </li>
            ))}
          </ul>

          <p className="mt-10 max-w-2xl text-xs leading-relaxed text-muted-foreground">
            Marcas e espaços citados pertencem a seus respectivos titulares e são mencionados apenas
            como referência de experiência profissional.
          </p>
        </div>
      </section>

      {/* PROCESS */}
      <section id="como-funciona" className="scroll-mt-20 bg-background py-20 md:py-28">
        <div className="container-editorial">
          <Reveal>
            <p className="eyebrow text-muted-foreground">Como funciona</p>
            <h2 className="mt-5 max-w-2xl text-3xl leading-[1.1] md:text-[2.9rem]">
              Do primeiro contato ao último brinde.
            </h2>
          </Reveal>
          <div className="mt-14">
            <ProgressRail />
          </div>
          <ol className="grid gap-10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal key={step.n} delay={index * 140}>
                <li>
                  <span className="text-xs font-semibold tracking-[0.18em] text-amber">
                    {step.n}
                  </span>
                  <h3 className="mt-4 text-xl">{step.title}</h3>
                  <p className="mt-3 text-sm leading-[1.7] text-muted-foreground">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* DIAGEO BAND */}
      <section
        id="diageo"
        aria-labelledby="diageo-heading"
        className="scroll-mt-20 overflow-hidden bg-ink"
      >
        <div className="hidden md:block">
          <img
            src={diageoBand}
            alt=""
            aria-hidden="true"
            loading="lazy"
            width={2159}
            height={728}
            className="block h-auto w-full"
          />
        </div>
        <div className="bg-ink px-5 py-14 text-ink-foreground md:hidden">
          <p className="eyebrow text-amber">Parcerias que constroem histórias</p>
          <h2 id="diageo-heading" className="mt-5 text-3xl leading-[1.12]">
            Mais de uma década de projetos recorrentes com a Diageo.
          </h2>
          <p className="mt-5 text-sm leading-[1.8] text-ink-muted">
            Happy hours, masterclasses, ativações e celebrações corporativas em formatos e escalas
            diferentes. Relações longas se constroem entregando bem, repetidamente.
          </p>
          <p className="mt-9 text-sm font-semibold tracking-[0.3em] uppercase">Diageo</p>
        </div>
        <div className="sr-only md:block">
          <h2 id="diageo-heading-desktop">
            Mais de uma década de projetos recorrentes com a Diageo.
          </h2>
          <p>
            Happy hours, masterclasses, ativações e celebrações corporativas em formatos e escalas
            diferentes.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-paper-deep py-20 md:py-24">
        <div className="container-editorial grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <p className="eyebrow text-muted-foreground">Vamos criar algo juntos?</p>
            <h2 className="mt-5 text-3xl leading-[1.1] md:text-[3.2rem]">
              Solicite uma proposta.
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <div className="flex flex-col gap-6 lg:max-w-sm lg:items-start">
              <p className="text-sm leading-[1.8] text-muted-foreground">
                Conte a data, o local, o público e o formato do evento. Retornamos com um escopo
                claro.
              </p>
              <Link
                to="/"
                hash="proposta"
                className="inline-flex min-h-12 items-center gap-2 bg-amber px-7 text-[0.72rem] font-semibold tracking-[0.16em] text-ink uppercase transition-colors hover:bg-amber/80"
              >
                Solicitar proposta <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Faq />
      <ProposalSection contextLabel="home" />
    </>
  );
}
