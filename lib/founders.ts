// ============================================================
// lib/founders.ts — Fundadores, perfis e vídeo de apresentação
// Fonte única para nomes, cargos, fotografias e dados estruturados
// (Schema.org Person / ProfilePage) dos responsáveis da empresa.
//
// Vídeo de apresentação (vertical 9:16):
//   1. Coloque o ficheiro em /public/brand/video/apresentacao.mp4
//      (H.264, 1080×1920 ou 720×1280, com áudio)
//   2. Preencha `src` abaixo com "/brand/video/apresentacao.mp4".
//   Enquanto `src` estiver vazio, o site mostra o espaço reservado.
// ============================================================

export const SITE = "https://www.grupofreitasrenovacoes.pt";
const ORG_ID = `${SITE}/#organization`;

export interface Founder {
  slug: string;
  id: string;
  name: string;
  givenName: string;
  familyName: string;
  alternateName: string[];
  role: string;
  /** Cargo descrito numa frase, para respostas diretas (AEO). */
  roleSentence: string;
  photo: string;
  photoSquare: string;
  og: string;
  alt: string;
  caption: string;
  bio: string;
  longBio: string[];
  responsibilities: string[];
  knowsAbout: string[];
  /** Outras organizações a que a pessoa está ligada (ligação seguida no perfil). */
  affiliations?: { name: string; url: string; role: string }[];
}

const PLACE = "Aveiro, Portugal";

export const FOUNDERS: Founder[] = [
  {
    slug: "jorge-miguel-freitas",
    id: `${SITE}/#jorge-freitas`,
    name: "Jorge Miguel Freitas",
    givenName: "Jorge Miguel",
    familyName: "Freitas",
    alternateName: ["Jorge Freitas"],
    role: "Fundador e Diretor",
    roleSentence:
      "Jorge Miguel Freitas é o fundador e diretor da Freitas Renovações, empresa de obras e remodelações em Aveiro, e o responsável máximo pela empresa.",
    photo: "/equipa/jorge-miguel-freitas.webp",
    photoSquare: "/equipa/jorge-miguel-freitas-quadrado.jpg",
    og: "/og/equipa/jorge-miguel-freitas.jpg",
    alt: "Jorge Miguel Freitas, fundador e diretor da Freitas Renovações — obras e remodelações em Aveiro",
    caption: "Jorge Miguel Freitas — Fundador e Diretor da Freitas Renovações, Aveiro",
    bio: "Fundou a empresa e responde por cada orçamento e por cada obra entregue.",
    longBio: [
      "Jorge Miguel Freitas fundou a Freitas Renovações em Aveiro com uma ideia simples: quem apresenta o orçamento é quem responde pela obra até ao fim.",
      "Como fundador e diretor, é o responsável pela empresa — explorada por Esboço Lisonjeiro, Unipessoal, Lda., com Alvará 124371-PAR — e acompanha pessoalmente a avaliação técnica, as propostas fechadas e a entrega de cada remodelação.",
    ],
    responsibilities: [
      "Direção geral e responsabilidade legal da empresa",
      "Avaliação técnica e orçamentos fechados",
      "Relação com o cliente do primeiro contacto à entrega da chave",
      "Garantia escrita e qualidade final das obras",
    ],
    knowsAbout: [
      "Remodelações de casas e apartamentos",
      "Remodelação de casas de banho",
      "Remodelação de cozinhas",
      "Construção civil",
      "Orçamentação de obras",
      "Capoto ETICS e isolamento térmico",
    ],
  },
  {
    slug: "andre-barbosa-queiros",
    id: `${SITE}/#andre-barbosa-queiros`,
    name: "André Barbosa Queirós",
    givenName: "André",
    familyName: "Barbosa Queirós",
    alternateName: ["André Queirós", "Andre Barbosa Queiros"],
    role: "Diretor de Operações",
    roleSentence:
      "André Barbosa Queirós é o diretor de operações da Freitas Renovações, em Aveiro, responsável pela gestão, contratos, área financeira, estratégia e marketing da empresa.",
    photo: "/equipa/andre-barbosa-queiros.webp",
    photoSquare: "/equipa/andre-barbosa-queiros-quadrado.jpg",
    og: "/og/equipa/andre-barbosa-queiros.jpg",
    alt: "André Barbosa Queirós, diretor de operações da Freitas Renovações — obras e remodelações em Aveiro",
    caption: "André Barbosa Queirós — Diretor de Operações da Freitas Renovações, Aveiro",
    bio: "Gere contratos, finanças, estratégia e marketing — a empresa por trás de cada obra.",
    longBio: [
      "André Barbosa Queirós é o diretor de operações da Freitas Renovações. É responsável pela gestão da empresa: contratos, área financeira e administrativa, estratégia e marketing.",
      "É ele quem garante que cada proposta aprovada dá origem a um contrato claro, com condições, pagamentos e prazos definidos por escrito — para que o cliente saiba sempre o que está a pagar e quando.",
    ],
    responsibilities: [
      "Gestão e administração da empresa",
      "Contratos com clientes e fornecedores",
      "Área financeira, faturação e planos de pagamento",
      "Estratégia, marketing e comunicação",
    ],
    affiliations: [
      { name: "Qamar Properties", url: "https://www.qamar.pt/", role: "Co-fundador · parceiros imobiliários em Aveiro" },
    ],
    knowsAbout: [
      "Gestão de empresas de construção",
      "Contratos de empreitada",
      "Gestão financeira",
      "Estratégia empresarial",
      "Marketing digital",
    ],
  },
];

