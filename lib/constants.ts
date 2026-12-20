// ============================================================
// lib/constants.ts — Freitas Renovações
// Central data source for all business information
// ============================================================

export const CONTRACTOR_INFO = {
  companyName: "Freitas Renovações",
  /** Entidade legal que explora a marca Freitas Renovações */
  legalName: "Esboço Lisonjeiro, Unipessoal, Lda.",
  shortName: "Freitas Renovações",
  contractorName: "Jorge Freitas",
  jobTitle: "Fundador e Diretor",
  alvaraNumber: "Alvará N.º 124371-PAR (Empreiteiro de Obras Particulares)",
  nif: "519 390 270",
  insurancePolicy: "Seguro de Responsabilidade Civil Ativo (Fidelidade / 150.000 €)",
  phone: "+351 961 455 997",
  phoneDisplay: "961 455 997",
  whatsapp: "351961455997",
  whatsappDisplay: "961 455 997",
  whatsappDefaultMessage: "Olá Jorge Freitas, gostaria de pedir um orçamento para obras/remodelação em Aveiro.",
  whatsappUrl: "https://wa.me/351961455997?text=Ol%C3%A1%20Jorge%20Freitas%2C%20gostaria%20de%20pedir%20um%20or%C3%A7amento%20para%20obras%2Fremodela%C3%A7%C3%A3o%20em%20Aveiro.",
  email: "Freitasrenovacoes@gmail.com",
  website: "https://www.grupofreitasrenovacoes.pt",
  address: {
    city: "Aveiro",
    postalCode: "3800-212",
    country: "Portugal",
    countryCode: "PT",
  },
  geo: {
    latitude: "40.647487",
    longitude: "-8.640135",
  },
  googleRating: 4.9,
  reviewCount: 48,
  projectsCompleted: 100,
  responseTime: "12 a 24 horas",
  socialLinks: {
    google: "https://www.google.com/maps/search/?api=1&query=Freitas+Renova%C3%A7%C3%B5es+Aveiro",
    googleReview: "https://www.google.com/maps/search/?api=1&query=Freitas+Renova%C3%A7%C3%B5es+Aveiro",
    facebook: "https://www.facebook.com/profile.php?id=61581219930932",
    instagram: "https://www.instagram.com/freitas_renovacoes/",
    instagramHandle: "@freitas_renovacoes",
    whatsapp: "https://wa.me/351961455997?text=Ol%C3%A1%20Jorge%20Freitas%2C%20gostaria%20de%20pedir%20um%20or%C3%A7amento%20para%20obras%2Fremodela%C3%A7%C3%A3o%20em%20Aveiro.",
  },
};

// ============================================================
// SERVICES
// ============================================================
export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  icon: string;
  emergencyAvailable: boolean;
  keywords: string[];
  features: string[];
}

