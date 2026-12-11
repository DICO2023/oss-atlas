/**
 * OSS Atlas — Catálogo y Motor de Dimensionamiento de Hardware Físico (Capa 0 On-Premise)
 * Actualizado 2026: recomienda las máquinas físicas óptimas para auto-hospedar las 4 capas
 * de software (DBS, AUTH, PAYMENTS, AI) con enlaces de Amazon Associates (iotdico-20)
 * y métricas multidimensionales para el Diagrama Radar.
 */

export interface HardwareSpecs {
  cpu: string;
  coresThreads: string;
  ram: string;
  storage: string;
  network: string;
  powerConsumptionWatts: string;
  formFactor: string;
  expansionSlots: string;
}

export interface HardwareRadarScore {
  compute: number;        // Cómputo CPU/GPU (0-100)
  ram: number;            // Memoria RAM y ECC (0-100)
  storageIOPS: number;    // Velocidad Almacenamiento NVMe IOPS (0-100)
  network: number;        // Ancho de banda de Red (0-100)
  costEfficiency: number; // Retorno de inversión y bajo consumo (0-100)
}

export interface HardwareTier {
  id: "homelab_minipc" | "sme_tower" | "enterprise_rack" | "ai_workstation";
  name: { es: string; en: string };
  categoryBadge: { es: string; en: string };
  tagline: { es: string; en: string };
  specs: HardwareSpecs;
  pros: { es: string[]; en: string[] };
  cons: { es: string[]; en: string[] };
  idealWorkload: { es: string; en: string };
  estimatedPriceUSD: number;
  monthlyCloudEquivalentUSD: number;
  breakEvenMonths: number;
  amazonSearchQuery: string;
  amazonAffiliateUrl: string;
  radarScores: HardwareRadarScore;
}

export const AMAZON_AFFILIATE_TAG = process.env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG || "iotdico-20";

export function hasAffiliateTag(): boolean {
  return typeof AMAZON_AFFILIATE_TAG === "string" && AMAZON_AFFILIATE_TAG.trim().length > 0;
}

export function buildAmazonAffiliateUrl(searchQuery: string, tag: string = AMAZON_AFFILIATE_TAG): string {
  const encodedQuery = encodeURIComponent(searchQuery);
  const activeTag = tag || AMAZON_AFFILIATE_TAG;
  if (activeTag && activeTag.trim().length > 0) {
    return `https://www.amazon.com/s?k=${encodedQuery}&tag=${activeTag.trim()}`;
  }
  return `https://www.amazon.com/s?k=${encodedQuery}`;
}

