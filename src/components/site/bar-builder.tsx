import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, RotateCcw } from "lucide-react";
import { estimateBar, type BarEstimate, type BarEstimateInput } from "@/lib/bar-estimate";

type EventType = BarEstimateInput["eventType"];
type Experience = BarEstimateInput["experience"];
type Drink = BarEstimateInput["drinks"][number];
type AlcoholProvider = BarEstimateInput["alcoholProvider"];
type Scope = BarEstimateInput["scope"];
type Personality = BarEstimateInput["personality"];
type MotionPermission = "idle" | "requesting" | "granted" | "denied" | "unavailable";

type Option<T extends string> = { value: T; title: string; description?: string; disabled?: boolean };
type Audience = "private" | "public";
type StepKey = "event" | "objective" | "audience" | "pax" | "duration" | "role" | "experience" | "drinks" | "provider";

const eventOptions: Option<EventType>[] = [
  { value: "corporate", title: "Evento corporativo", description: "Happy hour, confraternização ou relacionamento." },
  { value: "brand", title: "Ativação de marca", description: "Lançamento, sampling ou experiência de produto." },
  { value: "wedding", title: "Casamento", description: "Bar completo para a celebração." },
  { value: "private", title: "Celebração privada", description: "Aniversário, jantar ou encontro especial." },
  { value: "masterclass", title: "Masterclass / Experiência", description: "Treinamento, tasting ou experiência conduzida.", disabled: true },
];

const experienceOptions: Option<Experience>[] = [
  { value: "fast", title: "Menu enxuto e rápido", description: "Poucos cocktails e máxima fluidez de serviço." },
  { value: "full", title: "Bar completo", description: "Uma carta equilibrada para acompanhar todo o evento." },
  { value: "authorial", title: "Cocktails autorais", description: "Uma experiência mais criativa e personalizada." },
  { value: "brand", title: "Experiência de marca", description: "Drinks construídos em torno de produto e narrativa." },
  { value: "recommend", title: "Quero uma recomendação", description: "A Sampatonica escolhe o formato mais adequado." },
];

const drinkOptions: Option<Drink>[] = [
  { value: "gin", title: "Gin" },
  { value: "vodka", title: "Vodka" },
  { value: "tequila", title: "Tequila" },
  { value: "whisky", title: "Whisky" },
  { value: "rum-cachaca", title: "Rum / Cachaça" },
  { value: "sparkling", title: "Espumante" },
  { value: "zero-proof", title: "Sem álcool" },
  { value: "recommend", title: "Deixe a Sampatonica escolher" },
];

const alcoholProviderOptions: Option<AlcoholProvider>[] = [
  { value: "sampatonica", title: "Sampatonica", description: "Nós cuidamos da compra e do abastecimento dos destilados principais." },
  { value: "client", title: "Cliente / marca", description: "A empresa, marca ou anfitrião fornece os destilados principais." },
  { value: "recommend", title: "Ainda não sei", description: "Estimamos com fornecimento pela Sampatonica e confirmamos depois." },
];

/**
 * Coerência do fluxo: cada tipo de evento só oferece as opções que fazem sentido para ele.
 * (Ativação de marca tem fluxo próprio e não usa a lista de experiências.)
 */
const eventProfiles: Record<
  EventType,
  { pax: number[]; durations: number[]; experiences: Experience[] }
> = {
  corporate: { pax: [30, 50, 80, 100, 150, 200, 300], durations: [2, 3, 4, 5, 6], experiences: ["fast", "full", "authorial", "recommend"] },
  brand: { pax: [50, 100, 150, 200, 300, 500], durations: [2, 3, 4, 5, 6], experiences: ["full"] },
  wedding: { pax: [50, 80, 100, 150, 200, 300], durations: [4, 5, 6, 8], experiences: ["full", "authorial", "recommend"] },
  private: { pax: [10, 20, 30, 50, 80, 100], durations: [3, 4, 5, 6], experiences: ["full", "authorial", "fast", "recommend"] },
  masterclass: { pax: [10, 15, 20, 30, 40, 50], durations: [2, 3, 4], experiences: ["authorial", "full", "recommend"] },
};

function providerOptionsFor(eventType: EventType | null): Option<AlcoholProvider>[] {
  const hosted = eventType === "wedding" || eventType === "private";
  return alcoholProviderOptions.map((option) =>
    option.value !== "client"
      ? option
      : hosted
        ? { ...option, title: "Eu forneço", description: "Você (anfitrião) fornece os destilados principais." }
        : eventType === "brand"
          ? { ...option, title: "Marca", description: "A marca fornece os destilados principais." }
          : option,
  );
}

const audienceOptions: Option<Audience>[] = [
  { value: "private", title: "Restrita a convidados", description: "Evento fechado, com lista ou público definido." },
  { value: "public", title: "Aberta ao público", description: "Quiosque, loja, shopping ou espaço de circulação livre." },
];

