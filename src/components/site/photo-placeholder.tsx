import { cn } from "@/lib/utils";

/**
 * Editorial placeholder frame.
 * TODO: replace with real Sampatonica photography (<img src=... alt=... loading="lazy" />).
 */
export function PhotoPlaceholder({
  label,
  caption,
  className,
}: {
  label: string;
  caption?: string | undefined;
  className?: string | undefined;
}) {
  return (
    <figure
      className={cn(
        "photo-frame flex flex-col justify-end p-6 text-ink-foreground md:p-8",
        className,
      )}
      aria-label={label}
    >
      <div className="relative z-10">
        <span className="eyebrow text-amber">{label}</span>
        {caption ? (
          <figcaption className="mt-2 max-w-xs text-sm text-ink-muted">{caption}</figcaption>
        ) : null}
      </div>
    </figure>
  );
}