export const SERVICES: Service[] = [
  {
    slug: "remodelacao-geral",
    title: "Remodelações Gerais & Obras Chave na Mão",
    shortTitle: "Remodelação Geral",
    description:
      "Empresa de remodelações e obras gerais em Aveiro. Soluções chave na mão com prazos rigorosos, garantia contratual e preços justos.",
    longDescription:
      "A Freitas Renovações é a sua empresa de obras e remodelações chave na mão em Aveiro. Liderada pelo fundador Jorge Miguel Freitas e pelo diretor de operações André Barbosa Queirós, com Alvará IMPIC válido, a nossa equipa executa projetos integrados de reabilitação residencial e comercial: demolição, alvenarias, canalização, eletricidade, pladur, acabamentos e carpintarias com preço fixo sem surpresas.",
    icon: "Home",
    emergencyAvailable: false,
    keywords: [
      "remodelações aveiro",
      "empresa de remodelações aveiro",
      "obras aveiro",
      "empresa de obras aveiro",
      "obras e remodelações aveiro",
      "empreiteiros aveiro",
      "remodelações gerais aveiro",
      "empresa de construção e remodelação aveiro",
      "obras chave na mão aveiro",
    ],
    features: [
      "Gestão de obra chave na mão",
      "Alvará de construção IMPIC e seguro civil",
      "Orçamento discriminado com preços justos",
      "Cumprimento estrito de prazos contratuais",
      "Garantia formal por escrito",
      "Supervisão direta do Empreiteiro Jorge Freitas",
    ],
  },
  {
    slug: "remodelacao-casas-de-banho",
    title: "Remodelação de Casas de Banho & WCs",
    shortTitle: "Casas de Banho",
    description:
      "Remodelação de casas de banho e WCs em Aveiro: troca de banheira por base de duche, canalização nova, impermeabilização e loiças modernas.",
    longDescription:
      "Especialistas em remodelação de casas de banho em Aveiro (WC). Fazemos substituição rápida de banheira antiga por base de duche plana antiderrapante, renovação integral da rede de canalização e esgotos em multicamada, impermeabilização bicomponente, cerâmica retificada, tetos falsos hidrófugos e instalação de louças sanitárias suspensas com acabamentos perfeitos.",
    icon: "Bath",
    emergencyAvailable: false,
    keywords: [
      "remodelação de casas de banho aveiro",
      "remodelação wc aveiro",
      "obras casa de banho aveiro",
      "trocar banheira por base de duche aveiro",
      "canalização casa de banho aveiro",
      "preço remodelação wc aveiro",
    ],
    features: [
      "Substituição de banheira por duche plano",
      "Impermeabilização completa de zonas húmidas",
      "Substituição integral da canalização de água e esgoto",
      "Assentamento de cerâmica e azulejos retificados",
      "Instalação de resguardos em vidro temperado",
      "Prazos rápidos: conclusão típica em 5 a 8 dias úteis",
    ],
  },
  {
    slug: "remodelacao-cozinhas",
    title: "Remodelação de Cozinhas",
    shortTitle: "Cozinhas",
    description:
      "Remodelação moderna de cozinhas em Aveiro: móveis à medida, bancadas em quartzo/granito, nova canalização e eletricidade para eletrodomésticos.",
    longDescription:
      "Transformamos cozinhas em espaços funcionais, ergonómicos e modernos em Aveiro. Executamos abertura de cozinhas em open space para a sala, instalação de móveis termolaminados ou lacados à medida, bancadas de alta durabilidade (Silestone, Dekton, granito), reforço de circuitos elétricos dedicados e canalizações estanques.",
    icon: "UtensilsCrossed",
    emergencyAvailable: false,
    keywords: [
      "remodelação de cozinhas aveiro",
      "obras de cozinhas aveiro",
      "cozinhas por medida aveiro",
      "abrir cozinha em open space aveiro",
      "quanto custa remodelar cozinha aveiro",
    ],
    features: [
      "Layout em Open Space e derrube seguro de paredes",
      "Móveis de cozinha por medida com ferragens amortecidas",
      "Bancadas em quartzo compacto, cerâmica ou granito",
      "Instalação de pontos de gás, água e eletricidade para eletrodomésticos",
      "Iluminação LED encastrada sob móveis",
      "Revestimento entre móveis anti-gordura de fácil limpeza",
    ],
  },
  {
    slug: "remodelacao-apartamentos",
    title: "Remodelação de Apartamentos",
    shortTitle: "Apartamentos",
    description:
      "Obras e remodelações completas de apartamentos em Aveiro. Soluções integradas com respeito pelo condomínio e prazos rigorosos.",
    longDescription:
      "Remodelação integral e parcial de apartamentos (T1, T2, T3 e T4) em Aveiro. Otimizamos áreas úteis, melhoramos o conforto térmico e acústico entre vizinhos, substituímos canalizações antigas, renovamos pavimentos flutuantes ou vinílicos e cuidamos de toda a logística com comunicação prévia ao condomínio e proteção rigorosa das partes comuns.",
    icon: "Building",
    emergencyAvailable: false,
    keywords: [
      "remodelação de apartamentos aveiro",
      "obras em apartamentos aveiro",
      "remodelar apartamento aveiro",
      "obras condomínio aveiro",
      "preço m2 remodelação apartamento aveiro",
    ],
    features: [
      "Remodelação total chave na mão sem incómodos para o proprietário",
      "Proteção de elevadores e zonas comuns do condomínio",
      "Horários de ruído escrupulosamente respeitados",
      "Isolamento acústico de pavimentos e tetos falsos",
      "Renovação completa de WC, Cozinha e Salas",
      "Remoção diária de entulhos para vazadouro licenciado",
    ],
  },
  {
    slug: "remodelacao-moradias",
    title: "Remodelação de Moradias",
    shortTitle: "Moradias",
    description:
      "Remodelação e ampliação de moradias em Aveiro: interiores, fachadas com capoto, telhados, exteriores e valorização patrimonial total.",
    longDescription:
      "Projetos abrangentes de renovação e modernização de moradias unifamiliares e vivendas em Aveiro e concelhos vizinhos. Desde a redistribuição interior de divisões, isolamento de paredes e telhados para classe energética superior, até à remodelação de pátios, garagens, caleiras e coberturas.",
    icon: "Home",
    emergencyAvailable: false,
    keywords: [
      "remodelação de moradias aveiro",
      "obras em moradias aveiro",
      "remodelação vivendas aveiro",
      "reforma de vivendas aveiro",
      "preço remodelação moradia aveiro",
    ],
    features: [
      "Reorganização estrutural e interior de divisões",
      "Isolamento térmico exterior ETICS (Capoto) e coberturas",
      "Instalações elétricas e ITED atualizadas",
      "Substituição de caixilharias por vidro duplo eficiente",
      "Recuperação de pavimentos exteriores e muros",
      "Melhoria drástica na eficiência energética da habitação",
    ],
  },
  {
    slug: "remodelacao-interiores",
    title: "Remodelação de Interiores",
    shortTitle: "Interiores",
    description:
      "Design de interiores, demolições pontuais, tetos falsos em pladur, nova iluminação LED e pintura decorativa para casas e comércios.",
    longDescription:
      "Especialistas em remodelações de interiores residenciais e comerciais em Aveiro. Criamos ambientes luminosos e modernos através de tetos falsos com iluminação embutida, divisórias leves em gesso cartonado, assentamento de vinílico SPC resistente à água e pinturas laváveis com acabamento mate ou acetinado de topo.",
    icon: "Sparkles",
    emergencyAvailable: false,
    keywords: [
      "remodelação de interiores aveiro",
      "obras de interiores aveiro",
      "renovação de interiores aveiro",
      "decoração e remodelação aveiro",
      "pintura e pladur aveiro",
    ],
    features: [
      "Tetos falsos modernos com sancas de luz indireta",
      "Divisórias em pladur acústico para criar novos quartos ou escritórios",
      "Aplicação de pavimento flutuante AC5 e vinílico SPC",
      "Portas de interior lacadas e rodapés embutidos",
      "Pinturas de paredes e tetos sem manchas nem marcas de rolo",
      "Otimização ergonómica de espaços",
    ],
  },
  {
    slug: "recuperacao-casas-velhas",
    title: "Recuperação de Casas Velhas & Reabilitação",
    shortTitle: "Casas Velhas",
    description:
      "Reabilitação de edifícios antigos e recuperação de casas velhas em Aveiro: reforço estrutural, tratamento de madeiras e modernização integral.",
    longDescription:
      "A Freitas Renovações possui ampla experiência na reabilitação e restauro de imóveis antigos e casas tradicionais em Aveiro. Recuperamos travejamentos de madeira, reforçamos alvenarias históricas de pedra ou tijolo de burro, resolvemos humidades ascendentes pelo solo e modernizamos totalmente as redes técnicas, mantendo o charme original do património aveirense.",
    icon: "Hammer",
    emergencyAvailable: false,
    keywords: [
      "recuperação de casas velhas aveiro",
      "reabilitação urbana aveiro",
      "restauro de casas antigas aveiro",
      "remodelar casa de aldeia aveiro",
      "obras em prédios antigos aveiro",
    ],
    features: [
      "Diagnóstico estrutural e tratamento de madeiras contra térmitas/caruncho",
      "Eliminação definitiva de humidades ascensionais",
      "Reforço de lajes e paredes mestras",
      "Substituição de coberturas antigas com isolamento térmico moderno",
      "Preservação de pormenores arquitetónicos e cantarias tradicionais",
      "Apoio com enquadramento de incentivos fiscais à reabilitação urbana",
    ],
  },
  {
    slug: "infiltracoes-telhados",
    title: "Infiltrações & Impermeabilização de Telhados",
    shortTitle: "Telhados & Infiltrações",
    description:
      "Impermeabilização de coberturas, reparação urgente de infiltrações e lavagem profissional de telhados em Aveiro.",
    longDescription:
      "Especialistas na resolução definitiva de infiltrações e humidades em coberturas e terraços em Aveiro. A proximidade da Ria e a humidade atlântica exigem materiais certificados: aplicamos telas asfálticas, membranas líquidas poliuretânicas, impermeabilização de terraços transitáveis, reparação de caleiras e telhas partidas com garantia técnica por escrito.",
    icon: "CloudRain",
    emergencyAvailable: true,
    keywords: [
      "impermeabilização de telhados aveiro",
      "reparação de infiltrações aveiro",
      "infiltrações aveiro",
      "telhados aveiro",
      "limpeza de telhados aveiro",
      "arranjo telhados aveiro",
    ],
    features: [
      "Deteção precisa da origem de infiltrações e goteiras",
      "Impermeabilização contínua com poliuretano ou telas elastoméricas",
      "Lavagem de alta pressão com tratamento fungicida e algicida",
      "Substituição de telhas partidas e reparação de cumeeiras",
      "Limpeza e substituição de algerozes e caleiras de zinco/chapa",
      "Atendimento urgente em caso de entrada de água",
    ],
  },
  {
    slug: "pintura-capoto",
    title: "Pinturas de Interiores e Exteriores & Capoto ETICS",
    shortTitle: "Pinturas & Capoto",
    description:
      "Aplicação de capoto ETICS para isolamento térmico de fachadas e pinturas de interiores e exteriores com tintas anti-humidade em Aveiro.",
    longDescription:
      "Serviço profissional de pintura e isolamento de fachadas em Aveiro. Aplicamos o sistema térmico ETICS (Capoto com placas EPS grafitado ou lã de rocha) homologado, garantindo redução de até 50% na fatura energética. Executamos pinturas exteriores com tintas de membrana elástica resistentes à maresia e pinturas interiores anti-fúngicas.",
    icon: "Paintbrush",
    emergencyAvailable: false,
    keywords: [
      "aplicação de capoto aveiro",
      "isolamento térmico aveiro",
      "pinturas de interiores e exteriores aveiro",
      "pintor aveiro",
      "pintura de fachadas aveiro",
      "preço m2 capoto aveiro",
    ],
    features: [
      "Aplicação de Capoto ETICS certificado (EPS grafitado / Lã de rocha)",
      "Redução comprovada do consumo de eletricidade e gás",
      "Eliminação de pontes térmicas e condensações interiores",
      "Pintura exterior de fachadas com tintas acrílicas e de siloxano",
      "Pintura interior sem pó com tintas laváveis ecológicas",
      "Andaimes próprios e montagem segura certificada",
    ],
  },
  {
    slug: "pladur-tetos-falsos",
    title: "Pladur & Tetos Falsos",
    shortTitle: "Pladur & Tetos",
    description:
      "Instalação de tetos falsos, divisórias em pladur (gesso cartonado), isolamento acústico e sancas iluminadas em Aveiro.",
    longDescription:
      "Execução rápida e limpa de estruturas de gesso cartonado (Pladur) em Aveiro. Montamos tetos falsos lisos ou decorativos com iluminação embutida, divisórias para criação de novos quartos ou escritórios, paredes duplas com lã mineral para insonorização e soluções de pladur hidrófugo (verde) para casas de banho e cozinhas.",
    icon: "Grid",
    emergencyAvailable: false,
    keywords: [
      "pladur e tetos falsos aveiro",
      "tetos falsos aveiro",
      "divisórias pladur aveiro",
      "gesso cartonado aveiro",
      "montagem de pladur aveiro",
      "preço m2 pladur aveiro",
    ],
    features: [
      "Tetos falsos acústicos e térmicos com lã de rocha",
      "Divisórias leves e resistentes com placa dupla",
      "Pladur hidrófugo especial para cozinhas e casas de banho",
      "Sancas de iluminação LED e cortineiros embutidos",
      "Acabamento Q4 de barramento pronto para pintura perfeita",
      "Rapidez de execução sem obras pesadas de alvenaria",
    ],
  },
  {
    slug: "caixilharia-janelas",
    title: "Substituição de Caixilharia & Janelas",
    shortTitle: "Caixilharia & Janelas",
    description:
      "Substituição de janelas antigas por caixilharia em PVC e alumínio com corte térmico e vidro duplo de alta eficiência em Aveiro.",
    longDescription:
      "Elimine correntes de ar, ruído da rua e perdas de calor em Aveiro com a substituição das suas janelas antigas. Fornecemos e instalamos caixilharia em PVC e alumínio com rutura térmica, vidros duplos com tratamento térmico baixo emissivo (Low-E) e proteção acústica, estores térmicos elétricos e fecho oscilobatente.",
    icon: "AppWindow",
    emergencyAvailable: false,
    keywords: [
      "substituição de caixilharia aveiro",
      "janelas aveiro",
      "janelas pvc aveiro",
      "caixilharia corte térmico aveiro",
      "trocar janelas aveiro",
      "vidros duplos aveiro",
    ],
    features: [
      "Perfis em PVC e Alumínio com corte térmico Classe A+",
      "Vidro duplo e triplo com gás árgon e tratamento Low-E",
      "Ferragens de alta segurança e mecanismo oscilobatente",
      "Estores térmicos em alumínio com motorização",
      "Remoção e encaminhamento das janelas velhas",
      "Candidatura ao Fundo Ambiental para reembolso da despesa",
    ],
  },
  {
    slug: "isolamentos",
    title: "Isolamento Térmico & Acústico",
    shortTitle: "Isolamentos",
    description:
      "Isolamento térmico e acústico de paredes, pavimentos e coberturas para conforto e poupança energética em Aveiro.",
    longDescription:
      "Soluções completas de isolamento térmico e acústico para combater o frio, humidade atlântica e barulhos em habitações de Aveiro. Trabalhamos com lã de rocha, aglomerado de cortiça, poliuretano e membranas acústicas sob pavimento.",
    icon: "Layers",
    emergencyAvailable: false,
    keywords: [
      "isolamento térmico aveiro",
      "aplicação de capoto aveiro",
      "isolamento acústico aveiro",
      "eficiência energética aveiro",
      "conforto térmico habitações aveiro",
    ],
    features: [
      "Isolamento térmico de paredes interiores e exteriores",
      "Isolamento de sótãos e coberturas inclinadas",
      "Telas de impacto sob soalhos para corte de ruído de passos",
      "Certificação técnica de materiais",
      "Aumento imediato da classificação energética do imóvel",
      "Garantia escrita de eficácia",
    ],
  },
  {
    slug: "canalizacao",
    title: "Canalização & Deteção de Fugas",
    shortTitle: "Canalização",
    description:
      "Reparação urgente de fugas de água, desentupimentos e instalação de novas canalizações em multicamada em Aveiro.",
    longDescription:
      "Serviço profissional de canalizador em Aveiro e concelhos limítrofes. Deteção precisa de fugas, substituição de canos velhos de chumbo ou ferro por tubagens modernas PEX/multicamada sem juntas no chão, e resolução rápida de desentupimentos.",
    icon: "Droplets",
    emergencyAvailable: true,
    keywords: ["canalizador aveiro", "canalização aveiro", "fugas de água aveiro", "desentupimentos aveiro"],
    features: [
      "Deteção de roturas sem destruição desnecessária",
      "Substituição por tubagens multicamada prensada",
      "Desentupimento rápido de esgotos e sanitários",
      "Instalação de bombas de calor e termoacumuladores",
      "Atendimento prioritário em avarias graves",
      "Preços justos e transparentes",
    ],
  },
  {
    slug: "eletricidade",
    title: "Eletricidade & Instalações Certificadas",
    shortTitle: "Eletricidade",
    description:
      "Instalações elétricas residenciais e comerciais, remodelação de quadros elétricos e iluminação LED em Aveiro.",
    longDescription:
      "Execução de redes elétricas completas em Aveiro de acordo com as normas da DGEG e CERTIEL. Instalação de quadros modernos com proteção diferencial contra choques, circuitos dedicados para placas de indução e ar condicionado, e certificação.",
    icon: "Zap",
    emergencyAvailable: true,
    keywords: ["eletricista aveiro", "instalações elétricas aveiro", "quadro elétrico aveiro", "avarias elétricas aveiro"],
    features: [
      "Remodelação e certificação de quadros elétricos",
      "Instalação de iluminação LED económica",
      "Circuitos dedicados para equipamentos de alta potência",
      "Passagem de nova cablagem anti-fogo",
      "Resolução urgente de curtos-circuitos e falhas de energia",
      "Conformidade rigorosa com normas de segurança",
    ],
  },
];

