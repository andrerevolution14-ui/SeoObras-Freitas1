// ============================================================
// lib/founders.ts — Fundadores e vídeo de apresentação
//
// Vídeo de apresentação (vertical 9:16):
//   1. Coloque o ficheiro em /public/brand/video/apresentacao.mp4
//      (H.264, 1080×1920 ou 720×1280, com áudio)
//   2. Preencha `src` abaixo com "/brand/video/apresentacao.mp4".
//   Enquanto `src` estiver vazio, o site mostra o espaço reservado.
// ============================================================

const SITE = "https://www.grupofreitasrenovacoes.pt";

export interface Founder {
  id: string;
  name: string;
  shortName: string;
  role: string;
  photo: string;
  alt: string;
  bio: string;
}

export const FOUNDERS: Founder[] = [
  {
    id: `${SITE}/#jorge-freitas`,
    name: "Jorge Miguel Freitas",
    shortName: "Jorge Freitas",
    role: "Fundador e Diretor",
    photo: "/brand/fundadores/jorge-miguel-freitas.webp",
    alt: "Jorge Miguel Freitas, fundador e diretor da Freitas Renovações em Aveiro",
    bio: "Fundou a empresa e responde por cada orçamento e por cada obra entregue.",
  },
  {
    id: `${SITE}/#andre-barbosa-queiros`,
    name: "André Barbosa Queirós",
    shortName: "André Queirós",
    role: "Diretor de Operações",
    photo: "/brand/fundadores/andre-barbosa-queiros.webp",
    alt: "André Barbosa Queirós, diretor de operações da Freitas Renovações em Aveiro",
    bio: "Coordena equipas, prazos e materiais em obra, do arranque à entrega da chave.",
  },
];

export const PRESENTATION_VIDEO = {
  /** Deixe vazio até o vídeo estar disponível. */
  src: "",
  poster: "/brand/fundadores/apresentacao-poster.webp",
  title: "Vídeo de apresentação da Freitas Renovações",
};

/** Schema.org Person para cada fundador (ligado à organização). */
export const foundersJsonLd = FOUNDERS.map((f) => ({
  "@type": "Person",
  "@id": f.id,
  name: f.name,
  jobTitle: f.role,
  image: `${SITE}${f.photo}`,
  worksFor: { "@id": `${SITE}/#organization` },
}));
