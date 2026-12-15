import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/**
 * Estimativa do "Crie seu bar".
 * Roda SOMENTE no servidor (server function): a tabela de preços nunca é
 * enviada ao navegador — o visitante recebe apenas o resultado.
 */

const inputSchema = z.object({
  eventType: z.enum(["corporate", "brand", "wedding", "private", "masterclass"]),
  /** Ativação de marca aberta ao público não tem número de convidados: usa-se uma estação padrão. */
  audience: z.enum(["private", "public"]).default("private"),
  pax: z.number().int().min(10).max(5000).optional(),
  durationHours: z.number().min(1).max(12),
  experience: z.enum(["fast", "full", "authorial", "brand", "recommend"]),
  drinks: z
    .array(
      z.enum(["gin", "vodka", "tequila", "whisky", "rum-cachaca", "sparkling", "zero-proof", "recommend"]),
    )
    .min(1)
    .max(8),
  alcoholProvider: z.enum(["sampatonica", "client", "recommend"]),
  scope: z.enum(["full", "bar-team", "team-only", "rental", "recommend"]),
  location: z.string().trim().min(2).max(160),
  personality: z.enum(["elegant", "vibrant", "classic", "unexpected"]),
}).refine((value) => value.audience === "public" || value.pax !== undefined, {
  message: "Informe o número de pessoas.",
  path: ["pax"],
});

/** Referência para ativações abertas ao público: 1 estação padrão (2 bartenders + 1 apoio). */
const PUBLIC_REFERENCE_PAX = 60;

export type BarEstimateInput = z.input<typeof inputSchema>;

export type BarEstimate = {
  format: string;
  /** Estimativa aproximada (exibida como "~N"). */
  cocktailCount: number;
  publicActivation: boolean;
  includeZeroProof: boolean;
  drinkDirection: string[];
  alcoholProviderLabel: string;
  bartenders: number;
  backBar: number;
  producer: boolean;
  priceMode: "estimate" | "manual";
  estimatedLow: number | null;
  estimatedHigh: number | null;
  pricePerGuestLow: number | null;
  pricePerGuestHigh: number | null;
  pricingLabel: string;
  scopeSummary: string[];
  note: string;
};

/**
 * Equipe por porte (regra operacional da Sampatonica, sempre uma estimativa):
 * - até 30 pessoas: 1 bartender;
 * - de 31 a 89: 2 bartenders; o apoio entra a partir de 50 e funciona como "coringa",
 *   cobrindo a diferença entre um bartender e outro (2 bartenders + 1 apoio dão conta até ~89);
 * - a partir de 90: o terceiro bartender e, depois, ~1 bartender a cada 30 pessoas.
 */
function bartendersForPax(pax: number) {
  if (pax <= 30) return 1;
  if (pax < 90) return 2;
  return Math.floor(pax / 30);
}

function backBarForPax(pax: number) {
  if (pax < 50) return 0;
  return Math.max(1, Math.ceil(pax / 120));
}

/**
 * Tamanho estimado da carta, sempre ligado aos destilados escolhidos:
 * cada base rende ~2 cocktails (~1 no menu rápido). O piso vem do tipo de evento.
 */
function menuSize(
  eventType: BarEstimateInput["eventType"],
  experience: BarEstimateInput["experience"],
  drinks: BarEstimateInput["drinks"],
) {
  const chosenBases = drinks.filter((d) => d !== "recommend" && d !== "zero-proof").length;
  const perBase = experience === "fast" ? 1 : 2;
  return Math.max(baseMenuSize(eventType, experience), chosenBases * perBase);
}

function baseMenuSize(eventType: BarEstimateInput["eventType"], experience: BarEstimateInput["experience"]) {
  if (experience === "fast") return 2;
  if (experience === "full") return 3;
  if (experience === "authorial") return 4;
  if (experience === "brand") return 4;
  if (eventType === "brand") return 4;
  if (eventType === "masterclass") return 3;
  return 3;
}

function isSignature(eventType: BarEstimateInput["eventType"], experience: BarEstimateInput["experience"]) {
  return eventType === "brand" || experience === "brand" || experience === "authorial";
}

function formatFor(input: BarEstimateInput) {
  if (input.eventType === "brand")
    return "Experiência de cocktails criada em torno da marca e de um drink protagonista.";
  if (input.eventType === "masterclass")
    return "Experiência conduzida com serviço dimensionado para degustação, apresentação e interação.";
  if (input.eventType === "wedding")
    return "Welcome drink seguido de uma operação de bar desenhada para acompanhar o ritmo da celebração.";
  if (input.eventType === "corporate") {
    if (input.experience === "fast")
      return "Bar enxuto, elegante e dimensionado para alta fluidez de serviço.";
    return "Operação de bar completa, equilibrando experiência, velocidade e consistência.";
  }
  return "Bar de cocktails desenhado sob medida para a celebração.";
}

