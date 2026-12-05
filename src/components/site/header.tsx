import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Wordmark } from "./wordmark";

const navClass =
  "link-underline shrink-0 text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-ink-muted transition-colors hover:text-ink-foreground";

function NavLinks({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const cls = cn(navClass, className);
  return (
    <>
      <Link to="/" hash="servicos" className={cls} onClick={onNavigate}>
        Serviços
      </Link>
      <Link to="/" hash="trabalhos" className={cls} onClick={onNavigate}>
        Trabalhos
      </Link>
      <Link to="/casamentos" className={cls} onClick={onNavigate}>
        Casamentos
      </Link>
      <Link to="/locacao-copos-material-bar" className={cls} onClick={onNavigate}>
        Locação
      </Link>
      <Link to="/" hash="como-funciona" className={cls} onClick={onNavigate}>
        Como funciona
      </Link>
      <Link to="/" hash="faq" className={cls} onClick={onNavigate}>
        FAQ
      </Link>
    </>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-ink-foreground transition-[background-color,border-color] duration-500",
        scrolled || open
          ? "border-b border-ink-border bg-ink/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-editorial grid min-h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <Wordmark />

        <div className="flex shrink-0 items-center gap-7">
          <nav aria-label="Navegação principal" className="hidden items-center gap-6 lg:flex">
            <NavLinks />
          </nav>
          <Link
            to="/"
            hash="proposta"
            className="hidden min-h-9 items-center border border-amber/70 px-4 text-[0.66rem] font-semibold tracking-[0.16em] text-amber uppercase transition-colors hover:bg-amber hover:text-ink md:inline-flex"
          >
            Solicitar proposta
          </Link>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="size-11 text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground lg:hidden"
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden bg-ink transition-[max-height,opacity] duration-300 lg:hidden",
          open ? "max-h-[32rem] border-t border-ink-border opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav aria-label="Navegação mobile" className="container-editorial grid gap-1 py-5">
          <NavLinks className="flex min-h-11 items-center text-xs" onNavigate={() => setOpen(false)} />
          <Link
            to="/"
            hash="proposta"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex min-h-11 items-center justify-center bg-amber px-5 text-[0.7rem] font-semibold tracking-[0.16em] text-ink uppercase"
          >
            Solicitar proposta
          </Link>
        </nav>
      </div>
    </header>
  );
}
