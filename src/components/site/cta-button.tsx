import { Link, type LinkProps } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 text-sm font-semibold transition-colors duration-300";

export function CtaPrimary({
  children,
  className,
  to = "/",
  hash = "proposta",
}: {
  children: React.ReactNode;
  className?: string | undefined;
  to?: LinkProps["to"];
  hash?: string | undefined;
}) {
  return (
    <Link
      to={to}
      hash={hash}
      className={cn(base, "bg-amber text-ink hover:bg-amber/80", className)}
    >
      {children}
    </Link>
  );
}

export function CtaGhost({
  children,
  className,
  to = "/",
  hash = "trabalhos",
  tone = "ink",
}: {
  children: React.ReactNode;
  className?: string | undefined;
  to?: LinkProps["to"];
  hash?: string | undefined;
  tone?: "ink" | "light";
}) {
  return (
    <Link
      to={to}
      hash={hash}
      className={cn(
        base,
        "border",
        tone === "light"
          ? "border-ink-border text-ink-foreground hover:bg-ink-foreground/8"
          : "border-border text-foreground hover:bg-secondary",
        className,
      )}
    >
      {children}
    </Link>
  );
}
