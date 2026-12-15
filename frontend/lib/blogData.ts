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
    slug: "departamento-financiero-ia-pyme-colombia",
    issueNumber: "Artículo #02",
    category: "Fintech & Billing B2B · Departamento Financiero IA",
    countryTag: "Colombia · PYMEs de 10 a 100 Personas",
    title:
      "Departamento Financiero con 12 Agentes de IA y Software 100% Open Source para PYMEs en Colombia",
    subtitle:
      "Cómo articular Casbin, PostgreSQL, Blnk Financial Ledger Core y Presenton sobre un Servidor Torre PYME DDR5 ECC para pasar de teclear facturas y montar el mismo Excel cada mes a revisar una única lista diaria de lo que espera tu OK.",
    excerpt:
      "Segundo caso real diseñado con OSS Atlas para empresas de 10 a 100 personas en Colombia: arquitectura de 4 capas completas (Health Score 95.6%), detalle de cada solución y sus costos reales, el modelo de 1 Director Financiero + 12 agentes con 3 candados anti-error, requisitos físicos en oficina y capacidad multiusuario.",
    publishedAt: "15 de diciembre de 2026",
    readingTime: "15 min de lectura",
    author: "EdisonPEÑA (Iotdico)",
    authorRole: "Creador & Arquitecto Principal · OSS Atlas",
    coverImage: "/blog/images/hero-finance-ai-colombia.jpg",
    pdfUrl: "/blog/oss-atlas-departamento-financiero-ia-colombia.pdf",
    pdfFileName: "OSS-Atlas-Caso-02-Departamento-Financiero-IA-PYME-Colombia.pdf",
    tags: [
      "Fintech PYME Colombia",
      "Casbin RBAC",
      "PostgreSQL ACID",
      "Blnk Ledger",
      "Presenton AI",
      "12 Agentes Financieros",
      "On-Premise DDR5 ECC",
      "Conciliación Bancaria",
    ],
    stackSummary: [
      {
        name: "Casbin Authorization Engine",
        repo: "casbin/casbin",
        license: "Apache-2.0",
        healthScore: "94.8%",
        rrfScore: "0.0143",
        layer: "Capa 1 · Control de Permisos RBAC & Candado Humano",
      },
      {
        name: "PostgreSQL Relational Core",
        repo: "postgres/postgres",
        license: "PostgreSQL",
        healthScore: "99.0%",
        rrfScore: "0.0139",
        layer: "Capa 2 · Base ACID, Cero Duplicados & SIN DATO",
      },
      {
        name: "Blnk Financial Ledger Core",
        repo: "blnkfinance/blnk",
        license: "Apache-2.0",
        healthScore: "94.5%",
        rrfScore: "0.0325",
        layer: "Capa 3 · Doble Partida, Conciliación y Caja 90d",
      },
      {
        name: "Presenton AI Slide Builder",
        repo: "presenton/presenton",
        license: "Apache-2.0",
        healthScore: "93.9%",
        rrfScore: "0.0308",
        layer: "Capa 4 · Reportes Ejecutivos .PPTX y .PDF con IA",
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
