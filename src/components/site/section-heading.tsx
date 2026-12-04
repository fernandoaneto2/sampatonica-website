import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function SectionHeading({
  eyebrow,
  title,
  children,
  className,
  tone = "ink",
  as: As = "h2",
}: {
  eyebrow?: string | undefined;
  title: string;
  children?: ReactNode | undefined;
  className?: string | undefined;
  tone?: "ink" | "light";
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      {eyebrow ? (
        <p className={cn("eyebrow", tone === "light" ? "text-amber" : "text-muted-foreground")}>
          {eyebrow}
        </p>
      ) : null}
      <As
        className={cn(
          "mt-5 text-balance text-4xl leading-[1.05] md:text-[3.25rem]",
          tone === "light" ? "text-ink-foreground" : "text-foreground",
        )}
      >
        {title}
      </As>
      {children ? (
        <div
          className={cn(
            "mt-6 space-y-4 text-base leading-[1.75]",
            tone === "light" ? "text-ink-muted" : "text-muted-foreground",
          )}
        >
          {children}
        </div>
      ) : null}
    </Reveal>
  );
}
