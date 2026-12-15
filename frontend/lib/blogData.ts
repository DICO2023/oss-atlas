export interface BlogPostMeta {
  slug: string;
  issueNumber: string;
  category: string;
  countryTag: string;
  title: string;
  subtitle: string;
  excerpt: string;
  publishedAt: string;
  readingTime: string;
  author: string;
  authorRole: string;
  coverImage: string;
  pdfUrl: string;
  pdfFileName: string;
  tags: string[];
  stackSummary: {
    name: string;
    repo: string;
    license: string;
    healthScore: string;
    rrfScore: string;
    layer: string;
  }[];
  hardwareSummary: {
    tierName: string;
    priceUsd: string;
    cloudEquivalentUsd: string;
    breakEven: string;
    yearOneSavings: string;
  };
}

export const BLOG_POSTS: BlogPostMeta[] = [
  {
    slug: "asistente-juridico-colombia-oss-atlas",
    issueNumber: "Artículo #01",
    category: "Caso de Estudio LegalTech · Arquitectura B2B",
    countryTag: "Colombia · Rama Judicial Regional",
    title:
      "Asistente de Consulta Jurídica en Colombia 100% Open Source: Arquitectura RAG, Trazabilidad Inmutable y Hardware On-Premise",
    subtitle:
      "Cómo articular Vane (ex-Perplexica), Meetily, crewAI y Blnk Ledger sobre un Servidor Torre PYME DDR5 ECC para recuperar normas y jurisprudencia con citas verificables, distinguir borradores de asesoría formal y auditar cada radicado sin depender de nubes propietarias.",
    excerpt:
      "Primer caso real diseñado con el Arquitecto RAG de OSS Atlas para un despacho jurídico en Colombia: análisis exhaustivo de las 4 soluciones open source (características, uso diario, costos reales y licencias), diagrama de articulación end-to-end, necesidades físicas de instalación en oficina y capacidad real de usuarios en paralelo.",
    publishedAt: "15 de diciembre de 2026",
    readingTime: "16 min de lectura",
    author: "EdisonPEÑA (Iotdico)",
    authorRole: "Creador & Arquitecto Principal · OSS Atlas",
    coverImage: "/blog/images/hero-legal-colombia-oss.jpg",
    pdfUrl: "/blog/oss-atlas-asistente-juridico-colombia.pdf",
    pdfFileName: "OSS-Atlas-Caso-01-Asistente-Juridico-Colombia.pdf",
    tags: [
      "LegalTech Colombia",
      "Vane AI Search",
      "Meetily",
      "crewAI",
      "Blnk Ledger",
      "On-Premise DDR5 ECC",
      "Ley 1581",
      "RAG Sin Alucinaciones",
    ],
    stackSummary: [
      {
        name: "Blnk Financial Ledger Core",
        repo: "blnkfinance/blnk",
        license: "Apache-2.0",
        healthScore: "94.5%",
        rrfScore: "0.0161",
        layer: "Capa 3 · Ledger Inmutable & Control Financiero",
      },
      {
        name: "Meetily AI Meeting Assistant",
        repo: "Zackriya-Solutions/meetily",
        license: "MIT",
        healthScore: "95.45%",
        rrfScore: "0.0296",
        layer: "Capa 4 · Captura & Transcripción Privada Local",
      },
      {
        name: "crewAI",
        repo: "crewAIInc/crewAI",
        license: "MIT",
        healthScore: "93.35%",
        rrfScore: "0.0164",
        layer: "Capa 4 · Orquestación Multi-Agente & Revisión",
      },
      {
        name: "Vane (ex-Perplexica) AI Search",
        repo: "ItzCrazyKns/Vane",
        license: "MIT",
        healthScore: "95.8%",
        rrfScore: "0.0161",
        layer: "Capa 4 · Búsqueda Jurídica con Citas Verificables",
      },
    ],
    hardwareSummary: {
      tierName: "Servidor Torre PYME (DDR5 ECC Enterprise Tower)",
      priceUsd: "$1,950 USD",
      cloudEquivalentUsd: "~$540 USD/mes",
      breakEven: "3.6 meses",
      yearOneSavings: "+$4,530 USD",
    },
  },
];

export function getBlogPostBySlug(slug: string): BlogPostMeta | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
