export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  description: string;
  categorySlug: string;
  imagePath: string;
  stock: boolean;
  badge?: string;
}

export const categories: Category[] = [
  {
    id: "cat_1",
    slug: "sedas-e-papeis",
    name: "Sedas & Papéis",
    description: "Papiros sagrados e fibras naturais para a confecção de seus ritos de combustão."
  },
  {
    id: "cat_2",
    slug: "vidrarias-alquimicas",
    name: "Vidrarias Alquímicas",
    description: "Cálices de borossilicato e tubos forjados em altas temperaturas para purificação."
  },
  {
    id: "cat_3",
    slug: "vaporizadores",
    name: "Vaporizadores",
    description: "Artefatos tecnológicos que extraem a essência através da exalação etérea."
  },
  {
    id: "cat_4",
    slug: "instrumentos",
    name: "Instrumentos Sagrados",
    description: "Trituradores, piteiras e ferramentas essenciais para o preparo alquímico."
  }
];

export const products: Product[] = [
  // Vidrarias Alquímicas
  {
    id: "prod_1",
    slug: "calice-sopro-do-dragao",
    name: "Cálice de Borossilicato 'Sopro do Dragão'",
    price: 450.00,
    description: "Forjado em temperaturas que desafiam a própria natureza, este cálice (bong) de 40cm oferece um sistema de percolação tripla que resfria a fumaça ao ponto de cristalizá-la em pura essência mística.",
    categorySlug: "vidrarias-alquimicas",
    imagePath: "/images/products/calice-sopro-do-dragao.png",
    stock: true,
    badge: "Forja Recente"
  },
  {
    id: "prod_2",
    slug: "bubbler-esmeralda",
    name: "Borbulhador 'Lágrima de Esmeralda'",
    price: 280.00,
    description: "Um bubbler compacto com detalhes em vidro esmeralda. Seu formato ergonômico canaliza os fluxos de água para criar um vórtice purificador, elevando a densidade do vapor.",
    categorySlug: "vidrarias-alquimicas",
    imagePath: "/images/products/bubbler-esmeralda.png",
    stock: true
  },
  {
    id: "prod_3",
    slug: "pipe-obsidiana",
    name: "Cachimbo de Obsidiana 'Corte Noturno'",
    price: 120.00,
    description: "Esculpido a partir de vidro negro polido, este artefato minimalista absorve a luz e entrega um fluxo direto e inalterado. Indispensável para rituais ágeis.",
    categorySlug: "vidrarias-alquimicas",
    imagePath: "/images/products/pipe-obsidiana.png",
    stock: false,
    badge: "Esgotado"
  },

  // Instrumentos Sagrados
  {
    id: "prod_4",
    slug: "triturador-titanio",
    name: "Triturador de Titânio e Latão",
    price: 180.50,
    description: "Com dentes afiados forjados em titânio e uma carcaça pesada de latão envelhecido, este moedor desfaz a matéria prima com a precisão de um relógio astral.",
    categorySlug: "instrumentos",
    imagePath: "/images/products/triturador-titanio.png",
    stock: true,
    badge: "Artefato Mestre"
  },
  {
    id: "prod_5",
    slug: "piteira-vidro-murano",
    name: "Piteira Longa de Murano",
    price: 65.00,
    description: "Artesanalmente soprada, cada piteira possui espirais internas de cores místicas que resfriam o fluxo e impedem a passagem de impurezas para o seu templo corporal.",
    categorySlug: "instrumentos",
    imagePath: "/images/products/piteira-vidro-murano.png",
    stock: true
  },
  {
    id: "prod_6",
    slug: "bandeja-alquimica",
    name: "Bandeja de Rituais em Nogueira",
    price: 145.00,
    description: "Uma base sólida de madeira de nogueira com inscrições arcanas entalhadas. Perfeita para organizar suas ervas legais e ferramentas sem desperdiçar um único grão.",
    categorySlug: "instrumentos",
    imagePath: "/images/products/bandeja-alquimica.png",
    stock: true
  },

  // Sedas & Papéis
  {
    id: "prod_7",
    slug: "papiros-folha-de-cobre",
    name: "Papiros Orgânicos 'Folha de Cobre'",
    price: 25.00,
    description: "Papéis extra finos de combustão lenta, feitos sem processos químicos abrasivos. Proporcionam a transcrição perfeita da chama sem interferir no aroma original.",
    categorySlug: "sedas-e-papeis",
    imagePath: "/images/products/papiros-folha-de-cobre.png",
    stock: true,
    badge: "O Mais Procurado"
  },
  {
    id: "prod_8",
    slug: "sedas-celulose-cristal",
    name: "Transparência de Cristal (Celulose)",
    price: 30.00,
    description: "Papel de celulose purificada, 100% natural, permitindo que o alquimista observe a matéria contida no feixe. Combustão uniforme e sem resíduos de cinza branca.",
    categorySlug: "sedas-e-papeis",
    imagePath: "/images/products/sedas-celulose-cristal.png",
    stock: true
  },
  {
    id: "prod_9",
    slug: "cones-artesanais",
    name: "Cones Pré-Forjados (Pack com 6)",
    price: 45.00,
    description: "Para momentos em que o ritual requer pressa. Cones artesanais pré-enrolados com goma arábica natural, prontos para serem preenchidos com a sua oferenda.",
    categorySlug: "sedas-e-papeis",
    imagePath: "/images/products/cones-artesanais.png",
    stock: true
  },

  // Vaporizadores
  {
    id: "prod_10",
    slug: "vaporizador-astral-pro",
    name: "Condensador Astral Pro",
    price: 1850.00,
    description: "O pináculo da tecnologia esotérica. Este vaporizador de ervas secas possui aquecimento híbrido (condução e convecção), extraindo o espírito da planta sem combustão.",
    categorySlug: "vaporizadores",
    imagePath: "/images/products/vaporizador-astral-pro.png",
    stock: true,
    badge: "Artefato Ancestral"
  },
  {
    id: "prod_11",
    slug: "caneta-alquimica",
    name: "Caneta de Vaporização 'Aura'",
    price: 320.00,
    description: "Discreta como uma sombra. Uma bateria elegante com rosca 510 universal, acabamento em metal escovado e controle de temperatura variável em três estágios místicos.",
    categorySlug: "vaporizadores",
    imagePath: "/images/products/caneta-alquimica.png",
    stock: true
  },
  {
    id: "prod_12",
    slug: "vaporizador-mesa-vulcao",
    name: "Caldeirão de Mesa 'Vulcão Ethereal'",
    price: 3200.00,
    description: "Um totem fixo para seu altar. Aquece o ar que passa pela câmara, preenchendo balões de contenção com uma névoa densa e pura. O ápice do luxo nas sessões em grupo.",
    categorySlug: "vaporizadores",
    imagePath: "/images/products/vaporizador-mesa-vulcao.png",
    stock: false,
    badge: "Esgotado"
  }
];