// ============================================================
// FORM SERVICES & PARISHES (Opções Compactas Originais do Formulário)
// Restringe a 6 serviços essenciais para evitar que o formulário fique gigante
// ============================================================
export interface FormServiceOption {
  slug: string;
  title: string;
  shortTitle: string;
  icon: "Home" | "Droplets" | "Zap" | "CloudRain" | "Paintbrush" | "Layers" | "ChefHat" | "Bath" | "Building";
}

export const FORM_SERVICES: FormServiceOption[] = [
  {
    slug: "remodelacao-geral",
    title: "Remodelação Chave na Mão",
    shortTitle: "Chave na Mão",
    icon: "Home",
  },
  {
    slug: "remodelacao-cozinhas",
    title: "Remodelação de Cozinha",
    shortTitle: "Cozinha",
    icon: "ChefHat",
  },
  {
    slug: "remodelacao-casas-de-banho",
    title: "Remodelação Casa de Banho",
    shortTitle: "Casa de Banho",
    icon: "Bath",
  },
  {
    slug: "remodelacao-apartamentos",
    title: "Apartamento ou Moradia",
    shortTitle: "Apartamento / Moradia",
    icon: "Building",
  },
  {
    slug: "pintura-capoto",
    title: "Capoto ETICS & Fachadas",
    shortTitle: "Capoto & Pintura",
    icon: "Paintbrush",
  },
  {
    slug: "infiltracoes-telhados",
    title: "Telhados & Infiltrações",
    shortTitle: "Telhados",
    icon: "CloudRain",
  },
  {
    slug: "canalizacao",
    title: "Canalização & Esgotos",
    shortTitle: "Canalização",
    icon: "Droplets",
  },
  {
    slug: "eletricidade",
    title: "Instalação Elétrica",
    shortTitle: "Eletricidade",
    icon: "Zap",
  },
];

