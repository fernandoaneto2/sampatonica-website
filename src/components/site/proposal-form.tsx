import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

const schema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome").max(100),
  empresa: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email("E-mail inválido").max(255),
  whatsapp: z.string().trim().min(8, "Informe um telefone válido").max(30),
  data: z.string().trim().max(40).optional().or(z.literal("")),
  local: z.string().trim().max(160).optional().or(z.literal("")),
  convidados: z.string().trim().max(20).optional().or(z.literal("")),
  tipo: z.string().trim().min(1, "Selecione o tipo de projeto"),
  material: z.string().trim().max(200).optional().or(z.literal("")),
  quantidade: z.string().trim().max(40).optional().or(z.literal("")),
  investimento: z.string().trim().optional().or(z.literal("")),
  mensagem: z.string().trim().max(2000).optional().or(z.literal("")),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

export const PROJECT_TYPES = [
  "Evento corporativo",
  "Ativação de marca",
  "Masterclass ou experiência",
  "Casamento",
  "Celebração privada",
  "Bar & hospitality",
  "Locação de copos e material",
  "Outro",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

const fieldClass =
  "mt-2 w-full border-0 border-b border-ink-border bg-transparent px-0 py-3 text-base md:text-sm text-ink-foreground outline-none transition-colors placeholder:text-ink-muted/60 focus:border-ink-foreground";
const labelClass = "block text-xs font-medium text-ink-muted";

export function ProposalForm({
  contextLabel,
  defaultTipo = "",
}: {
  contextLabel?: string | undefined;
  defaultTipo?: ProjectType | "";
}) {
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [tipo, setTipo] = useState<string>(defaultTipo);

  const isLocacao = tipo === "Locação de copos e material";
  const isCasamento = tipo === "Casamento" || tipo === "Celebração privada";

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = schema.safeParse(raw);

    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      toast.error("Revise os campos destacados.");
      return;
    }

    setErrors({});
    setSending(true);

    // TODO (INTEGRAÇÃO DE ENVIO — PENDENTE DE DADOS REAIS DA SAMPATONICA):
    // Conectar este payload a um destino real (e-mail comercial ou WhatsApp).
    // Nenhum endereço fictício foi cadastrado de propósito.
    // eslint-disable-next-line no-console
    console.info("[proposta] payload pronto para envio", {
      ...parsed.data,
      origem: contextLabel ?? "home",
    });

    setSending(false);
    toast.success("Formulário validado. Falta apenas conectar o destino de envio real.");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-7 md:grid-cols-2">
      <div>
        <label className={labelClass} htmlFor="nome">
          Nome
        </label>
        <input id="nome" name="nome" className={fieldClass} autoComplete="name" />
        <FieldError message={errors.nome} />
      </div>

      <div>
        <label className={labelClass} htmlFor="empresa">
          Empresa ou assessoria (opcional)
        </label>
        <input id="empresa" name="empresa" className={fieldClass} autoComplete="organization" />
        <FieldError message={errors.empresa} />
      </div>

      <div>
        <label className={labelClass} htmlFor="email">
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          className={fieldClass}
          autoComplete="email"
        />
        <FieldError message={errors.email} />
      </div>

      <div>
        <label className={labelClass} htmlFor="whatsapp">
          WhatsApp
        </label>
        <input
          id="whatsapp"
          name="whatsapp"
          inputMode="tel"
          className={fieldClass}
          autoComplete="tel"
        />
        <FieldError message={errors.whatsapp} />
      </div>

      <div className="md:col-span-2">
        <label className={labelClass} htmlFor="tipo">
          Tipo de projeto
        </label>
        <select
          id="tipo"
          name="tipo"
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
          className={fieldClass}
        >
          <option value="" disabled>
            Selecione
          </option>
          {PROJECT_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <FieldError message={errors.tipo} />
      </div>

      {isLocacao ? (
        <>
          <div>
            <label className={labelClass} htmlFor="material">
              Tipo de material
            </label>
            <input
              id="material"
              name="material"
              placeholder="Taças, copos, utensílios, equipamentos…"
              className={fieldClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="quantidade">
              Quantidade aproximada
            </label>
            <input id="quantidade" name="quantidade" inputMode="numeric" className={fieldClass} />
          </div>
        </>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="data">
          Data do evento
        </label>
        <input id="data" name="data" type="date" className={fieldClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="local">
          Cidade / local
        </label>
        <input id="local" name="local" className={fieldClass} />
      </div>

      {!isLocacao || isCasamento ? (
        <div>
          <label className={labelClass} htmlFor="convidados">
            Número aproximado de convidados
          </label>
          <input id="convidados" name="convidados" inputMode="numeric" className={fieldClass} />
        </div>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="investimento">
          Faixa de investimento (opcional)
        </label>
        <select id="investimento" name="investimento" defaultValue="" className={fieldClass}>
          <option value="">Prefiro não informar</option>
          <option value="Até 10k">Até 10k</option>
          <option value="10–25k">10–25k</option>
          <option value="25–50k">25–50k</option>
          <option value="50k+">50k+</option>
          <option value="Ainda não definido">Ainda não definido</option>
        </select>
      </div>

      <div className="md:col-span-2">
        <label className={labelClass} htmlFor="mensagem">
          Mensagem
        </label>
        <textarea id="mensagem" name="mensagem" rows={5} className={fieldClass} />
      </div>

      <div className="md:col-span-2">
        <Button
          type="submit"
          disabled={sending}
          size="lg"
          className="min-h-12 w-full rounded-none bg-ink-foreground px-7 text-sm font-semibold text-ink shadow-none hover:bg-ink-muted md:w-auto"
        >
          {sending ? "Enviando…" : "Solicitar proposta"}
        </Button>
      </div>
    </form>
  );
}

function FieldError({ message }: { message?: string | undefined }) {
  if (!message) return null;
  return <p className="mt-2 text-xs text-destructive">{message}</p>;
}
