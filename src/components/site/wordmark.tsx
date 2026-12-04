import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="Sampatonica — página inicial"
      className={cn(
        "inline-flex shrink-0 font-sans text-[0.82rem] font-semibold tracking-[0.24em] text-current uppercase",
        className,
      )}
    >
      Sampatonica
    </Link>
  );
}