// Freguesias originais do Concelho de Aveiro para o formulário
export const FORM_PARISHES: Parish[] = [
  {
    slug: "gloria-e-vera-cruz",
    name: "Glória e Vera Cruz",
    fullName: "União de Freguesias de Glória e Vera Cruz",
    description: "Zona histórica, canais da ria e coração urbano e comercial do centro de Aveiro",
    population: 15800,
    geo: { lat: "40.6405", lng: "-8.6538" },
  },
  {
    slug: "esgueira",
    name: "Esgueira",
    fullName: "Freguesia de Esgueira",
    description: "Freguesia residencial em forte expansão a norte de Aveiro, com elevado volume de obras em apartamentos e moradias",
    population: 12500,
    geo: { lat: "40.6535", lng: "-8.6457" },
  },
  {
    slug: "aradas",
    name: "Aradas",
    fullName: "Freguesia de Aradas",
    description: "Zona residencial tranquila a sul de Aveiro, ideal para remodelações de moradias unifamiliares",
    population: 9200,
    geo: { lat: "40.6290", lng: "-8.6441" },
  },
  {
    slug: "cacia",
    name: "Cácia",
    fullName: "Freguesia de Cácia",
    description: "Pólo residencial e empresarial a norte de Aveiro, com procura ativa de remodelações e manutenção de telhados",
    population: 8700,
    geo: { lat: "40.6752", lng: "-8.5956" },
  },
  {
    slug: "sao-bernardo",
    name: "São Bernardo",
    fullName: "Freguesia de São Bernardo",
    description: "Área nobre residencial junto ao Hospital e Universidade de Aveiro",
    population: 7300,
    geo: { lat: "40.6282", lng: "-8.6560" },
  },
  {
    slug: "santa-joana",
    name: "Santa Joana",
    fullName: "Freguesia de Santa Joana",
    description: "Freguesia residencial acolhedora a leste do centro de Aveiro",
    population: 5600,
    geo: { lat: "40.6445", lng: "-8.6294" },
  },
  {
    slug: "oliveirinha",
    name: "Oliveirinha",
    fullName: "Freguesia de Oliveirinha",
    description: "Área suburbana de moradias a sul de Aveiro com grande procura de capoto e isolamentos",
    population: 6100,
    geo: { lat: "40.6080", lng: "-8.6377" },
  },
  {
    slug: "eixo",
    name: "Eixo",
    fullName: "Freguesia de Eixo",
    description: "Zona de transição entre Aveiro e Águeda com moradias tradicionais e novos projetos de remodelação",
    population: 4800,
    geo: { lat: "40.6197", lng: "-8.5924" },
  },
  {
    slug: "requeixo",
    name: "Requeixo",
    fullName: "Freguesia de Requeixo",
    description: "Zona ribeirinha da Ria de Aveiro com habitações rurais e projetos de reabilitação",
    population: 3200,
    geo: { lat: "40.6597", lng: "-8.5790" },
  },
  {
    slug: "nariz",
    name: "Nariz",
    fullName: "Freguesia de Nariz",
    description: "Zona residencial e rural no município de Aveiro",
    population: 2100,
    geo: { lat: "40.5990", lng: "-8.5807" },
  },
  {
    slug: "eirol",
    name: "Eirol",
    fullName: "Freguesia de Eirol",
    description: "Freguesia a oeste de Aveiro caracterizada por moradias e recuperação de habitações",
    population: 1800,
    geo: { lat: "40.6470", lng: "-8.7050" },
  },
  {
    slug: "sao-jacinto",
    name: "São Jacinto",
    fullName: "Freguesia de São Jacinto",
    description: "Península costeira entre a Ria e o Oceano, com necessidades específicas de impermeabilização",
    population: 1500,
    geo: { lat: "40.6724", lng: "-8.7411" },
  },
];