const activationObjectiveOptions: Option<string>[] = [
  { value: "launch", title: "Lançamento de produto", description: "Apresentar um novo produto ou uma nova linha ao público." },
  { value: "sampling", title: "Sampling / experimentação", description: "Gerar prova, experimentação e contato rápido com o produto." },
  { value: "brand-experience", title: "Experiência de marca", description: "Transformar o bar em parte da experiência da marca." },
  { value: "relationship", title: "Relacionamento / convidados", description: "Receber clientes, parceiros ou convidados da marca." },
  { value: "press-content", title: "Imprensa / conteúdo", description: "Uma experiência pensada para imprensa, creators ou produção de conteúdo." },
];

const activationProductRoleOptions: Option<string>[] = [
  { value: "hero-product", title: "Um produto protagonista", description: "O produto deve ser claramente o centro da experiência." },
  { value: "product-line", title: "Uma linha de produtos", description: "Mais de um produto ou SKU participa da experiência." },
  { value: "creative-freedom", title: "Liberdade criativa", description: "A Sampatonica interpreta a marca e propõe a melhor direção." },
  { value: "unknown", title: "Ainda não sabemos", description: "Podemos definir essa direção juntos na proposta." },
];

function activationConceptFor(format: string | null) {
  switch (format) {
    case "sampling":
      return "Sampling de alto fluxo, desenhado para experimentação rápida e presença clara do produto.";
    case "hero-cocktail":
      return "Um cocktail protagonista desenvolvido em torno do produto, com serviço de alto fluxo e presença visual da marca.";
    case "short-menu":
      return "Carta curta de cocktails que traduz a marca sem perder velocidade de serviço.";
    case "brand-bar":
      return "Bar completo de marca, com carta própria e operação desenhada para a experiência.";
    case "recommend":
      return "Experiência de marca desenhada pela Sampatonica a partir do produto, público e ritmo da ativação.";
    default:
      return "Experiência de marca desenhada para conectar produto, serviço e público.";
  }
}

/** Dissolve as quatro bordas da imagem no fundo do site, para não parecer uma imagem solta. */
const SHAKER_MASK =
  "linear-gradient(to right, transparent 0%, #000 16%, #000 84%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 12%, #000 90%, transparent 100%)";

function money(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
}

function ChoiceButton({
  active,
  title,
  description,
  disabled,
  onClick,
}: {
  active: boolean;
  title: string;
  description?: string | undefined;
  disabled?: boolean | undefined;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      className={[
        "relative min-h-20 border px-5 py-4 text-left transition-all duration-300",
        disabled ? "cursor-not-allowed opacity-35" : "",
        active
          ? "border-amber bg-amber text-ink"
          : disabled
            ? "border-ink-border bg-transparent text-ink-foreground"
            : "border-ink-border bg-transparent text-ink-foreground hover:border-ink-foreground/40 hover:bg-ink-foreground/[0.04]",
      ].join(" ")}
    >
      <span className="block text-sm font-medium">{title}</span>
      {description && (
        <span
          className={["mt-2 block text-xs leading-relaxed", active ? "text-ink/70" : "text-ink-muted"].join(" ")}
        >
          {description}
        </span>
      )}
      {active && <Check className="absolute top-4 right-4 h-4 w-4" />}
    </button>
  );
}

/** Chamada exibida na Home — leva para /crie-seu-bar. */
export function BarBuilderTeaser() {
  return (
    <section id="build-your-bar" className="scroll-mt-20 bg-ink text-ink-foreground">
      <div className="container-editorial grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_0.9fr] lg:items-end">
        <div>
          <p className="eyebrow text-amber">Experiência interativa</p>
          <h2 className="mt-5 max-w-3xl text-4xl leading-[1.04] md:text-[4.3rem]">O que vamos servir?</h2>
          <p className="mt-7 max-w-xl text-sm leading-[1.8] text-ink-muted md:text-base">
            Em poucos passos, a Sampatonica cria uma primeira direção de bar e uma estimativa de investimento.
          </p>
        </div>
        <div className="lg:justify-self-end">
          <Link
            to="/crie-seu-bar"
            className="inline-flex min-h-12 items-center gap-3 bg-amber px-7 text-[0.72rem] font-semibold tracking-[0.16em] text-ink uppercase transition-opacity hover:opacity-85"
          >
            Criar meu bar
            <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-ink-muted">Sem cadastro. Sem compromisso.</p>
        </div>
      </div>
    </section>
  );
}

