import { CtaPrimary, CtaGhost } from "./cta-button";
import { ArchivePanel } from "./archive-panel";
import { ProposalSection } from "./proposal-section";
import { SectionHeading } from "./section-heading";
import type { ProjectType } from "./proposal-form";
import { Reveal } from "./reveal";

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
};

export function LandingPage({ content }: { content: LandingContent }) {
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
           <ArchivePanel className="aspect-4/5 w-full opacity-80" />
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

      <ProposalSection
        contextLabel={content.eyebrow}
        {...(content.defaultTipo ? { defaultTipo: content.defaultTipo } : {})}
      />
    </>
  );
}
