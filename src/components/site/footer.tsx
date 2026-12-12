import { Link } from "@tanstack/react-router";
import { Wordmark } from "./wordmark";
import { SOCIAL_PROFILES } from "@/lib/seo";

const services = [
  { label: "Eventos corporativos", to: "/eventos-corporativos" },
  { label: "Ativações de marca", to: "/ativacoes-de-marca" },
  { label: "Masterclasses", to: "/masterclasses" },
  { label: "Casamentos & celebrações", to: "/casamentos" },
  { label: "Locação de copos e material", to: "/locacao-copos-material-bar" },
  { label: "Bar para eventos em SP", to: "/bar-para-eventos-sao-paulo" },
] as const;


export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-editorial grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-24">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
            Sampatonica (Sampa Tônica): bar, coquetelaria e hospitality para eventos em São Paulo.
          </p>
          <p className="mt-4 text-sm text-ink-muted">São Paulo, Brasil</p>
        </div>

        <nav aria-label="Serviços">
          <p className="eyebrow text-ink-muted">Serviços</p>
          <ul className="mt-5 space-y-0 text-sm text-ink-muted md:space-y-3">
            {services.map((s) => (
              <li key={s.to}>
                <Link to={s.to} className="link-underline inline-block py-2 hover:text-ink-foreground md:py-0">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Institucional">
          <p className="eyebrow text-ink-muted">Sampatonica</p>
          <ul className="mt-5 space-y-0 text-sm text-ink-muted md:space-y-3">
            <li>
              <Link to="/" hash="trabalhos" className="link-underline inline-block py-2 hover:text-ink-foreground md:py-0">
                Trabalhos
              </Link>
            </li>
            <li>
              <Link to="/" hash="diferencial" className="link-underline inline-block py-2 hover:text-ink-foreground md:py-0">
                Sobre
              </Link>
            </li>
            <li>
              <Link to="/" hash="proposta" className="link-underline inline-block py-2 hover:text-ink-foreground md:py-0">
                Contato
              </Link>
            </li>
            {SOCIAL_PROFILES.map((url) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="link-underline inline-block py-2 hover:text-ink-foreground md:py-0"
                >
                  Instagram
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container-editorial border-t border-ink-border py-8">
        <p className="text-xs leading-relaxed text-ink-muted/80">
          Marcas, empresas e espaços citados neste site pertencem a seus respectivos titulares e são
          mencionados apenas como referência de experiência profissional da equipe.
        </p>
        <p className="mt-3 text-xs text-ink-muted/70">
          © {new Date().getFullYear()} Sampatonica. São Paulo, Brasil.
        </p>
      </div>
    </footer>
  );
}
