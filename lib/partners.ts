// ============================================================
// lib/partners.ts — Parcerias oficiais (ligações externas seguidas / dofollow)
// ============================================================

export const QAMAR = {
  name: "Qamar Properties",
  url: "https://www.qamar.pt/",
  team: "https://www.qamar.pt/equipe",
  buy: "https://www.qamar.pt/comprar-casa/aveiro",
  sell: "https://www.qamar.pt/vender-casa/aveiro",
  logoLight: "/parceiros/qamar-properties-light.webp",
  logoDark: "/parceiros/qamar-properties-dark.webp",
  tagline: "Parceiros imobiliários em Aveiro",
  description:
    "A Qamar Properties ajuda a vender e comprar casa na Região de Aveiro, com estudo de mercado, valor líquido combinado por escrito e propostas em 30 dias. Quando a casa precisa de obras, os orçamentos são feitos pela Freitas Renovações.",
};

/** Schema.org da organização parceira (referenciada a partir da Freitas Renovações). */
export const qamarJsonLd = {
  "@type": "RealEstateAgent",
  "@id": "https://www.qamar.pt/#organization",
  name: QAMAR.name,
  url: QAMAR.url,
  description: "Parceiros imobiliários em Aveiro: vender e comprar casa.",
  areaServed: { "@type": "AdministrativeArea", name: "Região de Aveiro" },
};