// ============================================================
// REAL PROJECTS DATA (2022 - 2026)
// ============================================================
export interface RealProject {
  id: string;
  title: string;
  service: string;
  parish: string;
  year: string;
  image: string;
  hasBeforeAfter: boolean;
  beforeImage?: string;
  description: string;
  altText: string;
  areaM2?: number;
  realPrice?: number;
}

export const REAL_PROJECTS: RealProject[] = [
  {
    id: "p1",
    title: "Remodelação Completa de Moradia T3",
    service: "Remodelações Gerais & Obras Chave na Mão",
    parish: "Esgueira, Aveiro",
    year: "2025",
    image: "/moradia1.jpg",
    hasBeforeAfter: false,
    areaM2: 130,
    realPrice: 42000,
    altText: "Remodelação completa de moradia T3 em Esgueira Aveiro pelo Empreiteiro Jorge Freitas",
    description: "Remodelação integral de espaços interiores, renovação de pisos, tectos falsos com isolamento acústico e pintura geral.",
  },
  {
    id: "p2",
    title: "Limpeza e Impermeabilização de Telhado",
    service: "Infiltrações & Impermeabilização de Telhados",
    parish: "Aradas, Aveiro",
    year: "2024",
    image: "/LimpezaT1.jpg",
    hasBeforeAfter: false,
    areaM2: 120,
    realPrice: 2350,
    altText: "Limpeza profunda e impermeabilização de cobertura de moradia em Aradas Aveiro",
    description: "Lavagem de alta pressão de cobertura, remoção de musgos da ria e impermeabilização protetora com tela elastomérica.",
  },
  {
    id: "p3",
    title: "Capoto ETICS + Pintura de Fachada",
    service: "Pinturas de Interiores e Exteriores & Capoto ETICS",
    parish: "Glória e Vera Cruz, Aveiro",
    year: "2026",
    image: "/capoto-etics-aveiro.avif",
    hasBeforeAfter: false,
    areaM2: 160,
    realPrice: 7200,
    altText: "Aplicação de sistema ETICS Capoto para isolamento térmico exterior em Glória e Vera Cruz Aveiro",
    description: "Aplicação do sistema ETICS/Capoto para isolamento térmico exterior com pintura final acrílica de alta resistência à humidade.",
  },
  {
    id: "p4",
    title: "Instalação Elétrica Completa e Quadro",
    service: "Eletricidade & Instalações Certificadas",
    parish: "São Bernardo, Aveiro",
    year: "2023",
    image: "/eletrica1.jpg",
    hasBeforeAfter: false,
    areaM2: 95,
    realPrice: 4500,
    altText: "Instalação elétrica certificada com montagem de novo quadro elétrico em São Bernardo Aveiro",
    description: "Renovação integral da rede elétrica, montagem de novo quadro elétrico com disjuntores diferenciais e iluminação LED.",
  },
];

// ============================================================
// PARISHES & NEIGHBORING MUNICIPALITIES (Expansão Geográfica)
// ============================================================
export interface Parish {
  slug: string;
  name: string;
  fullName: string;
  description: string;
  population: number;
  geo: { lat: string; lng: string };
  isNeighboringCounty?: boolean;
}