export const HARDWARE_CATALOG: HardwareTier[] = [
  {
    id: "homelab_minipc",
    name: {
      es: "Mini PC / Homelab Edge (Ryzen AI 9 / Ryzen 9 / Core Ultra)",
      en: "Mini PC / Homelab Edge (Ryzen AI 9 / Ryzen 9 / Core Ultra)",
    },
    categoryBadge: {
      es: "Nivel 1: Edge & Prototipos",
      en: "Tier 1: Edge & Prototyping",
    },
    tagline: {
      es: "Ultra-compacto, silencioso y de bajo consumo (35W-65W) con red 2.5G/10G para MVPs, staging y equipos ágiles.",
      en: "Ultra-compact, whisper-quiet and low-power (35W-65W) with 2.5G/10G networking for MVPs, staging and agile teams.",
    },
    specs: {
      cpu: "AMD Ryzen AI 9 HX 370 / Ryzen 9 9955HX / Intel Core Ultra 9",
      coresThreads: "12C/24T a 16C/32T (hasta 5.1 GHz + NPU 50 TOPS)",
      ram: "64 GB DDR5 5600 MHz Dual-Channel (escalable a 96-128 GB)",
      storage: "2 TB NVMe M.2 PCIe 4.0 (7,000 MB/s lectura)",
      network: "Dual 2.5 GbE LAN (opción Dual 10G SFP+) + Wi-Fi 7",
      powerConsumptionWatts: "35W - 65W TDP",
      formFactor: "Mini PC Ultra Pequeño (0.8L - 1.8L)",
      expansionSlots: "2x-3x M.2 PCIe 4.0, 2x USB4 / PCIe x16 (en MS-A2)",
    },
    pros: {
      es: [
        "Inversión inicial contenida con retorno en ~3.4 meses frente a nube gestionada",
        "Consumo eléctrico mínimo para operar 24/7 en oficina sin ruido",
        "Doble puerto 2.5 GbE / 10G SFP+ para aislar tráfico de base de datos y web",
      ],
      en: [
        "Low upfront capex with ~3.4-month ROI versus managed cloud instances",
        "Minimal power draw for silent 24/7 continuous office operation",
        "Dual 2.5 GbE / 10G SFP+ ports to segregate database and public traffic",
      ],
    },
    cons: {
      es: [
        "No soporta memoria RAM con corrección de errores (ECC) en la mayoría de modelos",
        "Sin bahías hot-plug de 3.5\" para arreglos RAID mecánicos de gran volumen",
      ],
      en: [
        "Lacks ECC memory support on most consumer mini PC form factors",
        "No 3.5\" hot-swap bays for large mechanical redundancy RAID arrays",
      ],
    },
    idealWorkload: {
      es: "Docker Compose, Supabase, PocketBase, Valkey, Better Auth, Authentik y CopilotKit para hasta 50 usuarios concurrentes.",
      en: "Docker Compose, Supabase, PocketBase, Valkey, Better Auth, Authentik and CopilotKit for up to 50 concurrent users.",
    },
    estimatedPriceUSD: 850,
    monthlyCloudEquivalentUSD: 250,
    breakEvenMonths: 3.4,
    amazonSearchQuery: "Mini PC AMD Ryzen AI 9 HX 370 64GB DDR5 2TB NVMe Dual LAN",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("Mini PC AMD Ryzen AI 9 HX 370 64GB DDR5 2TB NVMe Dual LAN"),
    radarScores: {
      compute: 78,
      ram: 74,
      storageIOPS: 84,
      network: 78,
      costEfficiency: 98,
    },
  },
  {
    id: "sme_tower",
    name: {
      es: "Servidor Torre PYME (DDR5 ECC Enterprise Tower)",
      en: "SME Server Tower (DDR5 ECC Enterprise Grade)",
    },
    categoryBadge: {
      es: "Nivel 2: PYME & Oficina Local",
      en: "Tier 2: SME & Branch Office",
    },
    tagline: {
      es: "Fiabilidad corporativa con memoria DDR5 ECC, RAID redundante y gestión remota iDRAC/XCC2/IPMI sin requerir rack.",
      en: "Enterprise reliability with DDR5 ECC memory, redundant RAID, and remote iDRAC/XCC2/IPMI without a server rack.",
    },
    specs: {
      cpu: "Intel Xeon E-2400 / Xeon 6300 / AMD EPYC 4004-4005 Series",
      coresThreads: "8C/16T hasta 16C/32T Server Grade",
      ram: "64 GB - 128 GB DDR5 ECC Unbuffered (4400-5600 MT/s)",
      storage: "2x 2 TB NVMe Enterprise (BOSS/M.2) + 2x 4 TB SATA/SAS (RAID 1/10)",
      network: "Dual 1 GbE / 2.5 GbE + Puerto Dedicado iDRAC / XCC2 / IPMI",
      powerConsumptionWatts: "130W - 240W",
      formFactor: "Torre Servidor Compacta Silenciosa (17L - 4U Convertible)",
      expansionSlots: "PCIe Gen 5 / Gen 4, 3-4 bahías 3.5\" Enterprise",
    },
    pros: {
      es: [
        "Memoria DDR5 ECC que erradica corrupción silenciosa en transacciones y libros contables",
        "Gestión fuera de banda iDRAC / XClarity / IPMI para mantenimiento sin desplazamiento físico",
        "Chasis silencioso (17L en Dell T160 / Lenovo ST50 V3) apto para oficina sin cuarto frío",
      ],
      en: [
        "DDR5 ECC memory prevents silent bit-flip corruption in financial ledgers and databases",
        "Dedicated out-of-band iDRAC / XClarity / IPMI for remote bare-metal recovery",
        "Quiet 17L compact tower (Dell T160 / Lenovo ST50 V3) built for branch offices",
      ],
    },
    cons: {
      es: [
        "Mayor volumen físico que una Mini PC (requiere ubicación ventilada)",
        "Se recomienda acompañarlo con UPS dedicado de onda senoidal pura",
      ],
      en: [
        "Larger physical footprint than mini PCs (requires ventilated office placement)",
        "Recommended to pair with a dedicated pure sine-wave UPS battery",
      ],
    },
    idealWorkload: {
      es: "PostgreSQL transaccional, RustFS S3, Keycloak Enterprise IAM, Polar, Blnk, Kill Bill y Juspay con alta concurrencia.",
      en: "Mission-critical PostgreSQL, RustFS S3, Keycloak IAM, Polar, Blnk, Kill Bill and Juspay for high-concurrency billing.",
    },
    estimatedPriceUSD: 1950,
    monthlyCloudEquivalentUSD: 540,
    breakEvenMonths: 3.6,
    amazonSearchQuery: "Dell PowerEdge T160 T360 Server Tower Xeon E-2400 ECC DDR5",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("Dell PowerEdge T160 T360 Server Tower Xeon E-2400 ECC DDR5"),
    radarScores: {
      compute: 82,
      ram: 86,
      storageIOPS: 88,
      network: 80,
      costEfficiency: 90,
    },
  },
  {
    id: "enterprise_rack",
    name: {
      es: "Servidor Rackmount 1U/2U Enterprise (Data Center ECC)",
      en: "Enterprise 1U/2U Rack Server (Data Center ECC)",
    },
    categoryBadge: {
      es: "Nivel 3: Data Center & Alta Disponibilidad",
      en: "Tier 3: Data Center & High Availability",
    },
    tagline: {
      es: "Máximo rendimiento multi-hilo, fuentes redundantes Titanium y fibra 10GbE/25GbE para infraestructura crítica.",
      en: "Maximum multi-threaded throughput, redundant Titanium PSUs, and 10GbE/25GbE fiber for critical clusters.",
    },
    specs: {
      cpu: "AMD EPYC 9004/9005 / Dual Intel Xeon Silver-Gold (o EPYC 4564P 1U)",
      coresThreads: "32 Cores / 64 Threads hasta 64C/128T+",
      ram: "128 GB - 256 GB DDR5 ECC Registered (RDIMM)",
      storage: "4x 1.92 TB NVMe Enterprise U.2/U.3 Hot-Plug (RAID 10)",
      network: "Dual 10 GbE / 25 GbE SFP+ Fibra Óptica + IPMI Dedicado",
      powerConsumptionWatts: "450W - 750W (Fuentes Redundantes 1+1 Titanium)",
      formFactor: "Rackmount 1U / 2U para Gabinete Estándar 19\"",
      expansionSlots: "Hasta 6x PCIe 5.0, 8-16 bahías U.2/U.3 NVMe Hot-Swap",
    },
    pros: {
      es: [
        "Tolerancia total a fallos: fuentes redundantes 1+1 y discos NVMe U.3 hot-swap sin caída",
        "Red óptica 10/25 GbE SFP+ para latencias sub-milisegundo en clústeres de BD y S3",
        "Soporta cientos de contenedores Docker y clústeres Kubernetes multitenant de alta densidad",
      ],
      en: [
        "Full fault tolerance: 1+1 redundant PSUs and zero-downtime hot-swap U.3 NVMe drives",
        "Dual 10/25 GbE SFP+ fiber for sub-millisecond inter-node database and S3 cluster latency",
        "Powers hundreds of Docker containers and high-density multitenant Kubernetes clusters",
      ],
    },
    cons: {
      es: [
        "Requiere gabinete rack de 19\" con climatización o centro de colocation",
        "Nivel acústico elevado por ventiladores industriales de alta presión",
      ],
      en: [
        "Requires a 19\" server rack enclosure with active cooling or datacenter colocation",
        "High acoustic noise from high-RPM industrial blower fans",
      ],
    },
    idealWorkload: {
      es: "Clústeres pgvector/Qdrant a gran escala, RustFS multi-nodo, ClickHouse, Kubernetes multitenant y millones de req/día.",
      en: "Large-scale pgvector/Qdrant clusters, multi-node RustFS, ClickHouse, multitenant Kubernetes and millions of daily reqs.",
    },
    estimatedPriceUSD: 4900,
    monthlyCloudEquivalentUSD: 1400,
    breakEvenMonths: 3.5,
    amazonSearchQuery: "Supermicro Rackmount Server AMD EPYC 128GB DDR5 ECC 10GbE",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("Supermicro Rackmount Server AMD EPYC 128GB DDR5 ECC 10GbE"),
    radarScores: {
      compute: 96,
      ram: 98,
      storageIOPS: 98,
      network: 98,
      costEfficiency: 82,
    },
  },
  {
    id: "ai_workstation",
    name: {
      es: "AI Inference & Agentic Workstation (NVIDIA RTX 5090 32GB / Blackwell)",
      en: "AI Inference & Agentic Workstation (NVIDIA RTX 5090 32GB / Blackwell)",
    },
    categoryBadge: {
      es: "Nivel 4: IA Local & Modelos LLM",
      en: "Tier 4: Local AI & Self-Hosted LLMs",
    },
    tagline: {
      es: "Equipada con GPU Blackwell de 32GB GDDR7 (1.79 TB/s) o memoria unificada de 128GB para LLMs locales con privacidad 100%.",
      en: "Powered by 32GB GDDR7 Blackwell GPU (1.79 TB/s) or 128GB unified memory for 100% private local LLM inference.",
    },
    specs: {
      cpu: "AMD Ryzen 9 9950X / Intel Core Ultra 9 285K (16C-24C)",
      coresThreads: "16C/32T hasta 24C (hasta 5.7 GHz Boost)",
      ram: "128 GB DDR5 6000 MHz (o 128GB Unificada en DGX Spark / Mac Studio)",
      storage: "4 TB NVMe PCIe 5.0/4.0 para pesos de modelos y vectores RAG",
      network: "10 GbE LAN + 2.5 GbE + Wi-Fi 7",
      powerConsumptionWatts: "650W - 950W (Fuente 1200W ATX 3.1 Platinum)",
      formFactor: "Torre Workstation E-ATX con refrigeración líquida 360mm",
      expansionSlots: "NVIDIA RTX 5090 32GB GDDR7 (FP4/FP8 Tensor Cores, 1.79 TB/s)",
    },
    pros: {
      es: [
        "32 GB GDDR7 con 1.79 TB/s y Tensor Cores FP4/FP8 nativos para vLLM y SGLang a >120 tok/s",
        "Privacidad de datos 100% garantizada: ningún prompt ni documento confidencial sale de la empresa",
        "Ahorra más de $11,000 USD el primer año frente a instancias GPU dedicadas en la nube",
      ],
      en: [
        "32 GB GDDR7 at 1.79 TB/s with native FP4/FP8 Tensor Cores running vLLM & SGLang at >120 tok/s",
        "100% guaranteed data sovereignty: zero confidential prompts or documents leave premises",
        "Saves over $11,000 USD in Year 1 compared to rented cloud GPU instances",
      ],
    },
    cons: {
      es: [
        "Mayor demanda eléctrica bajo inferencia continua (requiere PSU ATX 3.1 1000W-1200W)",
        "La GPU dedicada concentra una porción significativa de la inversión inicial",
      ],
      en: [
        "Higher power draw under sustained inference (requires 1000W-1200W ATX 3.1 PSU)",
        "Dedicated flagship GPU accounts for a major share of initial upfront capex",
      ],
    },
    idealWorkload: {
      es: "vLLM, SGLang, Ollama, Chatterbox TTS, Docling OCR, OpenShorts, Upscayl, ACE-Step y agentes CopilotKit sin latencia cloud.",
      en: "vLLM, SGLang, Ollama, Chatterbox TTS, Docling OCR, OpenShorts, Upscayl, ACE-Step and CopilotKit with zero cloud lag.",
    },
    estimatedPriceUSD: 4250,
    monthlyCloudEquivalentUSD: 1350,
    breakEvenMonths: 3.1,
    amazonSearchQuery: "AI Workstation NVIDIA RTX 5090 32GB 128GB DDR5 4TB NVMe",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("AI Workstation NVIDIA RTX 5090 32GB 128GB DDR5 4TB NVMe"),
    radarScores: {
      compute: 99,
      ram: 92,
      storageIOPS: 96,
      network: 88,
      costEfficiency: 88,
    },
  },
];

