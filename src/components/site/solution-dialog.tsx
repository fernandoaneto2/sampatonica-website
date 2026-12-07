import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { howItWorks, type Solution } from "@/lib/solutions";

/** Pop-up de solução: foto grande, resumo, como funciona e chamadas para ação. */
export function SolutionDialog({
  solution,
  onOpenChange,
}: {
  solution: Solution | null;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={solution !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[94svh] w-[calc(100vw-1.5rem)] max-w-5xl gap-0 overflow-y-auto rounded-none border-ink-border bg-ink p-0 text-ink-foreground sm:rounded-none md:grid md:grid-cols-[0.92fr_1.08fr]">
        {solution && (
          <>
            <div className="relative h-60 overflow-hidden md:h-auto md:min-h-[34rem]">
              <img
                src={solution.image}
                alt={solution.title}
                width={900}
                height={1125}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: solution.focus }}
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-ink/70"
              />
            </div>

            <div className="p-6 md:p-10">
              <p className="eyebrow text-amber">{solution.eyebrow}</p>
              <DialogTitle className="mt-4 font-display text-3xl leading-[1.05] font-normal tracking-normal md:text-[2.4rem]">
                {solution.title}
              </DialogTitle>
              <DialogDescription className="mt-4 text-sm leading-[1.75] text-ink-muted md:text-base">
                {solution.summary}
              </DialogDescription>

              <ul className="mt-6 space-y-3">
                {solution.highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-ink-foreground/90">
                    <span className="mt-2 h-1 w-4 shrink-0 bg-amber" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-ink-border pt-6">
                <p className="eyebrow text-ink-muted">Como funciona</p>
                <ol className="mt-4 grid grid-cols-2 gap-x-6 gap-y-5">
                  {howItWorks.map((step) => (
                    <li key={step.n}>
                      <span className="text-[0.68rem] tracking-[0.18em] text-amber">{step.n}</span>
                      <p className="mt-1 text-sm font-medium">{step.title}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/"
                  hash="proposta"
                  onClick={() => onOpenChange(false)}
                  className="inline-flex min-h-12 items-center gap-2 bg-amber px-6 text-[0.72rem] font-semibold tracking-[0.16em] text-ink uppercase transition-colors hover:bg-amber/80"
                >
                  {solution.cta} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to={solution.to}
                  onClick={() => onOpenChange(false)}
                  className="inline-flex min-h-12 items-center border border-ink-border px-6 text-[0.72rem] font-semibold tracking-[0.16em] uppercase transition-colors hover:bg-ink-foreground/10"
                >
                  Ver página completa
                </Link>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
