import { pageMetadata } from "@/lib/metadata";
import { FoundersSection } from "@/components/founders-section";
import { FOUNDERS, SITE, profileUrl } from "@/lib/founders";

export const metadata = pageMetadata({
  title: "Equipa e Fundadores da Freitas Renovações",
  description:
    "Jorge Miguel Freitas (Fundador e Diretor) e André Barbosa Queirós (Diretor de Operações) lideram a Freitas Renovações, obras e remodelações em Aveiro.",
  path: "/equipa",
  image: FOUNDERS[0].og,
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE}/equipa#page`,
      url: `${SITE}/equipa`,
      name: "Equipa e fundadores da Freitas Renovações",
      inLanguage: "pt-PT",
      about: { "@id": `${SITE}/#organization` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: FOUNDERS.map((f, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: profileUrl(f),
          item: { "@id": f.id, name: f.name },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE },
        { "@type": "ListItem", position: 2, name: "Equipa", item: `${SITE}/equipa` },
      ],
    },
  ],
};

export default function EquipaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div style={{ background: "#0A1F45", height: 72 }} aria-hidden="true" />
      <FoundersSection id="equipa" headingLevel="h1" />
    </>
  );
}