export interface HardwareRecommendationResult {
  recommendedTier: HardwareTier;
  alternativeTier: HardwareTier;
  rationale: { es: string; en: string };
  isAiIntensive: boolean;
  totalMonthlyCloudCostUSD: number;
  estimatedAnnualSavingsUSD: number;
}

export function recommendHardwareForArchitecture(layers: {
  dbsTool?: string;
  authTool?: string;
  paymentsTool?: string;
  aiTool?: string;
}): HardwareRecommendationResult {
  const aiToolLower = (layers.aiTool || "").toLowerCase();
  const dbsToolLower = (layers.dbsTool || "").toLowerCase();
  const paymentsToolLower = (layers.paymentsTool || "").toLowerCase();
  const authToolLower = (layers.authTool || "").toLowerCase();

  // Detectar si requiere GPU local o memoria unificada masiva por herramientas de IA intensiva
  const isAiGpuIntensive =
    aiToolLower.includes("vllm") ||
    aiToolLower.includes("sglang") ||
    aiToolLower.includes("chatterbox") ||
    aiToolLower.includes("voice") ||
    aiToolLower.includes("video") ||
    aiToolLower.includes("short") ||
    aiToolLower.includes("upscayl") ||
    aiToolLower.includes("ollama") ||
    aiToolLower.includes("localai") ||
    aiToolLower.includes("ace-step") ||
    aiToolLower.includes("docling");

  // Detectar si es carga financiera/transaccional/almacenamiento crítica
  const isHighConcurrency =
    paymentsToolLower.includes("juspay") ||
    paymentsToolLower.includes("kill bill") ||
    paymentsToolLower.includes("blnk") ||
    paymentsToolLower.includes("polar") ||
    paymentsToolLower.includes("erpnext") ||
    paymentsToolLower.includes("lago") ||
    authToolLower.includes("keycloak") ||
    authToolLower.includes("zitadel") ||
    dbsToolLower.includes("postgres") ||
    dbsToolLower.includes("supabase") ||
    dbsToolLower.includes("rustfs") ||
    dbsToolLower.includes("clickhouse") ||
    dbsToolLower.includes("milvus");

  if (isAiGpuIntensive) {
    const recommendedTier = HARDWARE_CATALOG.find((t) => t.id === "ai_workstation")!;
    const alternativeTier = HARDWARE_CATALOG.find((t) => t.id === "enterprise_rack")!;
    return {
      recommendedTier,
      alternativeTier,
      isAiIntensive: true,
      rationale: {
        es: `Tu arquitectura integra aceleración de inteligencia artificial (${layers.aiTool || "Modelos de IA"}). La Estación de Trabajo de IA con GPU NVIDIA Blackwell (RTX 5090 32GB GDDR7) o memoria unificada de 128GB garantiza inferencia local a latencia ultra-baja y soberanía total de datos sin facturas por token.`,
        en: `Your architecture integrates artificial intelligence acceleration (${layers.aiTool || "AI Models"}). The AI Workstation with a dedicated NVIDIA Blackwell GPU (RTX 5090 32GB GDDR7) or 128GB unified memory guarantees ultra-low latency local inference and strict data sovereignty with zero per-token cloud bills.`,
      },
      totalMonthlyCloudCostUSD: recommendedTier.monthlyCloudEquivalentUSD,
      estimatedAnnualSavingsUSD: recommendedTier.monthlyCloudEquivalentUSD * 12 - recommendedTier.estimatedPriceUSD,
    };
  }

  if (isHighConcurrency) {
    const recommendedTier = HARDWARE_CATALOG.find((t) => t.id === "sme_tower")!;
    const alternativeTier = HARDWARE_CATALOG.find((t) => t.id === "enterprise_rack")!;
    return {
      recommendedTier,
      alternativeTier,
      isAiIntensive: false,
      rationale: {
        es: `Para soportar la combinación de base de datos transaccional, identidad y pagos (${layers.dbsTool || "DBS"} + ${layers.authTool || "AUTH"} + ${layers.paymentsTool || "PAYMENTS"}), recomendamos el Servidor Torre PYME con memoria DDR5 ECC contra corrupción silenciosa y almacenamiento RAID 1/10 redundante, alcanzando punto de equilibrio en ${recommendedTier.breakEvenMonths} meses.`,
        en: `To reliably host transactional databases, identity, and payment engines (${layers.dbsTool || "DBS"} + ${layers.authTool || "AUTH"} + ${layers.paymentsTool || "PAYMENTS"}), we recommend the SME Server Tower with DDR5 ECC memory to prevent silent bit flips and redundant RAID 1/10 storage, reaching cloud payback in ${recommendedTier.breakEvenMonths} months.`,
      },
      totalMonthlyCloudCostUSD: recommendedTier.monthlyCloudEquivalentUSD,
      estimatedAnnualSavingsUSD: recommendedTier.monthlyCloudEquivalentUSD * 12 - recommendedTier.estimatedPriceUSD,
    };
  }

  // Por defecto: Homelab Mini PC (alta eficiencia de costo para prototipos o pymes ágiles)
  const recommendedTier = HARDWARE_CATALOG.find((t) => t.id === "homelab_minipc")!;
  const alternativeTier = HARDWARE_CATALOG.find((t) => t.id === "sme_tower")!;
  return {
    recommendedTier,
    alternativeTier,
    isAiIntensive: false,
    rationale: {
      es: `Tu arquitectura es ágil y modular. La Mini PC Homelab Edge ofrece 64GB DDR5 y 2TB NVMe PCIe 4.0 con un consumo mínimo (35W-65W), ideal para auto-hospedar las 4 capas en Docker con un retorno de inversión en ${recommendedTier.breakEvenMonths} meses frente a la nube.`,
      en: `Your architecture is agile and modular. The Homelab Mini PC delivers 64GB DDR5 and 2TB NVMe PCIe 4.0 with whisper-low power draw (35W-65W), ideal for self-hosting all 4 layers in Docker with a ${recommendedTier.breakEvenMonths}-month ROI versus rented cloud instances.`,
    },
    totalMonthlyCloudCostUSD: recommendedTier.monthlyCloudEquivalentUSD,
    estimatedAnnualSavingsUSD: recommendedTier.monthlyCloudEquivalentUSD * 12 - recommendedTier.estimatedPriceUSD,
  };
}

