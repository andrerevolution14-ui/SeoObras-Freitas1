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
      "André Barbosa Queirós é o diretor de operações da Freitas Renovações, em Aveiro, e coordena as equipas, os prazos e os materiais de cada obra.",
    photo: "/equipa/andre-barbosa-queiros.webp",
    photoSquare: "/equipa/andre-barbosa-queiros-quadrado.jpg",
    og: "/og/equipa/andre-barbosa-queiros.jpg",
    alt: "André Barbosa Queirós, diretor de operações da Freitas Renovações — obras e remodelações em Aveiro",
    caption: "André Barbosa Queirós — Diretor de Operações da Freitas Renovações, Aveiro",
    bio: "Coordena equipas, prazos e materiais em obra, do arranque à entrega da chave.",
    longBio: [
      "André Barbosa Queirós é o diretor de operações da Freitas Renovações. É ele quem transforma cada proposta aprovada num plano de obra com datas, equipas e materiais definidos.",
      "No terreno, coordena as especialidades — canalização, eletricidade, pladur, revestimentos e pintura — e garante que o cronograma partilhado com o cliente é cumprido, com a obra limpa e protegida todos os dias.",
    ],
    responsibilities: [
      "Planeamento e cronograma de cada obra",
      "Coordenação das equipas e especialidades em obra",
      "Encomenda e controlo de materiais",
      "Cumprimento de prazos e limpeza final",
    ],
    knowsAbout: [
      "Gestão de obra",
      "Coordenação de equipas de construção",
      "Planeamento de remodelações",
      "Controlo de prazos e materiais",
      "Remodelações residenciais",
    ],
  },
];

export const founderBySlug = (slug: string) => FOUNDERS.find((f) => f.slug === slug);
export const profileUrl = (f: Founder) => `${SITE}/equipa/${f.slug}`;

export const PRESENTATION_VIDEO = {
  /** Deixe vazio até o vídeo estar disponível. */
  src: "",
  poster: "/equipa/apresentacao-poster.webp",
  title: "Vídeo de apresentação da Freitas Renovações com Jorge Miguel Freitas e André Barbosa Queirós",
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
});

/** Versão curta (referências a partir do schema da organização). */
export const foundersJsonLd = FOUNDERS.map(founderPersonJsonLd);