const drinkLabels: Record<BarEstimateInput["drinks"][number], string> = {
  gin: "Gin",
  vodka: "Vodka",
  tequila: "Tequila",
  whisky: "Whisky",
  "rum-cachaca": "Rum / Cachaça",
  sparkling: "Espumante",
  "zero-proof": "Sem álcool",
  recommend: "Seleção Sampatonica",
};

function scopeSummary(scope: BarEstimateInput["scope"]) {
  if (scope === "full" || scope === "recommend")
    return [
      "Carta de cocktails",
      "Equipe de bar",
      "Mise en place",
      "Insumos",
      "Gelo",
      "Copos e taças",
      "Material de bar",
      "Logística e operação",
    ];
  if (scope === "bar-team")
    return [
      "Bar e estações de serviço",
      "Equipe de bar",
      "Mise en place operacional",
      "Material de bar",
    ];
  if (scope === "team-only")
    return ["Equipe de bar", "Coordenação de serviço", "Operação no evento"];
  return [
    "Copos e taças",
    "Utensílios",
    "Material de bar",
    "Dimensionamento conforme o evento",
  ];
}

function roundTo50(value: number) {
  return Math.round(value / 50) * 50;
}

/**
 * Curva de volume do mercado (Quote Brain interno).
 * O preço nunca é simplesmente pax × valor fixo.
 */
function marketVolumeFactor(pax: number) {
  if (pax <= 40) return 1;
  if (pax <= 80) return 0.95;
  if (pax <= 120) return 0.9;
  if (pax <= 200) return 0.85;
  if (pax <= 300) return 0.8;
  return 0.72;
}

/**
 * Ajustes de escopo verificados.
 * - Duração: 6% por hora em relação à base de 3 horas, entre 0,85 e 1,40.
 * - Carta: +4% por cocktail acima de 2, limitado a +20%.
 * - "Operação completa" inclui copos e logística (+3% cada).
 */
function marketScopeFactor(input: BarEstimateInput, cocktailCount: number) {
  let factor = 1;
  const durationFactor = Math.min(1.4, Math.max(0.85, 1 + 0.06 * (input.durationHours - 3)));
  factor *= durationFactor;
  const menuFactor = Math.min(1.2, 1 + 0.04 * Math.max(0, cocktailCount - 2));
  factor *= menuFactor;
  if (input.scope === "full" || input.scope === "recommend") {
    factor *= 1.03;
    factor *= 1.03;
  }
  return factor;
}

/**
 * Piso operacional verificado.
 * Só considera itens que o assistente público conhece: não assume gelo
 * especial, estrutura física de bar, deslocamento ou alimentação.
 */
function operationFloorBRL(
  input: BarEstimateInput,
  staffing: { bartenders: number; backBar: number; producer: boolean },
) {
  let floor = 1800;
  floor += staffing.bartenders * 480;
  floor += staffing.backBar * 360;
  if (staffing.producer) floor += 900;
  floor += Math.max(0, input.durationHours - 3) * 240;
  if (input.scope === "full" || input.scope === "recommend") floor += 400;
  const minimumBRL = input.eventType === "brand" ? 3500 : 2800;
  return Math.round(Math.max(minimumBRL, floor));
}

const BAR_STRUCTURE_BRL = 700;

/** Equipe: diária base de 6h + horas extras proporcionais. */
function teamCostBRL(
  hours: number,
  staffing: { bartenders: number; backBar: number; producer: boolean },
) {
  const extra = Math.max(0, hours - 6);
  const bartender = 450 + extra * 85;
  const barback = 270 + extra * 51;
  const supervisor = 600 + extra * 114;
  return (
    staffing.bartenders * bartender +
    staffing.backBar * barback +
    (staffing.producer ? supervisor : 0)
  );
}

/** Material de bar (utensílios, copos, apoio): interpolação por porte do evento. */
function materialBRL(pax: number) {
  if (pax <= 30) return Math.max(200, (pax / 30) * 300);
  if (pax <= 120) return 300 + ((pax - 30) / 90) * 200;
  if (pax <= 800) return 500 + ((pax - 120) / 680) * 1000;
  return (pax / 800) * 1500;
}