/** Formateo de datos multidimensionales para el componente Recharts RadarChart */
export function getRadarComparisonData(lang: "es" | "en") {
  const dimensions = [
    { key: "compute", label: lang === "es" ? "Cómputo CPU/GPU" : "CPU/GPU Compute" },
    { key: "ram", label: lang === "es" ? "Memoria & ECC" : "RAM & ECC" },
    { key: "storageIOPS", label: lang === "es" ? "Almacenamiento NVMe" : "NVMe Storage" },
    { key: "network", label: lang === "es" ? "Red & Ancho de Banda" : "Network & Bandwidth" },
    { key: "costEfficiency", label: lang === "es" ? "Eficiencia ROI / Costo" : "Cost / ROI Efficiency" },
  ] as const;

  return dimensions.map((dim) => {
    const item: Record<string, string | number> = {
      dimension: dim.label,
      fullMark: 100,
    };
    for (const tier of HARDWARE_CATALOG) {
      item[tier.id] = tier.radarScores[dim.key];
    }
    return item;
  });
}

export type HardwareBrandName =
  | "Minisforum"
  | "Beelink"
  | "Geekom"
  | "GMKtec"
  | "Bosgame"
  | "Apple"
  | "NVIDIA"
  | "Dell"
  | "Lenovo"
  | "Supermicro"
  | "Microsoft";

export type HardwareBrandCategory =
  | "minipc_x86"
  | "enterprise_server"
  | "apple_silicon"
  | "nvidia_ai"
  | "mobile_workstation";

export interface HardwareBrandModel {
  id: string;
  brand: HardwareBrandName;
  model: string;
  category: HardwareBrandCategory;
  categoryLabel: { es: string; en: string };
  badge: { es: string; en: string };
  highlights: { es: string[]; en: string[] };
  targetWorkload: { es: string; en: string };
  specsSummary: string;
  estimatedPriceUSD: string;
  amazonSearchQuery: string;
  amazonAffiliateUrl: string;
  recommendedForTierId: "homelab_minipc" | "sme_tower" | "enterprise_rack" | "ai_workstation";
}

