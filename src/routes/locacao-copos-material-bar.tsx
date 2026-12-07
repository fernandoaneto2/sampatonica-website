import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl, landingSchema, shareImageMeta } from "@/lib/seo";
import { LandingPage, type LandingContent } from "@/components/site/landing-page";

const TITLE = "Locação de Copos, Taças e Material de Bar em São Paulo | Sampatonica";
const DESCRIPTION =
  "Locação de taças, copos, utensílios e equipamentos de bar para eventos em São Paulo — inclusive sem contratar a operação completa de coquetelaria.";

export const Route = createFileRoute("/locacao-copos-material-bar")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/locacao-copos-material-bar") },
      ...shareImageMeta,
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/locacao-copos-material-bar") }],
    scripts: [landingSchema("/locacao-copos-material-bar", TITLE, DESCRIPTION)],
  }),
  component: () => <LandingPage content={content} />,
});

const content: LandingContent = {
  solution: "locacao",
  eyebrow: "Locação de copos & material de bar",
  h1: "Copos, taças e material de bar para o seu evento.",
  intro:
    "Locação de taças, copos, utensílios e equipamentos de bar para eventos — disponível também quando você não precisa da operação completa de coquetelaria.",
  proof:
    "Locação integrada à experiência da Sampatonica em montagem e operação de bar para eventos.",
  listTitle: "O que pode ser locado",
  list: [
    "Taças e copos para coquetéis, vinho, espumante, água e long drinks",
    "Utensílios de bar: shakers, mixing glass, coadores, dosadores, pinças",
    "Equipamentos de apoio para o bar e para o serviço",
    "Material de mise en place e organização de balcão",
    "Consultoria rápida de quantidade por número de convidados",
  ],
  blocks: [
    {
      title: "Só o material",
      text: "Você já tem equipe ou buffet e precisa apenas de cristaleria e utensílios no padrão certo.",
    },
    {
      title: "Material + operação",
      text: "Quando faz sentido, o mesmo pedido vira um projeto de bar completo com equipe e carta.",
    },
    {
      title: "Quantidade correta",
      text: "Indicamos o volume por convidado e por tipo de serviço, para evitar falta e excesso.",
    },
    {
      title: "Logística",
      text: "Entrega, montagem e retirada combinadas com o cronograma do evento e as regras do espaço.",
    },
  ],
  closingTitle: "Consulte disponibilidade para a sua data.",
  closingText:
    "Envie tipo de material, quantidade aproximada, data e local. Respondemos com o que está disponível e como funciona a logística — sem necessidade de contratar a operação de bar.",
  defaultTipo: "Locação de copos e material",
  ctaLabel: "Consultar locação",
};