export function BarBuilder({ autoStart = false }: { autoStart?: boolean } = {}) {
  const [started, setStarted] = useState(autoStart);
  const [step, setStep] = useState(0);
  const [eventType, setEventType] = useState<EventType | null>(null);
  const [pax, setPax] = useState<number | null>(null);
  const [customPax, setCustomPax] = useState("");
  const [durationHours, setDurationHours] = useState<number | null>(null);
  const [experience, setExperience] = useState<Experience | null>(null);
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [alcoholProvider, setAlcoholProvider] = useState<AlcoholProvider | null>(null);
  const [scope, setScope] = useState<Scope | null>("full");
  const [audience, setAudience] = useState<Audience | null>(null);
  const [activationObjective, setActivationObjective] = useState<string | null>(null);
  const [activationProductRole, setActivationProductRole] = useState<string | null>(null);
  const [activationServiceFormat, setActivationServiceFormat] = useState<string | null>(null);
  const [location, setLocation] = useState("A confirmar");
  const [personality, setPersonality] = useState<Personality>("classic");
  const [permission, setPermission] = useState<MotionPermission>("idle");
  const [shakeCount, setShakeCount] = useState(0);
  const [shakePulse, setShakePulse] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [loadingResult, setLoadingResult] = useState(false);
  const [result, setResult] = useState<BarEstimate | null>(null);

  const lastAcceleration = useRef<{ x: number; y: number; z: number } | null>(null);
  const lastShakeAt = useRef(0);
  const shakeWindowStartedAt = useRef(0);
  const dragging = useRef(false);
  const lastPointerX = useRef(0);
  const dragTravel = useRef(0);

  const effectivePax = customPax.trim() !== "" ? Number(customPax) : pax;
  const isBrandActivation = eventType === "brand";
  const isPublicActivation = isBrandActivation && audience === "public";
  const stepKeys: StepKey[] = isBrandActivation
    ? isPublicActivation
      ? ["event", "objective", "audience", "duration", "role", "provider"]
      : ["event", "objective", "audience", "pax", "duration", "role", "provider"]
    : ["event", "pax", "duration", "experience", "drinks", "provider"];
  const questionCount = stepKeys.length;
  const currentStep = stepKeys[step];
  const profile = eventType ? eventProfiles[eventType] : null;
  const availableExperiences = experienceOptions.filter((option) => !profile || profile.experiences.includes(option.value));
  const activationReady =
    !isBrandActivation || (activationObjective !== null && activationProductRole !== null && audience !== null);
  const activationObjectiveLabel =
    activationObjectiveOptions.find((option) => option.value === activationObjective)?.title ?? "";
  const activationProductRoleLabel =
    activationProductRoleOptions.find((option) => option.value === activationProductRole)?.title ?? "";
  const activationConcept = activationConceptFor(activationServiceFormat);

  const ready =
    eventType !== null &&
    (isPublicActivation || (effectivePax !== null && Number.isFinite(effectivePax) && effectivePax >= 10)) &&
    durationHours !== null &&
    experience !== null &&
    drinks.length > 0 &&
    alcoholProvider !== null &&
    scope !== null &&
    activationReady;

  const toggleDrink = (drink: Drink) => {
    setDrinks((current) => {
      if (drink === "recommend") return current.includes("recommend") ? [] : ["recommend"];
      const withoutRecommend = current.filter((item) => item !== "recommend");
      if (withoutRecommend.includes(drink)) return withoutRecommend.filter((item) => item !== drink);
      return [...withoutRecommend, drink];
    });
  };

  // Ao trocar o tipo de evento, descarta respostas que deixam de fazer sentido.
  const selectEvent = (next: EventType) => {
    setEventType(next);
    const nextProfile = eventProfiles[next];
    if (pax !== null && !nextProfile.pax.includes(pax)) setPax(null);
    if (durationHours !== null && !nextProfile.durations.includes(durationHours)) setDurationHours(null);
    if (experience !== null && !nextProfile.experiences.includes(experience)) setExperience(null);
    setAlcoholProvider(null);
  };

  const reset = () => {
    setStarted(autoStart ? true : false);
    setStep(0);
    setEventType(null);
    setPax(null);
    setCustomPax("");
    setDurationHours(null);
    setExperience(null);
    setDrinks([]);
    setAlcoholProvider(null);
    setScope("full");
    setAudience(null);
    setActivationObjective(null);
    setActivationProductRole(null);
    setActivationServiceFormat(null);
    setLocation("A confirmar");
    setPersonality("classic");
    setPermission("idle");
    setShakeCount(0);
    setShakePulse(0);
    setDragX(0);
    setLoadingResult(false);
    setResult(null);
    dragTravel.current = 0;
  };

  const reveal = async () => {
    if (!ready || !eventType || (!effectivePax && !isPublicActivation) || !durationHours || !experience || !alcoholProvider || !scope || loadingResult)
      return;
    setLoadingResult(true);
    setShakePulse((value) => value + 1);
    try {
      const estimate = await estimateBar({
        data: {
          eventType,
          audience: isPublicActivation ? "public" : "private",
          ...(isPublicActivation || !effectivePax ? {} : { pax: effectivePax }),
          durationHours,
          experience,
          drinks,
          alcoholProvider,
          scope,
          location: location.trim(),
          personality,
        },
      });
      window.localStorage.setItem(
        "sampatonica-bar-builder",
        JSON.stringify({
          eventType,
          audience: isPublicActivation ? "public" : "private",
          pax: isPublicActivation ? null : effectivePax,
          durationHours,
          experience,
          drinks,
          alcoholProvider,
          scope,
          location: location.trim(),
          personality,
          estimate,
        }),
      );
      window.setTimeout(() => {
        setResult(estimate);
        setLoadingResult(false);
      }, 220);
    } catch (error) {
      console.error(error);
      setLoadingResult(false);
    }
  };

  const registerShake = () => {
    const now = Date.now();
    if (shakeWindowStartedAt.current === 0 || now - shakeWindowStartedAt.current > 1800) {
      shakeWindowStartedAt.current = now;
      setShakeCount(1);
      setShakePulse((value) => value + 1);
      return;
    }
    setShakeCount((current) => {
      const next = current + 1;
      setShakePulse((value) => value + 1);
      if (next >= 4) {
        window.setTimeout(() => {
          void reveal();
        }, 120);
      }
      return next;
    });
  };

  useEffect(() => {
    if (permission !== "granted" || result !== null || typeof window === "undefined") return;
    const handleMotion = (event: DeviceMotionEvent) => {
      const a = event.accelerationIncludingGravity;
      if (a?.x == null || a?.y == null || a?.z == null) return;
      const current = { x: a.x, y: a.y, z: a.z };
      const previous = lastAcceleration.current;
      lastAcceleration.current = current;
      if (!previous) return;
      const dx = current.x - previous.x;
      const dy = current.y - previous.y;
      const dz = current.z - previous.z;
      const impulse = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const now = Date.now();
      if (impulse > 11 && now - lastShakeAt.current > 130) {
        lastShakeAt.current = now;
        registerShake();
      }
    };
    window.addEventListener("devicemotion", handleMotion, { passive: true });
    return () => {
      window.removeEventListener("devicemotion", handleMotion);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [permission, result, ready, loadingResult]);

  const enableShake = async () => {
    if (typeof window === "undefined") return;
    if (!("DeviceMotionEvent" in window)) {
      setPermission("unavailable");
      return;
    }
    try {
      setPermission("requesting");
      const MotionEvent = window.DeviceMotionEvent as unknown as {
        requestPermission?: () => Promise<"granted" | "denied">;
      };
      if (typeof MotionEvent.requestPermission === "function") {
        const permissionResult = await MotionEvent.requestPermission();
        setPermission(permissionResult === "granted" ? "granted" : "denied");
        return;
      }
      setPermission("granted");
    } catch {
      setPermission("denied");
    }
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (result || loadingResult) return;
    dragging.current = true;
    lastPointerX.current = event.clientX;
    dragTravel.current = 0;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging.current || result || loadingResult) return;
    const delta = event.clientX - lastPointerX.current;
    lastPointerX.current = event.clientX;
    dragTravel.current += Math.abs(delta);
    setDragX((current) => Math.max(-72, Math.min(72, current + delta)));
    if (Math.abs(delta) > 7) setShakePulse((value) => value + 1);
    if (dragTravel.current > 360) {
      dragging.current = false;
      void reveal();
    }
  };

  const onPointerUp = () => {
    dragging.current = false;
    setDragX(0);
  };

  const canContinue = (() => {
    switch (currentStep) {
      case "event":
        return eventType !== null;
      case "objective":
        return activationObjective !== null;
      case "audience":
        return audience !== null;
      case "pax":
        return effectivePax !== null && Number.isFinite(effectivePax) && effectivePax >= 10;
      case "duration":
        return durationHours !== null;
      case "role":
        return activationProductRole !== null;
      case "experience":
        return experience !== null;
      case "drinks":
        return drinks.length > 0;
      case "provider":
        return alcoholProvider !== null;
      default:
        return false;
    }
  })();

  if (!started) {
    return (
      <section id="build-your-bar" className="scroll-mt-20 bg-ink text-ink-foreground">
        <div className="container-editorial grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div>
            <p className="eyebrow text-amber">Experiência interativa</p>
            <h2 className="mt-5 max-w-3xl text-4xl leading-[1.04] md:text-[4.3rem]">O que vamos servir?</h2>
            <p className="mt-7 max-w-xl text-sm leading-[1.85] text-ink-muted md:text-base">
              Conte um pouco sobre o evento. Em menos de um minuto, a Sampatonica monta uma primeira direção de bar e
              uma estimativa de investimento.
            </p>
          </div>
          <div className="lg:justify-self-end">
            <button
              type="button"
              onClick={() => setStarted(true)}
              className="inline-flex min-h-12 items-center gap-3 bg-amber px-7 text-[0.72rem] font-semibold tracking-[0.16em] text-ink uppercase transition-opacity hover:opacity-85"
            >
              Criar meu bar
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-ink-muted">Sem cadastro. Sem compromisso.</p>
          </div>
        </div>
      </section>
    );
  }

  const prepareProposalHandoff = () => {
    if (typeof window === "undefined" || !result || !eventType || (!effectivePax && !isPublicActivation) || !durationHours || !alcoholProvider)
      return;
    const eventKey = String(eventType);
    const projectType =
      eventKey === "corporate"
        ? "Evento corporativo"
        : eventKey === "brand"
          ? "Ativação de marca"
          : eventKey === "masterclass"
            ? "Masterclass ou experiência"
            : eventKey === "wedding"
              ? "Casamento"
              : eventKey === "private"
                ? "Celebração privada"
                : "Outro";
    const proposalPrefill = {
      version: 1,
      source: "bar-builder",
      createdAt: new Date().toISOString(),
      projectType,
      eventType: eventKey,
      audience: isPublicActivation ? "public" : "private",
      pax: isPublicActivation ? null : effectivePax,
      durationHours,
      alcoholProvider,
      alcoholProviderLabel: result.alcoholProviderLabel,
      estimate:
        result.priceMode === "estimate" && result.estimatedLow !== null && result.estimatedHigh !== null
          ? {
              low: result.estimatedLow,
              high: result.estimatedHigh,
              perGuestLow: result.pricePerGuestLow,
              perGuestHigh: result.pricePerGuestHigh,
            }
          : null,
      recommendation: isBrandActivation ? activationConcept : result.format,
      ...(isBrandActivation
        ? {
            activation: {
              objective: activationObjective,
              objectiveLabel: activationObjectiveLabel,
              productRole: activationProductRole,
              productRoleLabel: activationProductRoleLabel,
            },
          }
        : {
            general: {
              experience,
              drinks,
              scope,
              drinkDirection: result.drinkDirection,
              scopeSummary: result.scopeSummary,
            },
          }),
    };
    window.localStorage.setItem("sampatonica-proposal-prefill", JSON.stringify(proposalPrefill));
  };

  if (result && ready && (effectivePax || isPublicActivation)) {
    return (
      <section id="build-your-bar" className="scroll-mt-20 bg-ink text-ink-foreground">
        <div className="container-editorial py-10 md:py-16">
          <div className="mx-auto max-w-5xl">
            <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
              <div>
                <p className="eyebrow text-amber">
                  {isBrandActivation ? "Sua Ativação Sampatonica" : "Seu Bar Sampatonica"}
                </p>
                <h2 className="mt-5 font-display text-5xl leading-[0.95] md:text-6xl">
                  {isPublicActivation ? "Aberta ao público" : `${effectivePax} ${isBrandActivation ? "pessoas servidas" : "pessoas"}`}
                  <span className="mt-2 block text-ink-muted">{durationHours} horas</span>
                </h2>
                <div className="mt-7 hidden border-t border-ink-border pt-6 lg:block">
                  <p className="eyebrow text-ink-muted">
                    {isBrandActivation ? "Conceito recomendado" : "Formato recomendado"}
                  </p>
                  <p className="mt-3 max-w-sm text-base leading-[1.55]">
                    {isBrandActivation ? activationConcept : result.format}
                  </p>
                </div>
              </div>

              <div className="border border-ink-border p-6 md:p-8">
                <p className="eyebrow text-amber">Investimento estimado</p>
                {result.priceMode === "estimate" ? (
                  <>
                    <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-end gap-3">
                      <p className="font-display text-[clamp(2.15rem,9vw,4.5rem)] leading-none tracking-[-0.04em]">
                        {money(result.estimatedLow ?? 0)}
                      </p>
                      <span className="pb-1 text-sm text-ink-muted">—</span>
                      <p className="text-right font-display text-[clamp(2.15rem,9vw,4.5rem)] leading-none tracking-[-0.04em]">
                        {money(result.estimatedHigh ?? 0)}
                      </p>
                    </div>
                    {result.publicActivation && (
                      <p className="mt-4 text-sm text-ink-muted">referência para 1 estação de ativação padrão</p>
                    )}
                    {result.pricePerGuestLow !== null && result.pricePerGuestHigh !== null && (
                      <p className="mt-4 text-sm text-ink-muted">
                        aproximadamente {money(result.pricePerGuestLow)} –{" "}
                        {money(result.pricePerGuestHigh)} por pessoa
                      </p>
                    )}
                  </>
                ) : (
                  <div className="mt-5">
                    <p className="font-display text-3xl leading-tight md:text-4xl">Estimativa personalizada</p>
                    <p className="mt-4 max-w-xl text-sm leading-[1.7] text-ink-muted">
                      Este formato precisa ser calculado por itens e quantidades antes de apresentar um valor.
                    </p>
                  </div>
                )}

                <div className="mt-7 grid gap-3 sm:grid-cols-[1fr_auto]">
                  <a
                    href="/?origem=bar-builder#proposta"
                    onClick={prepareProposalHandoff}
                    className="inline-flex min-h-14 items-center justify-center gap-3 bg-amber px-6 text-center text-[0.7rem] font-semibold tracking-[0.16em] text-ink uppercase"
                  >
                    Transformar em proposta
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex min-h-14 items-center justify-center gap-2 border border-ink-border px-5 text-[0.68rem] font-semibold tracking-[0.14em] uppercase"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Recomeçar
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 border-y border-ink-border sm:grid-cols-3 lg:grid-cols-5">
              <div className="border-r border-b border-ink-border p-4 sm:border-b-0 md:p-5">
                <p className="eyebrow text-ink-muted">{isBrandActivation ? "Objetivo" : "Carta"}</p>
                <p className="mt-2 text-sm">
                  {isBrandActivation ? (
                    activationObjectiveLabel
                  ) : (
                    <>
                      ~{result.cocktailCount} cocktails
                      {result.includeZeroProof ? " + sem álcool" : ""}
                    </>
                  )}
                </p>
              </div>
              <div className="border-b border-ink-border p-4 sm:border-r sm:border-b-0 md:p-5">
                <p className="eyebrow text-ink-muted">Bartenders</p>
                <p className="mt-2 text-sm">{result.bartenders}</p>
              </div>
              <div className="border-r border-ink-border p-4 sm:border-r md:p-5">
                <p className="eyebrow text-ink-muted">Apoio</p>
                <p className="mt-2 text-sm">{result.backBar > 0 ? result.backBar : "Não necessário"}</p>
              </div>
              <div className="border-r border-ink-border p-4 md:p-5">
                <p className="eyebrow text-ink-muted">Produção</p>
                <p className="mt-2 text-sm">{result.producer ? "Recomendada" : "Conforme operação"}</p>
              </div>
              <div className="col-span-2 border-t border-ink-border p-4 sm:col-span-1 sm:border-t-0 md:p-5">
                <p className="eyebrow text-ink-muted">Destilados</p>
                <p className="mt-2 text-sm">{alcoholProvider === "client" ? "Cliente / marca" : "Sampatonica"}</p>
              </div>
            </div>

            <div className="mt-8 lg:hidden">
              <p className="eyebrow text-ink-muted">
                {isBrandActivation ? "Conceito recomendado" : "Formato recomendado"}
              </p>
              <p className="mt-3 max-w-2xl text-lg leading-[1.5]">
                {isBrandActivation ? activationConcept : result.format}
              </p>
            </div>

            <details className="group mt-8 border-y border-ink-border">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-4 text-[0.7rem] font-semibold tracking-[0.15em] uppercase">
                Ver detalhes da operação
                <span className="text-xl font-light text-ink-muted transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="grid gap-8 border-t border-ink-border py-8 md:grid-cols-2">
                <div>
                  <p className="eyebrow text-ink-muted">{isBrandActivation ? "Ativação" : "Direção da carta"}</p>
                  {isBrandActivation ? (
                    <div className="mt-4 space-y-4">
                      <div>
                        <p className="text-xs tracking-[0.12em] text-ink-muted uppercase">Objetivo</p>
                        <p className="mt-2 text-sm">{activationObjectiveLabel}</p>
                      </div>
                      <div>
                        <p className="text-xs tracking-[0.12em] text-ink-muted uppercase">Produto</p>
                        <p className="mt-2 text-sm">{activationProductRoleLabel}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {result.drinkDirection.map((drink) => (
                        <span key={drink} className="border border-ink-border px-3 py-2 text-xs">
                          {drink}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="mt-7 text-sm leading-[1.7] text-ink-muted">{result.alcoholProviderLabel}</p>
                </div>
                <div>
                  <p className="eyebrow text-ink-muted">Escopo</p>
                  <div className="mt-4 grid gap-2">
                    {result.scopeSummary.map((item) => (
                      <p key={item} className="flex items-start gap-3 text-sm text-ink-muted">
                        <span className="text-amber">✓</span>
                        {item}
                      </p>
                    ))}
                  </div>
                  {isBrandActivation && (
                    <p className="mt-6 text-xs leading-[1.7] text-ink-muted">
                      A estimativa considera a experiência e a operação de bar. Cenografia, produção física e materiais
                      personalizados são dimensionados na proposta.
                    </p>
                  )}
                </div>
              </div>
            </details>

            <p className="mt-6 max-w-3xl text-xs leading-[1.7] text-ink-muted">{result.note}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="build-your-bar" className="scroll-mt-20 bg-ink text-ink-foreground">
      <div className="container-editorial py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          {step < questionCount ? (
            <>
              <div className="mb-9 flex items-center justify-between gap-6">
                <p className="eyebrow text-amber">Crie seu bar</p>
                <p className="text-xs tracking-[0.16em] text-ink-muted uppercase">
                  {step + 1} / {questionCount}
                </p>
              </div>
              <div className="mb-11 h-px bg-ink-border">
                <div
                  className="h-px bg-amber transition-[width] duration-500"
                  style={{ width: `${((step + 1) / questionCount) * 100}%` }}
                />
              </div>

              {currentStep === "event" && (
                <>
                  <h2 className="text-3xl leading-tight md:text-5xl">Que tipo de evento estamos criando?</h2>
                  <div className="mt-9 grid gap-2 sm:grid-cols-2">
                    {eventOptions.map((option) => (
                      <ChoiceButton
                        key={option.value}
                        active={eventType === option.value}
                        title={option.title}
                        description={option.description}
                        disabled={option.disabled}
                        onClick={() => selectEvent(option.value)}
                      />
                    ))}
                  </div>
                </>
              )}

              {currentStep === "pax" && (
                <>
                  <h2 className="text-3xl leading-tight md:text-5xl">
                    {isBrandActivation
                      ? "Quantas pessoas devem ser servidas?"
                      : "Quantas pessoas você espera receber?"}
                  </h2>
                  <p className="mt-5 text-sm leading-relaxed text-ink-muted">
                    Isso ajuda a dimensionar equipe, velocidade de serviço e estrutura.
                  </p>
                  <div className="mt-9 grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {(profile?.pax ?? []).map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => {
                          setPax(value);
                          setCustomPax("");
                        }}
                        className={[
                          "min-h-14 border text-sm transition-colors",
                          pax === value && customPax === ""
                            ? "border-amber bg-amber text-ink"
                            : "border-ink-border hover:border-ink-foreground/40",
                        ].join(" ")}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                  <label className="mt-7 block">
                    <span className="eyebrow text-ink-muted">Outro número</span>
                    <input
                      type="number"
                      min="10"
                      max="5000"
                      inputMode="numeric"
                      value={customPax}
                      onChange={(event) => {
                        setCustomPax(event.target.value);
                        setPax(null);
                      }}
                      placeholder="Ex.: 120"
                      className="mt-3 min-h-14 w-full border border-ink-border bg-transparent px-4 text-base outline-none transition-colors focus:border-amber"
                    />
                  </label>
                </>
              )}

              {currentStep === "duration" && (
                <>
                  <h2 className="text-3xl leading-tight md:text-5xl">
                    {isBrandActivation
                      ? "Por quanto tempo a ativação acontece?"
                      : "Por quanto tempo o bar estará aberto?"}
                  </h2>
                  <div className="mt-9 grid grid-cols-3 gap-2 sm:grid-cols-5">
                    {(profile?.durations ?? []).map((hours) => (
                      <button
                        key={hours}
                        type="button"
                        onClick={() => setDurationHours(hours)}
                        className={[
                          "min-h-16 border text-sm transition-colors",
                          durationHours === hours
                            ? "border-amber bg-amber text-ink"
                            : "border-ink-border hover:border-ink-foreground/40",
                        ].join(" ")}
                      >
                        {hours}h
                      </button>
                    ))}
                  </div>
                </>
              )}

              {currentStep === "experience" && (
                <>
                  <h2 className="text-3xl leading-tight md:text-5xl">Que experiência você quer oferecer?</h2>
                  <div className="mt-9 grid gap-2 sm:grid-cols-2">
                    {availableExperiences.map((option) => (
                      <ChoiceButton
                        key={option.value}
                        active={experience === option.value}
                        title={option.title}
                        description={option.description}
                        onClick={() => setExperience(option.value)}
                      />
                    ))}
                  </div>
                </>
              )}

              {currentStep === "drinks" && (
                <>
                  <h2 className="text-3xl leading-tight md:text-5xl">Quais bebidas devem orientar a carta?</h2>
                  <p className="mt-5 text-sm leading-relaxed text-ink-muted">Você pode escolher mais de uma.</p>
                  <div className="mt-9 grid gap-2 sm:grid-cols-2">
                    {drinkOptions.map((option) => (
                      <ChoiceButton
                        key={option.value}
                        active={drinks.includes(option.value)}
                        title={option.title}
                        onClick={() => toggleDrink(option.value)}
                      />
                    ))}
                  </div>
                </>
              )}

              {currentStep === "provider" && (
                <>
                  <h2 className="text-3xl leading-tight md:text-5xl">Quem fornece os destilados principais?</h2>
                  <p className="mt-5 text-sm leading-relaxed text-ink-muted">
                    Essa informação muda bastante o investimento.
                  </p>
                  <div className="mt-9 grid gap-2 sm:grid-cols-2">
                    {providerOptionsFor(eventType).map((option) => (
                      <ChoiceButton
                        key={option.value}
                        active={alcoholProvider === option.value}
                        title={option.title}
                        description={option.description}
                        onClick={() => setAlcoholProvider(option.value)}
                      />
                    ))}
                  </div>
                </>
              )}

              {currentStep === "objective" && (
                <>
                  <h2 className="text-3xl leading-tight md:text-5xl">Qual é o objetivo da ativação?</h2>
                  <p className="mt-5 text-sm leading-relaxed text-ink-muted">
                    Isso define como produto, serviço e experiência devem trabalhar juntos.
                  </p>
                  <div className="mt-9 grid gap-2 sm:grid-cols-2">
                    {activationObjectiveOptions.map((option) => (
                      <ChoiceButton
                        key={option.value}
                        active={activationObjective === option.value}
                        title={option.title}
                        description={option.description}
                        onClick={() => {
                          setActivationObjective(option.value);
                          setActivationServiceFormat("short-menu");
                          setExperience("full");
                          setDrinks(["recommend"]);
                          setScope("full");
                        }}
                      />
                    ))}
                  </div>
                </>
              )}

              {currentStep === "audience" && (
                <>
                  <h2 className="text-3xl leading-tight md:text-5xl">A ativação será aberta ao público?</h2>
                  <p className="mt-5 text-sm leading-relaxed text-ink-muted">
                    Em ações abertas ao público não dá para saber quantas pessoas passarão pelo bar.
                  </p>
                  <div className="mt-9 grid gap-2 sm:grid-cols-2">
                    {audienceOptions.map((option) => (
                      <ChoiceButton
                        key={option.value}
                        active={audience === option.value}
                        title={option.title}
                        description={option.description}
                        onClick={() => setAudience(option.value)}
                      />
                    ))}
                  </div>
                </>
              )}

              {currentStep === "role" && (
                <>
                  <h2 className="text-3xl leading-tight md:text-5xl">Como o produto entra na experiência?</h2>
                  <div className="mt-9 grid gap-2 sm:grid-cols-2">
                    {activationProductRoleOptions.map((option) => (
                      <ChoiceButton
                        key={option.value}
                        active={activationProductRole === option.value}
                        title={option.title}
                        description={option.description}
                        onClick={() => setActivationProductRole(option.value)}
                      />
                    ))}
                  </div>
                </>
              )}

              <div className="mt-11 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => (step === 0 ? setStarted(false) : setStep((current) => Math.max(0, current - 1)))}
                  className="inline-flex min-h-11 items-center gap-2 text-[0.7rem] font-semibold tracking-[0.15em] text-ink-muted uppercase"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Voltar
                </button>
                <button
                  type="button"
                  disabled={!canContinue}
                  onClick={() => setStep((current) => Math.min(current + 1, questionCount))}
                  className="inline-flex min-h-12 items-center gap-2 bg-amber px-7 text-[0.72rem] font-semibold tracking-[0.16em] text-ink uppercase disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Continuar
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </>
          ) : (
            <div
              ref={(node) => {
                if (!node) return;
                if (node.dataset["revealAutoScroll"] === "done") return;
                node.dataset["revealAutoScroll"] = "done";
                requestAnimationFrame(() => {
                  requestAnimationFrame(() => {
                    const header = document.querySelector("header");
                    const headerHeight = header instanceof HTMLElement ? header.getBoundingClientRect().height : 0;
                    const targetTop = window.scrollY + node.getBoundingClientRect().top - headerHeight - 12;
                    window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
                  });
                });
              }}
              data-reveal-auto-scroll="pending"
              className="text-center"
            >
              <div className="relative left-1/2 w-screen -translate-x-1/2 md:left-auto md:mx-auto md:w-full md:max-w-3xl md:translate-x-0">
                <div
                  role="presentation"
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onPointerCancel={onPointerUp}
                  className="flex w-full touch-none cursor-grab select-none justify-center overflow-hidden bg-ink active:cursor-grabbing"
                >
                  <img
                    src="/sampatonica-shaker-reveal-approved.png"
                    alt="Agite seu celular como uma coqueteleira para revelar sua festa."
                    draggable={false}
                    className="pointer-events-none mx-auto block h-auto w-auto max-h-[56svh] max-w-[calc(100vw-2rem)] select-none object-contain md:max-h-[70vh] md:max-w-full"
                    style={{
                      maskImage: SHAKER_MASK,
                      WebkitMaskImage: SHAKER_MASK,
                      mixBlendMode: "lighten",
                      maskComposite: "intersect",
                      WebkitMaskComposite: "source-in",
                      transform: `translate3d(${dragX}px, 0, 0) rotate(${(shakePulse % 2 === 0 ? -1 : 1) * Math.min(shakePulse, 5) * 1.5}deg)`,
                      transition: dragging.current ? "none" : "transform 180ms cubic-bezier(.16,1,.3,1)",
                    }}
                  />
                </div>
              </div>

              {(loadingResult || shakeCount > 0) && (
                <p className="mx-auto mt-5 text-xs tracking-[0.14em] text-ink-muted uppercase">
                  {loadingResult ? "Montando sua festa…" : `${Math.min(shakeCount, 4)} / 4 movimentos`}
                </p>
              )}

              <div className="mt-9 flex flex-wrap justify-center gap-3">
                {permission !== "granted" && (
                  <button
                    type="button"
                    onClick={enableShake}
                    disabled={permission === "requesting" || loadingResult}
                    className="inline-flex min-h-12 items-center bg-amber px-7 text-[0.72rem] font-semibold tracking-[0.16em] text-ink uppercase disabled:opacity-50"
                  >
                    {permission === "requesting" ? "Solicitando…" : "Ativar movimento do iPhone"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => void reveal()}
                  disabled={loadingResult}
                  className="inline-flex min-h-12 items-center border border-ink-border px-7 text-[0.7rem] font-semibold tracking-[0.15em] uppercase disabled:opacity-50"
                >
                  Revelar sem movimento
                </button>
              </div>

              {permission === "granted" && (
                <p className="mt-5 text-xs text-amber">Movimento ativado. Agora agite o iPhone.</p>
              )}
              {permission === "denied" && (
                <p className="mt-5 text-xs text-ink-muted">
                  A permissão de movimento não foi concedida. Arraste a coqueteleira ou use o botão.
                </p>
              )}

              <button
                type="button"
                onClick={() => setStep(questionCount - 1)}
                className="mt-10 inline-flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.15em] text-ink-muted uppercase"
              >
                <ArrowLeft className="h-4 w-4" />
                Alterar minhas escolhas
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