export const HARDWARE_BRAND_MODELS: HardwareBrandModel[] = [
  // 1. Minisforum MS-A2 (2025/2026 Zen 5 10GbE Homelab Flagship)
  {
    id: "minisforum_msa2",
    brand: "Minisforum",
    model: "Minisforum MS-A2 Workstation Mini (Ryzen 9 9955HX)",
    category: "minipc_x86",
    categoryLabel: { es: "Mini Workstation 10GbE Zen 5", en: "Zen 5 10GbE Mini Workstation" },
    badge: { es: "★ Nuevo Estándar Homelab", en: "★ New Homelab Standard" },
    highlights: {
      es: [
        "AMD Ryzen 9 9955HX Zen 5 (16 Cores / 32 Threads, hasta 5.1 GHz)",
        "Doble puerto 10G SFP+ Fibra/DAC + Doble 2.5 GbE RJ45",
        "Soporte hasta 96-128GB DDR5, SSD U.2 Enterprise y ranura PCIe 4.0 x16",
      ],
      en: [
        "AMD Ryzen 9 9955HX Zen 5 (16 Cores / 32 Threads, up to 5.1 GHz)",
        "Dual 10G SFP+ Fiber/DAC ports + Dual 2.5 GbE RJ45",
        "Supports up to 96-128GB DDR5, U.2 Enterprise SSD and PCIe 4.0 x16 slot",
      ],
    },
    targetWorkload: {
      es: "Clústeres Proxmox/Kubernetes, almacenamiento RustFS, firewalls OPNsense y microservicios sobre red 10GbE.",
      en: "Proxmox/Kubernetes clusters, RustFS object storage, OPNsense firewalls, and 10GbE microservices.",
    },
    specsSummary: "Ryzen 9 9955HX (16C/32T) | Hasta 128GB DDR5 | U.2 + M.2 NVMe | 2x 10G SFP+",
    estimatedPriceUSD: "$880 - $1,450",
    amazonSearchQuery: "Minisforum MS-A2 Ryzen 9 9955HX 64GB DDR5 10GbE SFP+",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("Minisforum MS-A2 Ryzen 9 9955HX 64GB DDR5 10GbE SFP+"),
    recommendedForTierId: "homelab_minipc",
  },

  // 2. Minisforum MS-01 (Probado Intel 10GbE Homelab)
  {
    id: "minisforum_ms01",
    brand: "Minisforum",
    model: "Minisforum MS-01 Workstation Mini (Intel i9)",
    category: "minipc_x86",
    categoryLabel: { es: "Mini PC Homelab 10GbE", en: "10GbE Homelab Mini PC" },
    badge: { es: "Clásico B2B 10GbE", en: "Proven B2B 10GbE" },
    highlights: {
      es: [
        "Doble puerto 10G SFP+ (Fibra/DAC) + Doble 2.5 GbE RJ45 con Intel vPro",
        "Intel Core i9-13900H / i9-12900H (14 Cores / 20 Threads)",
        "3 ranuras M.2 NVMe PCIe 4.0 + 1 ranura PCIe x16 de bajo perfil",
      ],
      en: [
        "Dual 10G SFP+ ports (Fiber/DAC) + Dual 2.5 GbE RJ45 with Intel vPro",
        "Intel Core i9-13900H / i9-12900H (14 Cores / 20 Threads)",
        "3x M.2 NVMe PCIe 4.0 slots + 1x low-profile PCIe x16 expansion slot",
      ],
    },
    targetWorkload: {
      es: "Nodos de virtualización Proxmox, servidores Postgres + pgvector y gateways de red corporativos.",
      en: "Proxmox virtualization nodes, Postgres + pgvector hosts, and corporate network gateways.",
    },
    specsSummary: "Intel i9-13900H | Hasta 64GB DDR5 | 3x M.2 NVMe | 2x 10G SFP+ + 2x 2.5G",
    estimatedPriceUSD: "$650 - $920",
    amazonSearchQuery: "Minisforum MS-01 Intel i9 64GB RAM 10GbE SFP+",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("Minisforum MS-01 Intel i9 64GB RAM 10GbE SFP+"),
    recommendedForTierId: "homelab_minipc",
  },

  // 3. GMKtec EVO-X2 (AMD Strix Halo 128GB Unified — LLM Compact Beast)
  {
    id: "gmktec_evox2_strix_halo",
    brand: "GMKtec",
    model: "GMKtec EVO-X2 (AMD Ryzen AI Max+ 395 · 128GB)",
    category: "minipc_x86",
    categoryLabel: { es: "Mini Supercomputador IA 128GB", en: "128GB AI Mini Supercomputer" },
    badge: { es: "★ Strix Halo · LLMs 70B", en: "★ Strix Halo · 70B LLMs" },
    highlights: {
      es: [
        "AMD Ryzen AI Max+ 395 (16C/32T Zen 5) + GPU Radeon 8060S (40 CUs RDNA 3.5)",
        "128 GB de memoria LPDDR5X unificada compartible con la GPU para modelos 70B",
        "Refrigeración por cámara de vapor de 140W, 2TB NVMe, USB4 40Gbps y Wi-Fi 7",
      ],
      en: [
        "AMD Ryzen AI Max+ 395 (16C/32T Zen 5) + Radeon 8060S GPU (40 RDNA 3.5 CUs)",
        "128 GB unified LPDDR5X memory pool allocatable to GPU for 70B local LLMs",
        "140W vapor-chamber cooling, 2TB NVMe SSD, USB4 40Gbps, and Wi-Fi 7",
      ],
    },
    targetWorkload: {
      es: "Inferencia local de LLMs grandes (Llama 3 / Qwen / DeepSeek 70B) en formato compacto Linux/Windows sin GPU discreta.",
      en: "Local inference of large LLMs (Llama 3 / Qwen / DeepSeek 70B) in a compact Linux/Windows box without discrete GPU.",
    },
    specsSummary: "Ryzen AI Max+ 395 | 128GB LPDDR5X Unificada | Radeon 8060S 40CU | 2TB NVMe",
    estimatedPriceUSD: "$1,999 - $2,499",
    amazonSearchQuery: "GMKtec EVO-X2 Ryzen AI Max 395 128GB RAM 2TB SSD",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("GMKtec EVO-X2 Ryzen AI Max 395 128GB RAM 2TB SSD"),
    recommendedForTierId: "ai_workstation",
  },

  // 4. Beelink SER9 Pro (Ryzen AI 9 HX 370)
  {
    id: "beelink_ser9_pro",
    brand: "Beelink",
    model: "Beelink SER9 Pro (AMD Ryzen AI 9 HX 370)",
    category: "minipc_x86",
    categoryLabel: { es: "Mini PC Ultra Silenciosa IA", en: "Whisper-Quiet AI Mini PC" },
    badge: { es: "NPU 50 TOPS · 32 dB", en: "50 TOPS NPU · 32 dB" },
    highlights: {
      es: [
        "AMD Ryzen AI 9 HX 370 (12C/24T Zen 5) con NPU XDNA 2 de 50 TOPS",
        "Memoria LPDDR5X de alta velocidad (7500 MT/s) y cámara de vapor silenciosa",
        "Chasis metálico anti-polvo con micrófono IA integrado y 2.5 GbE LAN",
      ],
      en: [
        "AMD Ryzen AI 9 HX 370 (12C/24T Zen 5) with 50 TOPS XDNA 2 NPU",
        "High-speed 7500 MT/s LPDDR5X memory and ultra-silent vapor-chamber cooling",
        "Dust-filtered all-metal enclosure with built-in AI mic array and 2.5 GbE LAN",
      ],
    },
    targetWorkload: {
      es: "Operación 24/7 en oficinas silenciosas: Meetily, Open Notebook, Supabase local y microservicios Docker.",
      en: "Silent 24/7 office run: Meetily, Open Notebook, self-hosted Supabase, and Docker microservices.",
    },
    specsSummary: "Ryzen AI 9 HX 370 | 32GB LPDDR5X 7500 | 1TB/2TB NVMe | 2.5G LAN",
    estimatedPriceUSD: "$690 - $890",
    amazonSearchQuery: "Beelink SER9 Pro AMD Ryzen AI 9 HX 370 32GB 1TB SSD",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("Beelink SER9 Pro AMD Ryzen AI 9 HX 370 32GB 1TB SSD"),
    recommendedForTierId: "homelab_minipc",
  },

  // 5. Beelink EQ14 (Intel N150 Twin Lake — reemplaza EQ12 N100)
  {
    id: "beelink_eq14_n150",
    brand: "Beelink",
    model: "Beelink EQ14 (Intel N150 Twin Lake)",
    category: "minipc_x86",
    categoryLabel: { es: "Micro-Servidor 15W-25W", en: "15W-25W Micro-Server" },
    badge: { es: "Fuente Integrada · Dual LAN", en: "Built-in PSU · Dual LAN" },
    highlights: {
      es: [
        "Intel N150 Twin Lake (hasta 3.6 GHz) con fuente de poder interna sin ladrillo externo",
        "Doble puerto LAN 2.5 GbE para segmentación de VLAN y proxy inverso",
        "Doble ranura M.2 NVMe (hasta 8TB) y RAM DDR4 actualizable por el usuario",
      ],
      en: [
        "Intel N150 Twin Lake (up to 3.6 GHz) with clean built-in PSU (no external brick)",
        "Dual 2.5 GbE LAN ports for VLAN segregation and reverse-proxy routing",
        "Dual M.2 NVMe slots (up to 8TB) and user-upgradeable DDR4 RAM",
      ],
    },
    targetWorkload: {
      es: "Traefik/Nginx reverse proxy, PocketBase, Authelia/Vaultwarden, DNS Pi-hole y monitorización 24/7.",
      en: "Traefik/Nginx reverse proxy, PocketBase, Authelia/Vaultwarden, Pi-hole DNS, and 24/7 monitoring.",
    },
    specsSummary: "Intel N150 4C | 16GB RAM | Dual M.2 SSD | Dual 2.5GbE + PSU Interna",
    estimatedPriceUSD: "$190 - $250",
    amazonSearchQuery: "Beelink EQ14 Intel N150 16GB RAM 500GB SSD Dual LAN",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("Beelink EQ14 Intel N150 16GB RAM 500GB SSD Dual LAN"),
    recommendedForTierId: "homelab_minipc",
  },

  // 6. Geekom A8 / A9 Max
  {
    id: "geekom_a8_max",
    brand: "Geekom",
    model: "Geekom A8 / A9 Max Flagship",
    category: "minipc_x86",
    categoryLabel: { es: "Mini PC Premium Ejecutiva", en: "Executive Premium Mini PC" },
    badge: { es: "Chasis Aluminio CNC", en: "CNC Aluminum Chassis" },
    highlights: {
      es: [
        "AMD Ryzen 9 8945HS / Ryzen AI 9 HX 370 con NPU Ryzen AI integrada",
        "Acabado en aluminio espacial CNC con refrigeración IceBlast/IceFlow",
        "Wi-Fi 7 + Bluetooth 5.4 + Ethernet 2.5 GbE y doble USB4",
      ],
      en: [
        "AMD Ryzen 9 8945HS / Ryzen AI 9 HX 370 with integrated Ryzen AI NPU",
        "Space-grade CNC aluminum chassis with IceBlast/IceFlow thermal system",
        "Wi-Fi 7 + Bluetooth 5.4 + 2.5 GbE Ethernet and dual USB4 ports",
      ],
    },
    targetWorkload: {
      es: "Estación de compilación continua, microservicios Node/Go y despliegues ejecutivos de CopilotKit.",
      en: "Continuous build station, Node/Go microservices, and executive CopilotKit staging.",
    },
    specsSummary: "AMD Ryzen 9 / AI 9 | 32GB-64GB DDR5 | 2TB PCIe 4.0 | Wi-Fi 7 + 2.5G",
    estimatedPriceUSD: "$690 - $980",
    amazonSearchQuery: "Geekom A8 Mini PC AMD Ryzen 9 32GB DDR5 2TB SSD",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("Geekom A8 Mini PC AMD Ryzen 9 32GB DDR5 2TB SSD"),
    recommendedForTierId: "homelab_minipc",
  },

  // 7. Bosgame Budget Entry
  {
    id: "bosgame_entry",
    brand: "Bosgame",
    model: "Bosgame P4 / B95 Mini PC (Edge Económico)",
    category: "minipc_x86",
    categoryLabel: { es: "Mini PC Económica de Entrada", en: "Budget Entry Mini PC" },
    badge: { es: "Costo Ultra Bajo (<$380)", en: "Ultra Budget (<$380)" },
    highlights: {
      es: [
        "AMD Ryzen 7 / Intel Core de entrada para arrancar con presupuesto mínimo",
        "32 GB RAM y 1 TB NVMe preinstalados listos para Docker Engine en Linux",
        "Consumo inferior a 45W ideal para sucursales y PoCs sin riesgo",
      ],
      en: [
        "Entry AMD Ryzen 7 / Intel Core to launch on a shoestring hardware budget",
        "32 GB RAM and 1 TB NVMe SSD factory-installed ready for Linux Docker Engine",
        "Under 45W draw ideal for branch offices and low-risk client PoCs",
      ],
    },
    targetWorkload: {
      es: "Gateways perimetrales, entornos de staging para equipos dev y pruebas de concepto rápidas.",
      en: "Branch edge gateways, dev staging testbeds, and fast client proof-of-concepts.",
    },
    specsSummary: "Ryzen 7 / Intel Core | 32GB RAM | 1TB NVMe | Dual 2.5G/1G LAN",
    estimatedPriceUSD: "$240 - $380",
    amazonSearchQuery: "Bosgame Mini PC 32GB RAM 1TB NVMe Dual LAN",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("Bosgame Mini PC 32GB RAM 1TB NVMe Dual LAN"),
    recommendedForTierId: "homelab_minipc",
  },

  // 8. Dell PowerEdge T160 / T360 (NUEVO — Tier 2 Enterprise Tower)
  {
    id: "dell_poweredge_t160",
    brand: "Dell",
    model: "Dell PowerEdge T160 / T360 (Xeon E-2400 ECC)",
    category: "enterprise_server",
    categoryLabel: { es: "Servidor Torre DDR5 ECC", en: "DDR5 ECC Server Tower" },
    badge: { es: "★ Estándar PYME · iDRAC", en: "★ SME Standard · iDRAC" },
    highlights: {
      es: [
        "Chasis ultracompacto 3U de 17 litros diseñado para oficinas y sucursales silenciosas",
        "Intel Xeon E-2400 hasta 8 Cores + hasta 128 GB DDR5 ECC (4400-5600 MT/s)",
        "Gestión remota Dell iDRAC + soporte BOSS-N1 Dual M.2 NVMe y bahías SAS/SATA",
      ],
      en: [
        "Ultra-compact 17-liter 3U tower engineered for quiet branch offices and retail",
        "Intel Xeon E-2400 up to 8 Cores + up to 128 GB DDR5 ECC (4400-5600 MT/s)",
        "Dell iDRAC out-of-band management + BOSS-N1 Dual M.2 NVMe & SAS/SATA bays",
      ],
    },
    targetWorkload: {
      es: "PostgreSQL transaccional, ERPNext, Keycloak IAM, Blnk y pasarelas Juspay con protección ECC 24/7.",
      en: "Transactional PostgreSQL, ERPNext, Keycloak IAM, Blnk, and Juspay gateways with 24/7 ECC protection.",
    },
    specsSummary: "Intel Xeon E-2400 | Hasta 128GB DDR5 ECC | RAID + BOSS NVMe | iDRAC",
    estimatedPriceUSD: "$1,150 - $2,600",
    amazonSearchQuery: "Dell PowerEdge T160 Server Tower Xeon E-2400 ECC DDR5",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("Dell PowerEdge T160 Server Tower Xeon E-2400 ECC DDR5"),
    recommendedForTierId: "sme_tower",
  },

  // 9. Lenovo ThinkSystem ST50 V3 (NUEVO — Tier 2 Enterprise Tower)
  {
    id: "lenovo_thinksystem_st50_v3",
    brand: "Lenovo",
    model: "Lenovo ThinkSystem ST50 V3 (Xeon E-2400 / 6300)",
    category: "enterprise_server",
    categoryLabel: { es: "Torre Enterprise Silenciosa", en: "Quiet Enterprise Tower" },
    badge: { es: "PCIe Gen 5 · XClarity XCC2", en: "PCIe Gen 5 · XClarity XCC2" },
    highlights: {
      es: [
        "Intel Xeon E-2400 / Xeon 6300 Series (hasta 8 Cores, 95W TDP) en torre de 17L",
        "4 ranuras TruDDR5 ECC hasta 128 GB (5600 MHz) + ranura PCIe Gen 5",
        "Controlador Lenovo XClarity (XCC2) para telemetría y recuperación bare-metal",
      ],
      en: [
        "Intel Xeon E-2400 / Xeon 6300 Series (up to 8 Cores, 95W TDP) in a 17L tower",
        "4x TruDDR5 ECC DIMM slots up to 128 GB (5600 MHz) + PCIe Gen 5 expansion",
        "Lenovo XClarity Controller 2 (XCC2) for remote telemetry and bare-metal recovery",
      ],
    },
    targetWorkload: {
      es: "Infraestructura PYME crítica: bases de datos ACID, facturación Polar/Lago y almacenamiento RustFS local.",
      en: "Mission-critical SME infra: ACID databases, Polar/Lago billing, and on-premise RustFS storage.",
    },
    specsSummary: "Xeon E-2400/6300 | Hasta 128GB TruDDR5 ECC | PCIe Gen 5 | XCC2",
    estimatedPriceUSD: "$1,250 - $2,850",
    amazonSearchQuery: "Lenovo ThinkSystem ST50 V3 Server Tower Xeon ECC DDR5",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("Lenovo ThinkSystem ST50 V3 Server Tower Xeon ECC DDR5"),
    recommendedForTierId: "sme_tower",
  },

  // 10. Supermicro AS-1015A-MT 1U Rack (NUEVO — Tier 3 Rackmount)
  {
    id: "supermicro_epyc_4004_1u",
    brand: "Supermicro",
    model: "Supermicro AS-1015A-MT 1U (AMD EPYC 4004 / 4005)",
    category: "enterprise_server",
    categoryLabel: { es: "Rack 1U Alta Densidad ECC", en: "High-Density 1U ECC Rack" },
    badge: { es: "Hasta 192GB DDR5 ECC · IPMI", en: "Up to 192GB DDR5 ECC · IPMI" },
    highlights: {
      es: [
        "AMD EPYC 4004/4005 (socket AM5 hasta 16 Cores / 32 Threads y 3D V-Cache)",
        "Hasta 192 GB DDR5 ECC (5200-5600 MT/s) + doble M.2 NVMe y bahías frontales",
        "Gestión IPMI 2.0 dedicada en formato rack 1U compacto para data centers y colocation",
      ],
      en: [
        "AMD EPYC 4004/4005 (AM5 socket up to 16 Cores / 32 Threads & 3D V-Cache)",
        "Up to 192 GB DDR5 ECC (5200-5600 MT/s) + dual M.2 NVMe and front storage bays",
        "Dedicated IPMI 2.0 in a compact 1U rackmount chassis for datacenter colocation",
      ],
    },
    targetWorkload: {
      es: "Nodos Kubernetes en colocation, Qdrant/pgvector de alta densidad, ClickHouse y clústeres Valkey/RustFS.",
      en: "Colocation Kubernetes nodes, high-density Qdrant/pgvector, ClickHouse, and Valkey/RustFS clusters.",
    },
    specsSummary: "AMD EPYC 4004/4005 (16C) | Hasta 192GB DDR5 ECC | 1U Rack + IPMI",
    estimatedPriceUSD: "$1,850 - $4,200",
    amazonSearchQuery: "Supermicro 1U Rackmount Server AMD EPYC DDR5 ECC IPMI",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("Supermicro 1U Rackmount Server AMD EPYC DDR5 ECC IPMI"),
    recommendedForTierId: "enterprise_rack",
  },

  // 11. Apple Mac mini M4 / M4 Pro
  {
    id: "apple_mac_mini_m4",
    brand: "Apple",
    model: "Apple Mac mini (Chip M4 / M4 Pro)",
    category: "apple_silicon",
    categoryLabel: { es: "Memoria Unificada Alta Eficiencia", en: "High-Efficiency Unified Memory" },
    badge: { es: "★ Líder Rendimiento/Watt", en: "★ Perf/Watt Leader" },
    highlights: {
      es: [
        "Chip Apple M4 / M4 Pro con hasta 64 GB de Memoria Unificada (hasta 273 GB/s)",
        "Consumo ultra-bajo de 15W a 40W en operación continua 24/7 con ruido cero",
        "Puertos Thunderbolt 5 (120 Gbps) y opción de red 10 GbE nativa",
      ],
      en: [
        "Apple M4 / M4 Pro chip with up to 64 GB Unified Memory (up to 273 GB/s)",
        "Ultra-low 15W to 40W real power draw during silent 24/7 continuous run",
        "Thunderbolt 5 ports (120 Gbps) and native 10 GbE Ethernet option",
      ],
    },
    targetWorkload: {
      es: "pgvector, Ollama con modelos 8B-32B, Colima/Docker y APIs FastAPI/Next.js con factura eléctrica mínima.",
      en: "pgvector, Ollama 8B-32B models, Colima/Docker, and FastAPI/Next.js APIs at minimal electricity cost.",
    },
    specsSummary: "Apple M4 / M4 Pro | 24GB-64GB Unificada | Thunderbolt 5 | 10GbE Opción",
    estimatedPriceUSD: "$599 - $1,599",
    amazonSearchQuery: "Apple Mac mini M4 Pro 24GB 48GB Unified Memory SSD",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("Apple Mac mini M4 Pro 24GB 48GB Unified Memory SSD"),
    recommendedForTierId: "homelab_minipc",
  },

  // 12. Apple Mac Studio (M4 Max / M3 Ultra)
  {
    id: "apple_mac_studio_m4",
    brand: "Apple",
    model: "Apple Mac Studio (M4 Max / M3 Ultra)",
    category: "apple_silicon",
    categoryLabel: { es: "Inferencia LLM Memoria Unificada", en: "Unified Memory LLM Inference" },
    badge: { es: "★ Hasta 512GB Unificada · 800 GB/s", en: "★ Up to 512GB Unified · 800 GB/s" },
    highlights: {
      es: [
        "M4 Max (546 GB/s) hasta 128 GB o M3 Ultra (800 GB/s) hasta 512 GB de Memoria Unificada",
        "Carga modelos masivos (Llama 3 70B, DeepSeek, Qwen) completos en memoria sin falta de VRAM",
        "Thunderbolt 5, Ethernet 10 GbE nativo y consumo fraccional frente a racks GPU",
      ],
      en: [
        "M4 Max (546 GB/s) up to 128 GB or M3 Ultra (800 GB/s) up to 512 GB Unified Memory",
        "Loads massive models (Llama 3 70B, DeepSeek, Qwen) wholly in memory without OOM errors",
        "Thunderbolt 5, native 10 GbE Ethernet, and a fraction of GPU rack power draw",
      ],
    },
    targetWorkload: {
      es: "Inferencia local de LLMs de 70B a 400B+ (Ollama / llama.cpp / MLX) con privacidad corporativa absoluta.",
      en: "Local inference of 70B–400B+ LLMs (Ollama / llama.cpp / MLX) with absolute corporate data privacy.",
    },
    specsSummary: "M4 Max / M3 Ultra | 64GB-512GB Unificada (546-800 GB/s) | TB5 + 10GbE",
    estimatedPriceUSD: "$1,999 - $4,499",
    amazonSearchQuery: "Apple Mac Studio M4 Max Unified Memory 10GbE",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("Apple Mac Studio M4 Max Unified Memory 10GbE"),
    recommendedForTierId: "ai_workstation",
  },

  // 13. NVIDIA DGX Spark (GB10 Grace Blackwell — corrige typo GX Spark)
  {
    id: "nvidia_dgx_spark",
    brand: "NVIDIA",
    model: "NVIDIA DGX Spark (GB10 Grace Blackwell · 128GB)",
    category: "nvidia_ai",
    categoryLabel: { es: "Supercomputador IA de Escritorio", en: "Desktop AI Supercomputer" },
    badge: { es: "1 PetaFLOP FP4 · 128GB", en: "1 PetaFLOP FP4 · 128GB" },
    highlights: {
      es: [
        "Superchip NVIDIA GB10 Grace Blackwell (CPU Arm 20C + GPU Blackwell) con 1 PetaFLOP FP4",
        "128 GB de memoria unificada LPDDR5x coherente para fine-tuning e inferencia de modelos 70B-200B",
        "Red NVIDIA ConnectX integrada para interconectar dos unidades en clúster de 256 GB",
      ],
      en: [
        "NVIDIA GB10 Grace Blackwell Superchip (20C Arm CPU + Blackwell GPU) delivering 1 PetaFLOP FP4",
        "128 GB coherent LPDDR5x unified memory for local 70B–200B model fine-tuning and inference",
        "Built-in NVIDIA ConnectX high-speed networking to link two units into a 256 GB cluster",
      ],
    },
    targetWorkload: {
      es: "Laboratorios B2B de IA, inferencia TensorRT-LLM / vLLM / SGLang, embeddings masivos y fine-tuning privado.",
      en: "B2B AI labs, TensorRT-LLM / vLLM / SGLang inference, massive embeddings, and private fine-tuning.",
    },
    specsSummary: "NVIDIA GB10 Blackwell | 128GB Unificada | 1 PFLOP FP4 | ConnectX + 4TB NVMe",
    estimatedPriceUSD: "$3,999 - $4,999",
    amazonSearchQuery: "NVIDIA DGX Spark GB10 128GB AI Supercomputer",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("NVIDIA DGX Spark GB10 128GB AI Supercomputer"),
    recommendedForTierId: "ai_workstation",
  },

  // 14. NVIDIA RTX 5090 32GB GDDR7 AI Workstation
  {
    id: "nvidia_rtx5090_station",
    brand: "NVIDIA",
    model: "NVIDIA GeForce RTX 5090 32GB GDDR7 AI Station",
    category: "nvidia_ai",
    categoryLabel: { es: "Inferencia CUDA & Tensor Nativa", en: "Native CUDA & Tensor Inference" },
    badge: { es: "32GB GDDR7 · 1.79 TB/s", en: "32GB GDDR7 · 1.79 TB/s" },
    highlights: {
      es: [
        "32 GB GDDR7 en bus de 512-bit (1.792 TB/s) y 21,760 núcleos CUDA Blackwell",
        "Tensor Cores de 5ª generación con soporte nativo FP4/FP8 para vLLM y SGLang",
        "Ideal para pipelines multimodales simultáneos: LLM + Chatterbox TTS + Docling + ACE-Step",
      ],
      en: [
        "32 GB GDDR7 on a 512-bit bus (1.792 TB/s) with 21,760 Blackwell CUDA cores",
        "5th-Gen Tensor Cores with native FP4/FP8 acceleration for vLLM and SGLang",
        "Ideal for concurrent multimodal pipelines: LLM + Chatterbox TTS + Docling + ACE-Step",
      ],
    },
    targetWorkload: {
      es: "Servidores de inferencia de alta concurrencia (vLLM / SGLang), síntesis de voz, música local y visión IA.",
      en: "High-concurrency inference servers (vLLM / SGLang), voice synthesis, local music, and AI vision.",
    },
    specsSummary: "RTX 5090 32GB GDDR7 (1.79 TB/s) | 21,760 CUDA | FP4/FP8 | PSU 1000W+",
    estimatedPriceUSD: "$3,850 - $4,800",
    amazonSearchQuery: "NVIDIA GeForce RTX 5090 32GB GDDR7 Graphics Card Workstation",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("NVIDIA GeForce RTX 5090 32GB GDDR7 Graphics Card Workstation"),
    recommendedForTierId: "ai_workstation",
  },

  // 15. Microsoft Surface Laptop Studio / Copilot+ PC
  {
    id: "microsoft_surface_copilot",
    brand: "Microsoft",
    model: "Microsoft Surface Laptop Studio 2 & Copilot+ PC",
    category: "mobile_workstation",
    categoryLabel: { es: "Estación Móvil & Auditoría B2B", en: "Mobile Workstation & B2B Audit" },
    badge: { es: "Auditoría en Terreno / NPU 45+ TOPS", en: "On-Site Audit / 45+ TOPS NPU" },
    highlights: {
      es: [
        "Pantalla PixelSense Flow táctil convertible para presentaciones y demos ejecutivas",
        "NPU dedicada (45+ TOPS) o GPU NVIDIA RTX para ejecutar PoCs y validaciones sin internet",
        "Chasis de aluminio resistente y autonomía para consultoría arquitectónica en campo",
      ],
      en: [
        "PixelSense Flow convertible touchscreen built for executive client demos",
        "Dedicated NPU (45+ TOPS) or NVIDIA RTX GPU to run offline PoCs and validations",
        "Durable aluminum chassis with all-day battery life for field architecture consulting",
      ],
    },
    targetWorkload: {
      es: "Consultor de arquitectura B2B: demos de PoCs en sitio, auditorías de seguridad y diagnósticos en vivo.",
      en: "B2B architecture consultant: on-site client PoC demos, security audits, and live diagnostics.",
    },
    specsSummary: "Intel Core / Snapdragon X Elite | 32GB-64GB RAM | 1TB SSD | NPU + RTX",
    estimatedPriceUSD: "$1,499 - $2,699",
    amazonSearchQuery: "Microsoft Surface Laptop Studio 2 32GB RAM NVIDIA RTX",
    amazonAffiliateUrl: buildAmazonAffiliateUrl("Microsoft Surface Laptop Studio 2 32GB RAM NVIDIA RTX"),
    recommendedForTierId: "homelab_minipc",
  },
];