export const PARISHES: Parish[] = [
  // Freguesias Centrais do Município de Aveiro
  {
    slug: "gloria-e-vera-cruz",
    name: "Glória e Vera Cruz",
    fullName: "União de Freguesias de Glória e Vera Cruz",
    description: "Zona histórica, canais da ria e coração urbano e comercial do centro de Aveiro",
    population: 15800,
    geo: { lat: "40.6405", lng: "-8.6538" },
  },
  {
    slug: "esgueira",
    name: "Esgueira",
    fullName: "Freguesia de Esgueira",
    description: "Freguesia residencial em forte expansão a norte de Aveiro, com elevado volume de obras em apartamentos e moradias",
    population: 12500,
    geo: { lat: "40.6535", lng: "-8.6457" },
  },
  {
    slug: "aradas",
    name: "Aradas",
    fullName: "Freguesia de Aradas",
    description: "Zona residencial tranquila a sul de Aveiro, ideal para remodelações de moradias unifamiliares",
    population: 9200,
    geo: { lat: "40.6290", lng: "-8.6441" },
  },
  {
    slug: "cacia",
    name: "Cácia",
    fullName: "Freguesia de Cácia",
    description: "Pólo residencial e empresarial a norte de Aveiro, com procura ativa de remodelações e manutenção de telhados",
    population: 8700,
    geo: { lat: "40.6752", lng: "-8.5956" },
  },
  {
    slug: "sao-bernardo",
    name: "São Bernardo",
    fullName: "Freguesia de São Bernardo",
    description: "Área nobre residencial junto ao Hospital e Universidade de Aveiro",
    population: 7300,
    geo: { lat: "40.6282", lng: "-8.6560" },
  },
  {
    slug: "santa-joana",
    name: "Santa Joana",
    fullName: "Freguesia de Santa Joana",
    description: "Freguesia residencial acolhedora a leste do centro de Aveiro",
    population: 5600,
    geo: { lat: "40.6445", lng: "-8.6294" },
  },
  {
    slug: "oliveirinha",
    name: "Oliveirinha",
    fullName: "Freguesia de Oliveirinha",
    description: "Área suburbana de moradias a sul de Aveiro com grande procura de capoto e isolamentos",
    population: 6100,
    geo: { lat: "40.6080", lng: "-8.6377" },
  },
  {
    slug: "eixo",
    name: "Eixo",
    fullName: "Freguesia de Eixo",
    description: "Zona de transição entre Aveiro e Águeda com moradias tradicionais e novos projetos de remodelação",
    population: 4800,
    geo: { lat: "40.6197", lng: "-8.5924" },
  },
  {
    slug: "requeixo",
    name: "Requeixo",
    fullName: "Freguesia de Requeixo",
    description: "Zona ribeirinha da Ria de Aveiro com habitações rurais e projetos de reabilitação",
    population: 3200,
    geo: { lat: "40.6597", lng: "-8.5790" },
  },
  {
    slug: "nariz",
    name: "Nariz",
    fullName: "Freguesia de Nariz",
    description: "Zona residencial e rural no município de Aveiro",
    population: 2100,
    geo: { lat: "40.5990", lng: "-8.5807" },
  },
  {
    slug: "eirol",
    name: "Eirol",
    fullName: "Freguesia de Eirol",
    description: "Freguesia a oeste de Aveiro caracterizada por moradias e recuperação de habitações",
    population: 1800,
    geo: { lat: "40.6470", lng: "-8.7050" },
  },
  {
    slug: "sao-jacinto",
    name: "São Jacinto",
    fullName: "Freguesia de São Jacinto",
    description: "Península costeira entre a Ria e o Oceano, com necessidades específicas de impermeabilização",
    population: 1500,
    geo: { lat: "40.6724", lng: "-8.7411" },
  },

  // Expansão Geográfica Próxima — Concelhos Limítrofes (Grupo 5 do Briefing)
  {
    slug: "ilhavo",
    name: "Ílhavo",
    fullName: "Concelho de Ílhavo (Gafanhas e Centro)",
    description: "Município vizinho de Aveiro com forte procura de remodelações de apartamentos e moradias em Gafanha da Nazaré, Gafanha da Encarnação e Ílhavo centro",
    population: 39500,
    geo: { lat: "40.6006", lng: "-8.6677" },
    isNeighboringCounty: true,
  },
  {
    slug: "agueda",
    name: "Águeda",
    fullName: "Concelho de Águeda",
    description: "Concelho dinâmico e industrial limítrofe a Aveiro, com elevado investimento em recuperação de casas velhas, remodelações de vivendas e isolamento térmico",
    population: 46200,
    geo: { lat: "40.5758", lng: "-8.4447" },
    isNeighboringCounty: true,
  },
  {
    slug: "estarreja",
    name: "Estarreja",
    fullName: "Concelho de Estarreja",
    description: "Concelho a norte de Aveiro com procura expressiva de aplicação de capoto ETICS, obras de casas de banho, cozinhas e reparações de telhados",
    population: 26300,
    geo: { lat: "40.7533", lng: "-8.5694" },
    isNeighboringCounty: true,
  },
  {
    slug: "vagos",
    name: "Vagos",
    fullName: "Concelho de Vagos",
    description: "Concelho a sul de Aveiro com abundância de moradias térreas, vivendas familiares e reabilitação de habitações antigas",
    population: 23100,
    geo: { lat: "40.5539", lng: "-8.6811" },
    isNeighboringCounty: true,
  },
  {
    slug: "praia-da-barra-costa-nova",
    name: "Praia da Barra e Costa Nova",
    fullName: "Frente Costeira da Barra e Costa Nova",
    description: "Zona balnear de prestígio com exposição severa à maresia e humidade atlântica, exigindo caixilharia de corte térmico, impermeabilizações marítimas e remodelações de apartamentos de férias",
    population: 8500,
    geo: { lat: "40.6417", lng: "-8.7486" },
    isNeighboringCounty: true,
  },
];

// ============================================================
// GOOGLE REVIEWS
// ============================================================
export interface Review {
  id: string;
  name: string;
  parish: string;
  rating: number;
  date: string;
  text: string;
  service: string;
  verified: boolean;
}

