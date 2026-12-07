import { CtaPrimary, CtaGhost } from "./cta-button";
import { ArchivePanel } from "./archive-panel";
import { ProposalSection } from "./proposal-section";
import { SectionHeading } from "./section-heading";
import type { ProjectType } from "./proposal-form";
import { Reveal } from "./reveal";
import { Link } from "@tanstack/react-router";
import { howItWorks, solutionBySlug, solutions, type SolutionSlug } from "@/lib/solutions";

export type LandingContent = {
  eyebrow: string;
  h1: string;
  intro: string;
  proof: string;
  blocks: { title: string; text: string }[];
  listTitle: string;
  list: string[];
  closingTitle: string;
  closingText: string;
  defaultTipo?: ProjectType;
  ctaLabel?: string;
  /** Quando informado, usa a foto da solução e mostra "como funciona" e outras soluções. */
  solution?: SolutionSlug;
};

export function LandingPage({ content }: { content: LandingContent }) {
  const current = content.solution ? solutionBySlug(content.solution) : null;
  return (
    <>
      <section className="bg-ink pt-36 pb-20 text-ink-foreground md:pt-52 md:pb-32">
        <div className="container-editorial grid items-end gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
          <div className="animate-rise">
            <p className="eyebrow text-ink-muted">{content.eyebrow}</p>
            <h1 className="mt-7 max-w-3xl text-balance text-5xl leading-[1.02] text-ink-foreground md:text-[4.5rem]">
              {content.h1}
            </h1>
            <p className="mt-8 max-w-xl text-base leading-[1.75] text-ink-muted md:text-lg">{content.intro}</p>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-ink-foreground/80">
              {content.proof}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <CtaPrimary hash="proposta" to=".">
                {content.ctaLabel ?? "Solicitar uma proposta"}
              </CtaPrimary>
              <CtaGhost tone="light" to="/" hash="trabalhos">
                Ver trabalhos
              </CtaGhost>
            </div>
          </div>
          {current ? (
            <figure className="relative order-first aspect-4/5 w-full overflow-hidden lg:order-none">
              <img
                src={current.image}
                alt={current.title}
                width={900}
                height={1125}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
              />
            </figure>
          ) : (
            <ArchivePanel className="aspect-4/5 w-full opacity-80" />
          )}
        </div>
      </section>

      <section className="section">
        <div className="container-editorial">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <SectionHeading eyebrow="Escopo" title={content.listTitle}>
              <ul className="mt-2 space-y-3">
                {content.list.map((item) => (
                  <li key={item} className="flex gap-3 text-base">
                    <span className="mt-2.5 h-1 w-4 shrink-0 bg-amber" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </SectionHeading>

            <div className="grid gap-x-12 gap-y-14 sm:grid-cols-2">
              {content.blocks.map((b) => (
                <Reveal key={b.title}>
                <article className="border-t border-border pt-6">
                  <h3 className="text-xl">{b.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">{b.text}</p>
                </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {current && (
        <section className="section bg-ink text-ink-foreground">
          <div className="container-editorial">
            <p className="eyebrow text-amber">Como funciona</p>
            <h2 className="mt-5 max-w-2xl text-3xl leading-[1.08] md:text-5xl">
              Do primeiro contato ao último brinde.
            </h2>
            <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {howItWorks.map((step) => (
                <Reveal key={step.n}>
                  <li className="border-t border-ink-border pt-6">
                    <span className="text-[0.7rem] tracking-[0.2em] text-amber">{step.n}</span>
                    <h3 className="mt-4 text-xl">{step.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">{step.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="section bg-paper-deep">
        <div className="container-editorial">
          <SectionHeading title={content.closingTitle} className="max-w-3xl">
            <p>{content.closingText}</p>
          </SectionHeading>
          <div className="mt-10">
            <CtaPrimary to="." hash="proposta">
              {content.ctaLabel ?? "Começar um projeto"}
            </CtaPrimary>
          </div>
        </div>
      </section>

      {current && (
        <section className="section bg-background">
          <div className="container-editorial">
            <p className="eyebrow text-muted-foreground">Outras soluções</p>
            <h2 className="mt-4 max-w-xl text-3xl leading-[1.08] md:text-4xl">
              Conheça o que mais fazemos.
            </h2>
            <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-5">
              {solutions
                .filter((item) => item.slug !== current.slug)
                .map((item) => (
                  <li key={item.slug}>
                    <Link to={item.to} className="group block">
                      <div className="overflow-hidden bg-ink">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          width={900}
                          height={1125}
                          className="aspect-4/5 w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                      <p className="mt-3 text-base leading-snug md:text-lg">{item.title}</p>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </section>
      )}

      <ProposalSection
        contextLabel={content.eyebrow}
        {...(content.defaultTipo ? { defaultTipo: content.defaultTipo } : {})}
      />
    </>
  );
}
