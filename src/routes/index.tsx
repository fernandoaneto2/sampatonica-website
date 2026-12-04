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
import bandBartender from "@/assets/band-bartender.jpg";

const TITLE = "Sampatonica | Bar, Coquetelaria e Hospitality para Eventos em São Paulo";
const DESCRIPTION =
  "Eventos corporativos, ativações de marca, masterclasses, casamentos, bar completo e locação de copos e material para eventos em São Paulo.";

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
    to: "/eventos-corporativos",
  },
  {
    title: "Ativações de Marca",
    text: "Experiências de produto, cocktails autorais e ações de PDV.",
    image: svcAtivacoes,
    to: "/ativacoes-de-marca",
  },
  {
    title: "Masterclasses & Experiências",
    text: "Treinamentos, tastings e workshops conduzidos.",
    image: svcMasterclass,
    to: "/masterclasses",
  },
  {
    title: "Casamentos",
    text: "Bar completo para casamentos e celebrações privadas.",
    image: svcCasamentos,
    to: "/casamentos",
  },
  {
    title: "Bar & Hospitality",
    text: "Carta, equipe, insumos, montagem e serviço sob medida.",
    image: svcHospitality,
    to: "/bar-para-eventos-sao-paulo",
  },
  {
    title: "Locação de Copos & Material de Bar",
    text: "Taças, copos, utensílios e equipamentos para eventos.",
    image: svcLocacao,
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
      <section className="bg-ink text-ink-foreground">
        <div className="grid lg:min-h-[88svh] lg:grid-cols-[45fr_55fr]">
          <div className="flex items-center px-5 pt-28 pb-14 md:px-10 md:pt-36 md:pb-20 lg:pt-24 lg:pb-20 xl:px-16">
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
                  className="link-underline text-ink-foreground"
                >
                  Ver locação →
                </Link>
              </p>
              </div>
            </div>
          </div>

          <div className="relative min-h-[58svh] overflow-hidden lg:min-h-full">
            <div ref={heroMedia} className="absolute inset-0 will-change-transform">
              <img
                src={heroImg}
                alt="Bartender finalizando um coquetel em taça coupe"
                width={1200}
                height={1500}
                className="h-full w-full object-cover"
              />
            </div>
            <div
              ref={heroOverlay}
              className="absolute inset-0 bg-gradient-to-r from-ink via-ink/20 to-transparent"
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
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {clients.map((name, index) => (
              <Reveal key={name} delay={120 + index * 70}>
                <li className="text-[0.7rem] font-semibold tracking-[0.14em] text-foreground/60 uppercase">
                  {name}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICES */}
      <section id="servicos" className="scroll-mt-20 bg-background py-20 md:py-28">
        <div className="container-editorial">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <p className="eyebrow text-muted-foreground">Nossos serviços</p>
                <h2 className="mt-5 max-w-xl text-3xl leading-[1.1] md:text-[2.9rem]">
                  Soluções completas em bar e coquetelaria.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-[1.8] text-muted-foreground lg:pb-2">
                Cada projeto é desenhado para o contexto do evento: público, espaço, ritmo e
                objetivo.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={180 + index * 110}>
                <Link to={service.to} className="group block">
                  <MaskReveal delay={220 + index * 110}>
                    <div className="overflow-hidden bg-ink">
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        width={900}
                        height={1100}
                        className="aspect-4/3 w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  </MaskReveal>
                  <h3 className="mt-5 text-xl leading-snug">{service.title}</h3>
                  <p className="mt-2 text-sm leading-[1.7] text-muted-foreground">{service.text}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[0.7rem] font-semibold tracking-[0.16em] uppercase transition-opacity group-hover:opacity-70">
                    Saiba mais
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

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
                className="link-underline shrink-0 text-[0.7rem] font-semibold tracking-[0.16em] uppercase"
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
                        className="aspect-3/4 w-full object-cover"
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
      <section id="diageo" className="scroll-mt-20 bg-ink text-ink-foreground">
        <div className="grid lg:grid-cols-[38fr_62fr]">
          <div className="relative h-64 overflow-hidden md:h-96 lg:h-full">
            <Parallax from={34} to={-34} scaleFrom={1.08} scaleTo={1.02} className="h-full">
              <img
                src={bandBartender}
                alt="Bartenders preparando drinks durante um evento"
                loading="lazy"
                width={1000}
                height={1200}
                className="h-full min-h-64 w-full object-cover md:min-h-96"
              />
            </Parallax>
            <div className="absolute inset-0 bg-ink/25" aria-hidden />
          </div>
          <div className="grid items-center gap-10 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-[1fr_auto] xl:px-16">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-amber">Parcerias que constroem histórias</p>
              <h2 className="mt-5 text-3xl leading-[1.12] md:text-[2.6rem]">
                Mais de uma década de projetos recorrentes com a Diageo.
              </h2>
              <p className="mt-6 text-sm leading-[1.8] text-ink-muted md:text-base">
                Happy hours, masterclasses, ativações e celebrações corporativas em formatos e
                escalas diferentes. Relações longas se constroem entregando bem, repetidamente.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <p className="text-lg font-semibold tracking-[0.3em] text-ink-foreground/70 uppercase lg:pl-8">
                Diageo
              </p>
            </Reveal>
          </div>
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