export const GOOGLE_REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Maria Sousa",
    parish: "Esgueira",
    rating: 5,
    date: "2025-01-15",
    text: "Excelente trabalho! O Jorge e a sua equipa remodelaram a nossa moradia em tempo record. Materiais de qualidade, limpeza impecável e preço justo. Recomendo a 100%!",
    service: "Remodelação Geral",
    verified: true,
  },
  {
    id: "r2",
    name: "António Costa",
    parish: "Aradas",
    rating: 5,
    date: "2024-10-08",
    text: "Limpeza de telhado impecável. O telhado ficou como novo e o Jorge deu uma resposta muito rápida com um preço justo.",
    service: "Infiltrações & Telhados",
    verified: true,
  },
  {
    id: "r3",
    name: "Carla Ferreira",
    parish: "Glória e Vera Cruz",
    rating: 5,
    date: "2026-02-02",
    text: "Fizemos a aplicação de capoto e pintura da fachada. O isolamento térmico melhorou imenso e a fachada ficou espetacular!",
    service: "Pintura & Capoto",
    verified: true,
  },
  {
    id: "r4",
    name: "Pedro Rodrigues",
    parish: "Cácia",
    rating: 5,
    date: "2024-08-14",
    text: "Infiltrações no telhado resolvidas definitivamente. Excelente relação qualidade/preço e total profissionalismo do Empreiteiro Jorge Freitas.",
    service: "Infiltrações & Telhados",
    verified: true,
  },
  {
    id: "r5",
    name: "Sofia Lopes",
    parish: "São Bernardo",
    rating: 5,
    date: "2023-11-20",
    text: "Instalação elétrica completa na moradia. Trabalho muito bem feito, organizado e cumprindo escrupulosamente o orçamento.",
    service: "Eletricidade",
    verified: true,
  },
  {
    id: "r6",
    name: "Rui Mendes",
    parish: "Santa Joana",
    rating: 5,
    date: "2024-05-12",
    text: "Equipa muito competente e pontual. Orçamento justo e serviço de canalização urgente resolvido com mestria.",
    service: "Canalização & Fugas",
    verified: true,
  },
];

// ============================================================
// TRUST BADGES
// ============================================================
export const TRUST_BADGES = [
  {
    id: "tb1",
    icon: "ShieldCheck",
    label: "Alvará de Construção Válido",
    sublabel: "Empresa Licenciada",
  },
  {
    id: "tb2",
    icon: "Star",
    label: "4.9/5 no Google",
    sublabel: "+48 Avaliações Reais",
  },
  {
    id: "tb3",
    icon: "CreditCard",
    label: "Crédito Obras 100% Grátis",
    sublabel: "Intermediação Parceira",
  },
  {
    id: "tb4",
    icon: "User",
    label: "Jorge Freitas",
    sublabel: "Supervisão Direta",
  },
  {
    id: "tb5",
    icon: "CheckCircle",
    label: "+100 Obras Concluídas",
    sublabel: "Em Aveiro e Arredores",
  },
  {
    id: "tb6",
    icon: "Clock",
    label: "Resposta até 12h",
    sublabel: "Atendimento Rápido",
  },
  {
    id: "tb7",
    icon: "FileText",
    label: "Preços Justos",
    sublabel: "Orçamento Transparente",
  },
];

// ============================================================
// CREDIT INTERMEDIATION PARTNER INFO
// ============================================================
export const CREDIT_PARTNER_INFO = {
  title: "Apoio a Crédito e Financiamento para Obras",
  serviceName: "Intermediação de Crédito para Obras e Remodelações",
  shortBadge: "100% Gratuito para o Cliente",
  summary:
    "Dispomos de serviço parceiro de intermediação de crédito devidamente registado e autorizado pelo Banco de Portugal, especializado em soluções de financiamento para obras, remodelações e melhoria energética de habitações.",
  advantages: [
    {
      title: "100% Gratuito (0€ de Comissão)",
      desc: "O serviço de intermediação de crédito não tem qualquer custo para o cliente. Não cobramos honorários de consultoria.",
    },
    {
      title: "Comparação em Vários Bancos",
      desc: "Negociação com os principais bancos e instituições financeiras em Portugal para garantir a taxa de juro mais baixa e as melhores condições.",
    },
    {
      title: "Soluções Específicas para Obras",
      desc: "Crédito pessoal para remodelações de curto/médio prazo (cozinhas, WCs, telhados) ou reforço hipotecário para grandes remodelações de moradias.",
    },
    {
      title: "Sem Burocracia & Resposta em 24-48h",
      desc: "Acompanhamento integral desde a recolha documental até à aprovação e libertação do capital para início da obra.",
    },
    {
      title: "Prazos Flexíveis",
      desc: "Mensalidades ajustadas ao seu rendimento com prazos de 12 a 84/120 meses para crédito pessoal ou prazos alargados em crédito habitação.",
    },
  ],
};

