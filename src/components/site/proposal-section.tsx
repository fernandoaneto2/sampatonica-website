import { ProposalForm, type ProjectType } from "./proposal-form";
import { Reveal } from "./reveal";

export function ProposalSection({
  contextLabel,
  defaultTipo = "",
  title = "Conte sobre o seu evento.",
}: {
  contextLabel?: string | undefined;
  defaultTipo?: ProjectType | "";
  title?: string;
}) {
  return (
    <section id="proposta" className="section scroll-mt-24 bg-ink text-ink-foreground">
      <div className="container-editorial grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
        <Reveal>
          <p className="eyebrow text-ink-muted">Proposta</p>
          <h2 className="mt-5 text-balance text-4xl leading-[1.05] text-ink-foreground md:text-[3.25rem]">
            {title}
          </h2>
          <p className="mt-7 max-w-md text-base leading-[1.75] text-ink-muted">
            Com data, local, número de convidados e formato, conseguimos entender rapidamente o que
            você precisa.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <ProposalForm contextLabel={contextLabel} defaultTipo={defaultTipo} />
        </Reveal>
      </div>
    </section>
  );
}