function scopeNote(scope: BarEstimateInput["scope"]) {
  const common =
    "Estimativa inicial para planejamento. Bebidas e insumos não estão incluídos; deslocamento, alimentação da equipe e necessidades específicas podem alterar o valor final.";
  if (scope === "team-only") return `${common} Considera apenas a equipe (bartenders, barback e supervisão).`;
  if (scope === "bar-team")
    return `${common} Considera equipe, estrutura de bar e material de bar.`;
  return `${common} Considera locação de material de bar; quantidades e logística são confirmadas na proposta.`;
}

export function calculateEstimate(rawInput: BarEstimateInput): BarEstimate {
  const publicActivation = rawInput.eventType === "brand" && rawInput.audience === "public";
  const pax = publicActivation ? PUBLIC_REFERENCE_PAX : (rawInput.pax ?? 0);
  const input = { ...rawInput, pax };
  const cocktailCount = menuSize(input.eventType, input.experience, input.drinks);
  const signature = isSignature(input.eventType, input.experience);
  const bartenders = bartendersForPax(input.pax);
  const backBar = backBarForPax(input.pax);
  const producer = input.pax >= 150 || (signature && input.pax >= 80);

  const selectedDrinks = input.drinks.includes("recommend")
    ? ["Seleção Sampatonica"]
    : input.drinks.map((drink) => drinkLabels[drink]);
  const includeZeroProof = input.drinks.includes("zero-proof");

  const baseLow = signature ? 90 : 70;
  const baseHigh = signature ? 125 : 95;
  const volume = marketVolumeFactor(input.pax);

  let lowBRL = baseLow * input.pax * volume;
  let highBRL = baseHigh * input.pax * volume;

  if (input.alcoholProvider === "client") {
    lowBRL *= 0.62;
    highBRL *= 0.62;
  }

  const scopeFactor = marketScopeFactor(input, cocktailCount);
  lowBRL *= scopeFactor;
  highBRL *= scopeFactor;

  const floorBRL = operationFloorBRL(input, { bartenders, backBar, producer });
  if (lowBRL < floorBRL) lowBRL = floorBRL;
  if (highBRL < lowBRL * 1.1) highBRL = lowBRL * 1.1;

  const fullService = input.scope === "full" || input.scope === "recommend";
  let estimatedLow: number;
  let estimatedHigh: number;
  if (fullService) {
    estimatedLow = roundTo50(lowBRL);
    estimatedHigh = roundTo50(highBRL);
  } else {
    const team = teamCostBRL(input.durationHours, { bartenders, backBar, producer });
    const material = materialBRL(input.pax);
    let base: number;
    let spread: number;
    if (input.scope === "team-only") {
      base = team;
      spread = 1.1;
    } else if (input.scope === "bar-team") {
      base = team + BAR_STRUCTURE_BRL + material;
      spread = 1.1;
    } else {
      base = material;
      spread = 1.25;
    }
    estimatedLow = roundTo50(base);
    estimatedHigh = Math.max(estimatedLow + 50, roundTo50(base * spread));
  }
  const pricePerGuestLow = publicActivation ? null : Math.round(estimatedLow / pax);
  const pricePerGuestHigh = publicActivation ? null : Math.round(estimatedHigh / pax);

  const alcoholProviderLabel =
    input.alcoholProvider === "client"
      ? "Destilados principais fornecidos pelo cliente / marca"
      : input.alcoholProvider === "recommend"
        ? "Estimativa considerando destilados fornecidos pela Sampatonica"
        : "Destilados principais fornecidos pela Sampatonica";

  return {
    format: formatFor(input),
    cocktailCount,
    publicActivation,
    includeZeroProof,
    drinkDirection: selectedDrinks,
    alcoholProviderLabel,
    bartenders,
    backBar,
    producer,
    priceMode: "estimate",
    estimatedLow,
    estimatedHigh,
    pricePerGuestLow,
    pricePerGuestHigh,
    pricingLabel: signature ? "Experiência signature / ativação" : "Operação premium Sampatonica",
    scopeSummary: scopeSummary(input.scope),
    note: publicActivation
      ? `Estimativa para uma estação de ativação aberta ao público, com a duração informada. ${alcoholProviderLabel}. Como o público não é fechado, o investimento final depende do número de estações, do fluxo esperado, do local e da estrutura da marca.`
      : fullService
        ? `Estimativa inicial para planejamento. ${alcoholProviderLabel}. Estrutura do espaço, acesso, carta final, gelo especial, estrutura física de bar, deslocamentos e necessidades específicas podem alterar o investimento final.`
        : scopeNote(input.scope),
  };
}

export const estimateBar = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => inputSchema.parse(input))
  .handler(async ({ data }) => calculateEstimate(data));
