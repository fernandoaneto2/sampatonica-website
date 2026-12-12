/**
 * SEO helpers — domínio canônico, Open Graph e JSON-LD.
 * Alterar SITE_URL aqui atualiza canonical, og:url, og:image e sitemap lógico.
 */
export const SITE_URL = "https://sampatonica.bar";
export const SITE_NAME = "Sampatonica";
/** Variações de escrita do nome que as pessoas digitam no Google. */
export const BRAND_ALIASES = ["Sampa Tônica", "Sampa Tonica", "SampaTônica"];
/** Perfis oficiais (Instagram, LinkedIn…). Preencher com as URLs reais: entram no schema como `sameAs`. */
export const SOCIAL_PROFILES: string[] = ["https://www.instagram.com/sampatonica/"];
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const OG_IMAGE_ALT = "Bartender finalizando um drink em taça — Sampatonica";

export const absoluteUrl = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

/** Meta tags de compartilhamento (imagem) — complementam title/description/og:url de cada rota. */
export const shareImageMeta = [
  { property: "og:image", content: OG_IMAGE },
  { property: "og:image:width", content: "1200" },
  { property: "og:image:height", content: "630" },
  { property: "og:image:alt", content: OG_IMAGE_ALT },
  { name: "twitter:image", content: OG_IMAGE },
];

const jsonLd = (data: unknown) => ({
  type: "application/ld+json",
  children: JSON.stringify(data),
});

/** Schema `Service` + `BreadcrumbList` para as landing pages. */
export function landingSchema(path: string, name: string, description: string) {
  const url = absoluteUrl(path);
  return jsonLd({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name,
        description,
        url,
        areaServed: { "@type": "City", name: "São Paulo" },
        provider: { "@id": `${SITE_URL}/#business` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  });
}

/** Schema `FAQPage` a partir das perguntas exibidas na Home. */
export function faqSchema(items: readonly { q: string; a: string }[]) {
  return jsonLd({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  });
}