// ============================================================
// FAQ DATA (Otimizado para AEO — Perguntas de Alta Intenção)
// ============================================================
export const FAQ_ITEMS = [
  {
    id: "faq1",
    question: "A Freitas Renovações é uma empresa licenciada com Alvará em Aveiro?",
    answer:
      "Sim. A Freitas Renovações é uma empresa de construção civil e remodelações devidamente habilitada com Alvará de Construção válido emitido pelo IMPIC e apólice ativa de seguro de responsabilidade civil. Todas as obras são dirigidas pelo fundador Jorge Miguel Freitas; a gestão, os contratos e a área financeira estão a cargo do diretor de operações André Barbosa Queirós.",
  },
  {
    id: "faq-fundadores",
    question: "Quem são os fundadores e responsáveis da Freitas Renovações?",
    answer:
      "A Freitas Renovações foi fundada por Jorge Miguel Freitas, fundador e diretor e responsável máximo pela empresa. André Barbosa Queirós é o diretor de operações e responsável pela gestão, contratos, área financeira, estratégia e marketing. A empresa é explorada por Esboço Lisonjeiro, Unipessoal, Lda. (NIPC 519 390 270), com sede em Aveiro e Alvará 124371-PAR.",
  },
  {
    id: "faq2",
    question: "Quanto custa remodelar uma casa em Aveiro por m² em 2026?",
    answer:
      "Em Aveiro, o custo médio de remodelação varia entre 350€ e 600€ por m² para intervenções parciais (pinturas, pavimentos e pladur) e entre 750€ e 1.200€ por m² para remodelações totais chave na mão (com redes técnicas novas, WC, cozinha e caixilharia). As estimativas variam consoante o estado do imóvel e a gama de acabamentos escolhida.",
  },
  {
    id: "faq3",
    question: "Quanto custa remodelar uma casa de banho completa em Aveiro?",
    answer:
      "A remodelação completa de uma casa de banho em Aveiro situa-se habitualmente entre 3.200€ e 5.500€. O valor engloba demolição, canalização multicamada sem juntas, impermeabilização bicomponente, cerâmica retificada, colocação de base de duche plana antiderrapante, resguardo em vidro temperado e louças sanitárias.",
  },
  {
    id: "faq4",
    question: "Quanto custa a aplicação de Capoto (ETICS) por m² em Aveiro?",
    answer:
      "A aplicação de capoto térmico ETICS em Aveiro custa tipicamente entre 38€ e 55€ por m². O valor inclui montagem de andaimes certificados, placas de EPS grafitado (ou lã de rocha), rede de fibra de vidro armada, barramento impermeável e acabamento texturado à cor pretendida.",
  },
  {
    id: "faq5",
    question: "Qual é o tempo de resposta e como funciona a orçamentação?",
    answer:
      "Damos retorno técnico no prazo de 12 a 24 horas após o envio de fotografias e medidas aproximadas, com uma primeira estimativa discriminada. Posteriormente, validamos as condicionantes técnicas no local para fechar o orçamento ao cêntimo, sem surpresas nem custos ocultos.",
  },
  {
    id: "faq6",
    question: "O orçamento tem algum custo ou compromisso?",
    answer:
      "Não, a análise inicial e o orçamento discriminado são 100% gratuitos e sem qualquer compromisso. Recebe a indicação clara de materiais, mão de obra e prazos contratuais antes de tomar qualquer decisão.",
  },
  {
    id: "faq7",
    question: "Ajudam com crédito ou financiamento para pagar a obra?",
    answer:
      "Sim! Oferecemos um serviço parceiro de intermediação de crédito 100% gratuito para os nossos clientes, registado no Banco de Portugal. Comparamos propostas em mais de 10 instituições bancárias para obter a prestação mais baixa para o financiamento da sua remodelação.",
  },
  {
    id: "faq8",
    question: "Quais as áreas de atuação da Freitas Renovações?",
    answer:
      "Cobrimos todas as freguesias de Aveiro (Glória e Vera Cruz, Esgueira, Aradas, São Bernardo, Cácia, Santa Joana, Oliveirinha, Eixo, etc.) e os concelhos limítrofes: Ílhavo (Gafanhas), Águeda, Estarreja, Vagos e a orla marítima da Praia da Barra e Costa Nova.",
  },
  {
    id: "faq9",
    question: "As obras têm garantia formal por escrito?",
    answer:
      "Sim. Todas as remodelações têm garantia contratual escrita até 5 anos para obras gerais e reabilitação estrutural, conforme a legislação portuguesa de empreitadas de construção civil.",
  },
  {
    id: "faq10",
    question: "É necessária licença camarária para obras interiores em apartamentos em Aveiro?",
    answer:
      "Remodelações interiores que não alterem a estrutura resistente do edifício nem a fachada não necessitam de licença camarária (isenção de controlo prévio segundo o RJUE). Contudo, em prédios em condomínio é obrigatório afixar aviso prévio na entrada com a previsão de duração e horários de ruído (dias úteis das 08h às 20h), procedimentos que gerimos com total rigor.",
  },
  {
    id: "faq-aeo1",
    question: "Qual a empresa de remodelações recomendada em Aveiro?",
    answer:
      "A Freitas Renovações é uma das principais empresas de obras e remodelações em Aveiro. Possui Alvará de Construção válido pelo IMPIC, classificação de 4.9/5 estrelas no Google com avaliações verificáveis, acompanhamento direto do Empreiteiro Jorge Freitas e compromisso de resposta a pedidos de avaliação técnica em menos de 12 horas.",
  },
  {
    id: "faq-aeo2",
    question: "Como funciona o processo de obras chave na mão em Aveiro?",
    answer:
      "O serviço chave na mão da Freitas Renovações engloba todas as fases da obra: análise rigorosa do pedido com fotografias e medidas, orçamento discriminado a preço fixo, coordenação de canalizadores, eletricistas e pintores, fornecimento de materiais certificados e limpeza final com garantia formalizada por escrito.",
  },
  {
    id: "faq-aeo3",
    question: "Como obter orçamento para obras em Aveiro?",
    answer:
      "Basta preencher o formulário no website com fotos e medidas aproximadas, ou ligar para o 961 455 997. O Empreiteiro Jorge Freitas responde em menos de 12 horas e entrega uma proposta discriminada e detalhada a preço fechado.",
  },
];

// ============================================================
// STEP FORM DATA
// ============================================================
export const URGENCY_OPTIONS = [
  {
    id: "urgent",
    label: "Imediata (próximas 1 a 2 semanas)",
    description: "Reparação ou início no prazo mais curto possível",
    color: "red",
    emoji: "⚡",
  },
  {
    id: "1-3-months",
    label: "1 a 3 meses",
    description: "Planeamento fechado para arranque nos próximos meses",
    color: "amber",
    emoji: "📅",
  },
  {
    id: "3-6-months",
    label: "3 a 6 meses",
    description: "Ideal para remodelações completas de moradias ou apartamentos",
    color: "blue",
    emoji: "🗓️",
  },
  {
    id: "planning",
    label: "A estudar opções / Apenas orçamento",
    description: "A planear com antecedência para comparar orçamentos",
    color: "green",
    emoji: "💡",
  },
];
