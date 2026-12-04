import { cn } from "@/lib/utils";

/**
 * Editorial archive panel — used where a real Sampatonica photo is not yet integrated.
 * Deliberately not stock photography.
 * TODO: replace with real Sampatonica photography (<img src=... alt=... loading="lazy" />).
 */
export function ArchivePanel({
  className,
  note = "Arquivo Sampatonica — imagem real em curadoria",
}: {
  className?: string | undefined;
  note?: string;
}) {
  return (
    <figure
      className={cn(
        "photo-frame flex flex-col justify-end p-6 text-ink-foreground md:p-8",
        className,
      )}
    >
      <figcaption className="relative z-10 max-w-xs text-xs leading-relaxed text-ink-muted">
        {note}
      </figcaption>
    </figure>
  );
}