export const founderBySlug = (slug: string) => FOUNDERS.find((f) => f.slug === slug);
export const profileUrl = (f: Founder) => `${SITE}/equipa/${f.slug}`;

export const PRESENTATION_VIDEO = {
  src: "/brand/video/apresentacao.mp4",
  poster: "/equipa/apresentacao-poster.webp",
  posterJpg: "/equipa/apresentacao-poster.jpg",
  duration: "PT59S",
  durationLabel: "1 min",
  uploadDate: "2026-12-22",
  title: "Freitas Renovações — apresentação por Jorge Miguel Freitas",
  description:
    "Jorge Miguel Freitas, fundador e diretor da Freitas Renovações, explica como a empresa faz obras e remodelações em Aveiro: orçamento discriminado em 72 horas, prazo de início e fim por escrito, nunca paga à frente do trabalho, alvará 124371-PAR e visita técnica gratuita feita pelo próprio fundador.",
};

/** Schema.org VideoObject do vídeo de apresentação. */
export const presentationVideoJsonLd = {
  "@type": "VideoObject",
  "@id": `${SITE}/#video-apresentacao`,
  name: PRESENTATION_VIDEO.title,
  description: PRESENTATION_VIDEO.description,
  thumbnailUrl: [`${SITE}${PRESENTATION_VIDEO.posterJpg}`],
  contentUrl: `${SITE}${PRESENTATION_VIDEO.src}`,
  uploadDate: `${PRESENTATION_VIDEO.uploadDate}T10:00:00+00:00`,
  duration: PRESENTATION_VIDEO.duration,
  inLanguage: "pt-PT",
  width: 720,
  height: 1280,
  isFamilyFriendly: true,
  publisher: { "@id": ORG_ID },
  actor: { "@id": `${SITE}/#jorge-freitas` },
  about: { "@id": ORG_ID },
  keywords: "obras Aveiro, remodelações Aveiro, empreiteiro Aveiro, Jorge Miguel Freitas, Freitas Renovações",
};

/** ImageObject da fotografia de um fundador (Google Imagens / Knowledge Graph). */
export const founderImageJsonLd = (f: Founder) => ({
  "@type": "ImageObject",
  "@id": `${SITE}${f.photo}#image`,
  url: `${SITE}${f.photoSquare}`,
  contentUrl: `${SITE}${f.photoSquare}`,
  width: 800,
  height: 800,
  caption: f.caption,
  name: f.name,
  creditText: "Freitas Renovações",
  copyrightNotice: "© Freitas Renovações",
  creator: { "@id": ORG_ID },
  acquireLicensePage: `${SITE}/termos`,
  representativeOfPage: true,
});

/** Schema.org Person completo de um fundador. */
export const founderPersonJsonLd = (f: Founder) => ({
  "@type": "Person",
  "@id": f.id,
  name: f.name,
  givenName: f.givenName,
  familyName: f.familyName,
  alternateName: f.alternateName,
  jobTitle: f.role,
  description: f.roleSentence,
  url: profileUrl(f),
  mainEntityOfPage: profileUrl(f),
  image: founderImageJsonLd(f),
  worksFor: { "@id": ORG_ID },
  memberOf: { "@id": ORG_ID },
  hasOccupation: {
    "@type": "Occupation",
    name: f.role,
    occupationLocation: { "@type": "City", name: "Aveiro" },
  },
  workLocation: { "@type": "Place", name: PLACE },
  knowsAbout: f.knowsAbout,
  knowsLanguage: ["pt-PT"],
  nationality: { "@type": "Country", name: "Portugal" },
  colleague: FOUNDERS.filter((o) => o.slug !== f.slug).map((o) => ({ "@id": o.id })),
  ...(f.affiliations?.length
    ? {
        affiliation: f.affiliations.map((a) => ({
          "@type": "Organization",
          name: a.name,
          url: a.url,
        })),
      }
    : {}),
});

/** Versão curta (referências a partir do schema da organização). */
export const foundersJsonLd = FOUNDERS.map(founderPersonJsonLd);
