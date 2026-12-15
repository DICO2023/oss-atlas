import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { getBlogPostBySlug } from "../../../lib/blogData";
import { buildAmazonAffiliateUrl } from "../../../lib/hardwareCatalog";
import { BlogNavbar } from "../../../components/blog/BlogNavbar";
import {
  EndToEndArchitectureDiagram,
  LegalStateWorkflowDiagram,
  HardwareRoiComparisonDiagram,
  OfficePhysicalTopologyDiagram,
} from "../../../components/blog/LegalArchitectureDiagrams";

export const metadata: Metadata = {
  title:
    "Asistente de Consulta Jurídica en Colombia 100% Open Source | Blog OSS Atlas",
  description:
    "Guía técnica y caso de negocio real en Colombia: Vane (ex-Perplexica), Meetily, crewAI y Blnk Ledger articulados sobre un Servidor Torre PYME DDR5 ECC. Incluye costos, necesidades físicas, concurrencia multiusuario y PDF descargable.",
};

const TOC_ITEMS = [
  { id: "necesidad", label: "1. La necesidad del cliente en Colombia" },
  { id: "articulacion", label: "2. Cómo se articulan las 4 soluciones" },
  { id: "software", label: "3. Detalle de las 4 soluciones, uso y costos" },
  { id: "hardware", label: "4. Hardware Capa 0 y necesidades físicas" },
  { id: "concurrencia", label: "5. ¿Uso particular o usuarios en paralelo?" },
  { id: "roi-adopcion", label: "6. ROI financiero y plan de adopción" },
];

export default function LegalColombiaArticlePage() {
  const post = getBlogPostBySlug("asistente-juridico-colombia-oss-atlas")!;
  const towerAmazonUrl = buildAmazonAffiliateUrl(
    "Dell PowerEdge T160 T360 Server Tower Xeon E-2400 ECC DDR5"
  );

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 selection:bg-cyan-500/30">
      {/* Ambient Background Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-24 w-[480px] h-[480px] bg-emerald-500/8 rounded-full blur-3xl" />
      </div>

      <BlogNavbar pdfUrl={post.pdfUrl} pdfFileName={post.pdfFileName} />

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-24">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400 mb-6">
          <Link href="/" className="hover:text-cyan-300 transition-colors">
            OSS Atlas
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-cyan-300 transition-colors">
            Blog
          </Link>
          <span>/</span>
          <span className="text-cyan-300">{post.issueNumber}</span>
        </div>

        {/* Hero Header */}
        <header className="space-y-6 mb-10">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
            <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/35 text-cyan-300 font-bold">
              {post.issueNumber} · CASO REAL COLOMBIA
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300">
              {post.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
              {post.publishedAt} · {post.readingTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
            {post.title}
          </h1>

          <p className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-4xl">
            {post.subtitle}
          </p>

          {/* Author & Download Action Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-cyan-500/30 to-emerald-500/30 border border-cyan-400/40 flex items-center justify-center font-mono font-bold text-cyan-200 text-sm">
                EP
              </div>
              <div>
                <p className="text-sm font-bold text-white">{post.author}</p>
                <p className="text-xs text-slate-400">{post.authorRole}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={post.pdfUrl}
                download={post.pdfFileName}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/20 transition-all"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 16V4m0 12l-4-4m4 4l4-4M4 20h16" />
                </svg>
                <span>Descargar Propuesta en PDF</span>
              </a>
              <Link
                href="/#rag-assistant-section"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-sm font-semibold transition-all"
              >
                <span>🤖 Abrir Arquitecto RAG</span>
              </Link>
            </div>
          </div>
        </header>

        {/* Hero Cover Illustration */}
        <figure className="mb-10 rounded-3xl overflow-hidden border border-cyan-500/25 shadow-2xl shadow-cyan-950/40 bg-slate-950">
          <Image
            src={post.coverImage}
            alt="Arquitectura Open Source de Asistente de Consulta Jurídica On-Premise en Colombia"
            width={1280}
            height={720}
            priority
            className="w-full h-auto max-h-[470px] object-cover"
          />
          <figcaption className="px-5 py-3 text-xs text-slate-400 bg-slate-950/90 border-t border-slate-800/80 flex flex-wrap justify-between gap-2">
            <span>
              Arquitectura soberana 100% Open Source diseñada con OSS Atlas para operaciones jurídicas regionales en Colombia.
            </span>
            <span className="font-mono text-cyan-300">Licencias MIT &amp; Apache-2.0 · Cero Vendor Lock-In</span>
          </figcaption>
        </figure>

        {/* Executive KPI Summary Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5">
            <p className="text-[11px] font-mono uppercase text-slate-400">Costo en Licencias SW</p>
            <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400 mt-1">$0 USD</p>
            <p className="text-xs text-slate-400 mt-1">MIT &amp; Apache-2.0 · Sin cuotas por abogado</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5">
            <p className="text-[11px] font-mono uppercase text-slate-400">Inversión Hardware Capa 0</p>
            <p className="text-2xl sm:text-3xl font-extrabold text-cyan-300 mt-1">$1,950 USD</p>
            <p className="text-xs text-slate-400 mt-1">Torre PYME DDR5 ECC · Pago único</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5">
            <p className="text-[11px] font-mono uppercase text-slate-400">Retorno de Inversión</p>
            <p className="text-2xl sm:text-3xl font-extrabold text-amber-300 mt-1">3.6 meses</p>
            <p className="text-xs text-slate-400 mt-1">Ahorro Año 1: +$4,530 USD vs. Nube</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5">
            <p className="text-[11px] font-mono uppercase text-slate-400">Salud &amp; Soberanía</p>
            <p className="text-2xl sm:text-3xl font-extrabold text-purple-300 mt-1">94.8%</p>
            <p className="text-xs text-slate-400 mt-1">Health Score promedio · Ley 1581 CO</p>
          </div>
        </section>

        {/* Main Two-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Sticky Table of Contents (Desktop) */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold">
                Contenido del Artículo
              </p>
              <nav aria-label="Tabla de contenido" className="space-y-2">
                {TOC_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="block text-xs text-slate-300 hover:text-cyan-300 hover:translate-x-0.5 transition-all py-1 border-l-2 border-slate-800 hover:border-cyan-400 pl-3"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-5 space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold">
                Versión Ejecutiva PDF
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                Descarga este análisis completo con diagramas vectoriales, tablas de costos y checklist físico listo para compartir con socios o clientes.
              </p>
              <a
                href={post.pdfUrl}
                download={post.pdfFileName}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all"
              >
                <span>📄 Descargar PDF</span>
              </a>
            </div>
          </aside>

          {/* Article Prose Body */}
          <article className="lg:col-span-9 space-y-14 text-slate-200 leading-relaxed">
            {/* SECTION 1: CLIENT NEED */}
            <section id="necesidad" className="scroll-mt-28 space-y-5">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                  Sección 01 · Punto de Partida Real
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  La necesidad del cliente jurídico en Colombia
                </h2>
              </div>

              <p className="text-slate-300">
                Adoptar inteligencia artificial en el ejercicio del derecho en Colombia no consiste en abrir un chat
                genérico en la nube. Un despacho que litiga o asesora frente a despachos judiciales regionales maneja
                expedientes sensibles, términos perentorios, secreto profesional y obligaciones estrictas bajo la{" "}
                <strong className="text-white">Ley 1581 de 2012 (Protección de Datos Personales)</strong>. Subir
                demandas, pruebas o contratos a servicios propietarios extranjeros expone a la firma a fugas de
                confidencialidad, costos crecientes por usuario y al riesgo más grave en el ámbito legal:{" "}
                <strong className="text-amber-300">las alucinaciones de sentencias o normas inexistentes</strong>.
              </p>

              <blockquote className="rounded-2xl border-l-4 border-cyan-400 bg-slate-900/90 p-5 sm:p-6 shadow-lg">
                <p className="text-xs font-mono uppercase tracking-wider text-cyan-300 mb-2">
                  Requerimiento textual ingresado en el Arquitecto RAG de OSS Atlas:
                </p>
                <p className="text-base sm:text-lg italic text-slate-100 leading-relaxed">
                  “Necesito un asistente de consulta jurídica que recupere normas, jurisprudencia y doctrina, muestre
                  citas verificables y distinga borradores de asesoría formal. En Colombia, el proyecto debe atender
                  trámites y radicados de despachos judiciales regionales; por ello ha de integrar directorios
                  corporativos y conservar historial de autorizaciones y conservar bitácoras trazables de intervenciones
                  y excepciones. Busco evitar pérdidas de información y facilitar revisión profesional de cada asunto.”
                </p>
              </blockquote>

              <p className="text-slate-300">
                Al descomponer este requerimiento en criterios verificables de ingeniería, emergen{" "}
                <strong className="text-white">seis pilares innegociables</strong> que la arquitectura debe resolver
                conjuntamente:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    num: "01",
                    title: "Recuperación jurídica verificable",
                    desc: "Consultar normas (SUIN-Juriscol, códigos), jurisprudencia de Altas Cortes y doctrina mostrando citas directas verificables antes de firmar cualquier escrito.",
                  },
                  {
                    num: "02",
                    title: "Separación borrador vs. asesoría formal",
                    desc: "Impedir que un borrador generado por IA se confunda con un concepto definitivo sin revisión y aprobación profesional explícita.",
                  },
                  {
                    num: "03",
                    title: "Gestión de radicados y despachos regionales",
                    desc: "Organizar trámites, audiencias, autos y términos de juzgados municipales, de circuito o tribunales en distintas regiones de Colombia.",
                  },
                  {
                    num: "04",
                    title: "Integración con directorios corporativos",
                    desc: "Autenticar abogados, paralegales y socios contra Active Directory, LDAP o Microsoft Entra ID con roles claros de consulta y aprobación.",
                  },
                  {
                    num: "05",
                    title: "Bitácoras inmutables de autorizaciones y excepciones",
                    desc: "Conservar quién revisó, quién autorizó un concepto o quién registró una excepción procesal, sin posibilidad de borrado silencioso.",
                  },
                  {
                    num: "06",
                    title: "Cero pérdida de información y privacidad total",
                    desc: "Operar sobre hardware propio con memoria ECC, arreglos RAID redundantes y respaldos cifrados para proteger cada asunto.",
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 flex gap-3.5"
                  >
                    <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 rounded-lg h-8 w-8 flex items-center justify-center shrink-0">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-white">{item.title}</h3>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 2: HOW THE 4 SOLUTIONS ARTICULATE */}
            <section id="articulacion" className="scroll-mt-28 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                  Sección 02 · Diseño Sistémico End-to-End
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Cómo se articulan las 4 soluciones para resolver la necesidad completa
                </h2>
              </div>

              <p className="text-slate-300">
                Mediante búsqueda híbrida RRF (<em>Reciprocal Rank Fusion</em> con constante k=60 sobre PostgreSQL 16 +
                pgvector <code className="text-cyan-300">halfvec</code>), <strong className="text-white">OSS Atlas</strong>{" "}
                seleccionó un ecosistema cohesivo de <strong className="text-white">4 herramientas líderes</strong> con
                un <strong className="text-emerald-300">Health Score estructural promedio del 94.8%</strong> y licencias
                100% permisivas (MIT y Apache-2.0): <strong className="text-white">Meetily AI Meeting Assistant</strong>,{" "}
                <strong className="text-white">Vane (ex-Perplexica) AI Search</strong>,{" "}
                <strong className="text-white">crewAI</strong> y{" "}
                <strong className="text-white">Blnk Financial Ledger Core</strong>.
              </p>

              {/* Workflow Illustration */}
              <figure className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-xl">
                <Image
                  src="/blog/images/workflow-legal-agents.jpg"
                  alt="Flujo visual de las 4 etapas: captura Meetily, investigación Vane, orquestación crewAI con revisión humana y bitácora inmutable Blnk"
                  width={1280}
                  height={720}
                  className="w-full h-auto"
                />
                <figcaption className="px-4 py-3 text-xs text-slate-400 border-t border-slate-800/80">
                  De izquierda a derecha: 1) Captura privada de audiencias (Meetily) → 2) Búsqueda jurídica con citas
                  verificadas (Vane) → 3) Redacción multi-agente y revisión humana (crewAI) → 4) Sellado en libro mayor
                  inmutable (Blnk).
                </figcaption>
              </figure>

              {/* Diagram 1: End-to-End Architecture */}
              <EndToEndArchitectureDiagram />

              {/* Real Case Walkthrough */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
                <h3 className="text-lg font-bold text-white">
                  Ejemplo práctico en Colombia: un radicado real de principio a fin
                </h3>
                <p className="text-sm text-slate-300">
                  Imagina que la firma recibe una notificación de un{" "}
                  <strong className="text-cyan-300">Juzgado Administrativo de Medellín o un Juzgado Civil del Circuito en Cali</strong>{" "}
                  con un término de 10 días hábiles para contestar una excepción previa o proyectar un concepto formal:
                </p>
                <ol className="space-y-3 text-sm text-slate-300 list-decimal list-inside">
                  <li>
                    <strong className="text-cyan-300">Captura sin fuga de audio (Meetily):</strong> El equipo sostiene
                    una reunión inicial con el cliente o asiste a una audiencia virtual. Meetily graba y transcribe el
                    audio localmente en el servidor con Whisper/Parakeet en español, extrae hechos relevantes, fechas y
                    compromisos, y los vincula al número de radicado sin enviar un solo segundo de voz a servidores de
                    terceros.
                  </li>
                  <li>
                    <strong className="text-emerald-300">Investigación con citas verificables (Vane):</strong> El
                    abogado asignado consulta a Vane por la vigencia normativa y la línea jurisprudencial aplicable
                    (Corte Constitucional, Consejo de Estado, Corte Suprema y documentos internos de la firma). Vane
                    responde con enlaces y citas numeradas <code className="text-emerald-300">[1][2][3]</code>{" "}
                    verificables directamente en la fuente original.
                  </li>
                  <li>
                    <strong className="text-purple-300">Borrador controlado y revisión profesional (crewAI):</strong>{" "}
                    Un flujo multi-agente de crewAI toma la minuta de Meetily + las fuentes verificadas de Vane y
                    construye un documento etiquetado obligatoriamente como{" "}
                    <code className="text-amber-300">BORRADOR — PENDIENTE DE REVISIÓN PROFESIONAL</code>. Un segundo
                    agente audita que ninguna cita sea inventada y alerta si existe una excepción procesal. El sistema
                    bloquea el envío externo hasta que un abogado senior autenticado vía directorio corporativo aprueba
                    o devuelve el documento.
                  </li>
                  <li>
                    <strong className="text-amber-300">Historial inmutable y control del asunto (Blnk Ledger):</strong>{" "}
                    Cada evento —creación del borrador, intervención de un paralegal, excepción registrada, aprobación
                    del socio y gastos/honorarios asociados al radicado— se asienta en Blnk como un registro inmutable de
                    doble partida/auditoría respaldado en PostgreSQL 16. Ningún historial puede desaparecer ni alterarse
                    retroactivamente.
                  </li>
                </ol>
              </div>

              {/* Diagram 2: Legal State Workflow */}
              <LegalStateWorkflowDiagram />

              {/* Coverage Matrix Table */}
              <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/70">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-900/90 border-b border-slate-800 text-slate-300 font-mono text-[11px] uppercase">
                      <th className="p-3.5">Requisito del Cliente</th>
                      <th className="p-3.5">Solución OSS Atlas</th>
                      <th className="p-3.5">Mecanismo Técnico de Cumplimiento</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 text-slate-300">
                    <tr>
                      <td className="p-3.5 font-semibold text-white">Normas, jurisprudencia y doctrina con citas verificables</td>
                      <td className="p-3.5 text-emerald-300 font-mono">Vane (ex-Perplexica)</td>
                      <td className="p-3.5">Metabúsqueda privada SearXNG + RAG sobre PDFs locales + Ollama con referencias numeradas clicables.</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-white">Captura de audiencias y juntas sin riesgo de confidencialidad</td>
                      <td className="p-3.5 text-cyan-300 font-mono">Meetily AI Assistant</td>
                      <td className="p-3.5">Transcripción local Whisper/Parakeet sin bots intrusivos en llamadas; minutas estructuradas por asunto.</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-white">Distinguir borradores de asesoría formal y facilitar revisión</td>
                      <td className="p-3.5 text-purple-300 font-mono">crewAI</td>
                      <td className="p-3.5">Agentes especializados (Investigador, Redactor, Auditor) + compuerta obligatoria Human-in-the-Loop.</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-white">Historial de autorizaciones, intervenciones y excepciones</td>
                      <td className="p-3.5 text-amber-300 font-mono">Blnk Ledger Core</td>
                      <td className="p-3.5">Asientos inmutables (append-only) con marca de tiempo, hash de documento, usuario AD y control de gastos/honorarios.</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-white">Directorios corporativos y radicados regionales</td>
                      <td className="p-3.5 text-sky-300 font-mono">PostgreSQL 16 + Puente SSO</td>
                      <td className="p-3.5">Federación LDAP/Active Directory/Entra ID vía OIDC (Keycloak/Authentik) + taxonomía de juzgados y radicados.</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-white">Evitar pérdidas de información</td>
                      <td className="p-3.5 text-rose-300 font-mono">Torre PYME DDR5 ECC + RAID</td>
                      <td className="p-3.5">Memoria ECC anti-corrupción, discos redundantes RAID 1/10, UPS senoidal pura y respaldo cifrado 3-2-1.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* SECTION 3: DEEP DIVE INTO THE 4 SOFTWARE SOLUTIONS */}
            <section id="software" className="scroll-mt-28 space-y-8">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-purple-300">
                  Sección 03 · Análisis Técnico y Económico del Stack
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Detalle de cada una de las 4 soluciones: características, uso y costos
                </h2>
              </div>

              {/* Tool 1: Vane */}
              <div className="rounded-2xl border border-emerald-500/30 bg-slate-900/70 p-6 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono uppercase text-emerald-300">
                      Solución 1 de 4 · Capa 4: Búsqueda Jurídica Verificable
                    </span>
                    <h3 className="text-xl font-extrabold text-white mt-0.5">
                      Vane (ex-Perplexica) AI Search
                    </h3>
                    <p className="text-xs font-mono text-slate-400">
                      GitHub: ItzCrazyKns/Vane · TypeScript / SearXNG / Ollama
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-mono">
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-300">
                      Licencia MIT
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-cyan-300">
                      Health: 95.8%
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-slate-300">
                      RRF: 0.0161
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-sm">
                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-emerald-300 text-xs uppercase font-mono">Características Clave</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                      <li>Motor conversacional estilo Perplexity 100% auto-hospedado en servidor propio.</li>
                      <li>Integra <strong>SearXNG</strong> para consultar múltiples fuentes web sin rastreo ni perfilado.</li>
                      <li>Genera respuestas con <strong>citas numeradas y enlaces directos</strong> a cada fuente consultada.</li>
                      <li>Permite cargar y consultar PDFs propios (expedientes, contratos, doctrina interna).</li>
                    </ul>
                  </div>

                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-cyan-300 text-xs uppercase font-mono">¿Cómo se usa en el despacho?</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      El abogado abre la interfaz web interna de Vane y formula consultas jurídicas concretas en español
                      (p. ej. <em>“Requisitos de procedibilidad en tutela contra providencia judicial según la Corte
                      Constitucional”</em> o <em>“Caducidad de reparación directa CPACA”</em>). Puede activar búsqueda
                      académica/web restringida a portales oficiales colombianos o consultar directamente los PDFs del
                      radicado cargado, obteniendo síntesis con fuentes verificables en segundos.
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-amber-300 text-xs uppercase font-mono">¿Cuánto cuesta usarlo?</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      <li>
                        <strong className="text-emerald-300">Software: $0 USD</strong> (Licencia MIT, sin límite de
                        usuarios).
                      </li>
                      <li>
                        <strong className="text-white">Con Ollama local: $0 USD/consulta</strong> (solo energía del
                        servidor).
                      </li>
                      <li>
                        <strong className="text-slate-200">Modo híbrido opcional:</strong> Si se conecta una API externa
                        para casos complejos, cuesta ~$10–$35 USD/mes en tokens según volumen.
                      </li>
                      <li className="text-amber-300 font-semibold pt-1">
                        Ahorro vs. Perplexity Pro ($20/usuario/mes): $200 USD/mes ($2,400/año) para 10 abogados.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Tool 2: Meetily */}
              <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/70 p-6 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono uppercase text-cyan-300">
                      Solución 2 de 4 · Capa 4: Captura Privada de Audiencias &amp; Minutas
                    </span>
                    <h3 className="text-xl font-extrabold text-white mt-0.5">
                      Meetily AI Meeting Assistant
                    </h3>
                    <p className="text-xs font-mono text-slate-400">
                      GitHub: Zackriya-Solutions/meetily · Rust / Whisper / Parakeet / Ollama
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-mono">
                    <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-500/35 text-cyan-300">
                      Licencia MIT
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-emerald-300">
                      Health: 95.45%
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-slate-300">
                      RRF: 0.0296 (#1 Léxico)
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-sm">
                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-emerald-300 text-xs uppercase font-mono">Características Clave</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                      <li>Procesa audio <strong>100% en local</strong> usando motores Whisper o NVIDIA Parakeet.</li>
                      <li><strong>Cero bots intrusivos</strong> uniéndose a audiencias de Teams, Lifesize, Zoom o Meet.</li>
                      <li>Genera transcripción cronológica y resúmenes ejecutivos con Ollama en tu red privada.</li>
                      <li>Arquitectura eficiente en Rust diseñada para privacidad extrema (alternativa a Granola).</li>
                    </ul>
                  </div>

                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-cyan-300 text-xs uppercase font-mono">¿Cómo se usa en el despacho?</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      En audiencias virtuales de la Rama Judicial, reuniones de estrategia probatoria o entrevistas con
                      clientes, el abogado activa Meetily. El audio se transcribe con marcas de tiempo, identifica
                      acuerdos, excepciones verbales y fechas límite mencionadas por el juez, y exporta un acta limpia
                      que se guarda directamente en el expediente digital del radicado.
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-amber-300 text-xs uppercase font-mono">¿Cuánto cuesta usarlo?</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      <li>
                        <strong className="text-emerald-300">Software: $0 USD</strong> (Licencia MIT, sin límites de
                        horas de transcripción).
                      </li>
                      <li>
                        <strong className="text-white">Procesamiento local: $0 USD</strong> al correr Whisper/Parakeet +
                        Ollama en el servidor propio.
                      </li>
                      <li className="text-amber-300 font-semibold pt-1">
                        Ahorro vs. Granola ($14/usuario/mes) o Fireflies Business ($19/mes): $140–$190 USD/mes
                        ($1,680–$2,280/año) para 10 abogados.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Tool 3: crewAI */}
              <div className="rounded-2xl border border-purple-500/30 bg-slate-900/70 p-6 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono uppercase text-purple-300">
                      Solución 3 de 4 · Capa 4: Orquestación Multi-Agente &amp; Control Borrador/Formal
                    </span>
                    <h3 className="text-xl font-extrabold text-white mt-0.5">
                      crewAI Orchestrator
                    </h3>
                    <p className="text-xs font-mono text-slate-400">
                      GitHub: crewAIInc/crewAI · Python / Agentes Colaborativos / Human-in-the-Loop
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-mono">
                    <span className="px-2.5 py-1 rounded-lg bg-purple-500/15 border border-purple-500/35 text-purple-300">
                      Licencia MIT
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-emerald-300">
                      Health: 93.35%
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-slate-300">
                      RRF: 0.0164 (Cos: 1.0)
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-sm">
                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-emerald-300 text-xs uppercase font-mono">Características Clave</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                      <li>Orquesta equipos de agentes con <strong>roles, reglas y herramientas independientes</strong>.</li>
                      <li>Soporta flujos deterministas (<em>Flows</em>), guardrails de validación y <strong>revisión humana obligatoria</strong>.</li>
                      <li>Compatible nativamente con Ollama local, vLLM y APIs empresariales.</li>
                      <li>Conecta mediante herramientas Python con Vane, PostgreSQL, directorios LDAP y Blnk.</li>
                    </ul>
                  </div>

                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-cyan-300 text-xs uppercase font-mono">¿Cómo se usa en el despacho?</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Opera como la “célula digital” detrás de cada asunto: el <strong>Agente Investigador</strong>{" "}
                      consulta a Vane y la base <code className="text-cyan-300">pgvector</code>; el{" "}
                      <strong>Agente Redactor</strong> estructura el borrador con marca de agua obligatoria{" "}
                      <em>“BORRADOR — NO VÁLIDO COMO ASESORÍA FORMAL”</em>; y el{" "}
                      <strong>Agente Auditor</strong> valida que cada cita exista y detecta vacíos o excepciones antes
                      de entregarlo al socio revisor humano.
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-amber-300 text-xs uppercase font-mono">¿Cuánto cuesta usarlo?</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      <li>
                        <strong className="text-emerald-300">Framework Open Source: $0 USD</strong> (MIT, auto-hospedado
                        sin límite de ejecuciones ni agentes).
                      </li>
                      <li>
                        <strong className="text-slate-200">Transparencia comercial:</strong> CrewAI ofrece una nube
                        administrada opcional (<em>CrewAI Enterprise</em>), pero <strong>no es necesaria</strong>; todo
                        se ejecuta gratis en tu servidor Docker.
                      </li>
                      <li className="text-amber-300 font-semibold pt-1">
                        Ahorro vs. plataformas SaaS de automatización jurídica: $300–$1,200 USD/mes.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Tool 4: Blnk */}
              <div className="rounded-2xl border border-amber-500/30 bg-slate-900/70 p-6 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono uppercase text-amber-300">
                      Solución 4 de 4 · Capa 3: Libro Mayor Inmutable de Bitácoras &amp; Control Contable
                    </span>
                    <h3 className="text-xl font-extrabold text-white mt-0.5">
                      Blnk Financial Ledger Core
                    </h3>
                    <p className="text-xs font-mono text-slate-400">
                      GitHub: blnkfinance/blnk · Go / PostgreSQL / Redis · Doble Partida Inmutable
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-mono">
                    <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/35 text-amber-300">
                      Apache-2.0
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-emerald-300">
                      Health: 94.5%
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-slate-300">
                      RRF: 0.0161 (Cos: 0.955)
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-sm">
                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-emerald-300 text-xs uppercase font-mono">Características Clave</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                      <li>Motor <strong>inmutable (append-only)</strong> escrito en Go sobre PostgreSQL y Redis.</li>
                      <li>Garantiza <strong>idempotencia</strong> y conciliación exacta: nada se borra; toda corrección genera un asiento compensatorio trazable.</li>
                      <li>Metadatos JSON estructurados por cada transacción o evento de estado.</li>
                      <li>Diseñado originalmente para ledgers fintech de alta exigencia probatoria.</li>
                    </ul>
                  </div>

                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-cyan-300 text-xs uppercase font-mono">¿Cómo aporta al despacho jurídico?</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Cumple un <strong>doble valor estratégico</strong>: primero, actúa como{" "}
                      <strong>bitácora inmutable de autorizaciones, intervenciones y excepciones</strong> por radicado
                      (registrando usuario AD, timestamp, hash del documento y cambio de estado Borrador → Formal sin
                      posibilidad de alteración retroactiva); segundo, administra con rigor contable de doble partida
                      los <strong>anticipos de clientes, gastos procesales, aranceles judiciales y honorarios</strong>{" "}
                      por cada proceso regional.
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-amber-300 text-xs uppercase font-mono">¿Cuánto cuesta usarlo?</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      <li>
                        <strong className="text-emerald-300">Motor Core: $0 USD</strong> (Licencia Apache-2.0, sin
                        comisiones por asiento ni por usuario).
                      </li>
                      <li>
                        <strong className="text-slate-200">Transparencia comercial:</strong> Aunque existe un servicio
                        opcional <em>Blnk Cloud</em>, el despliegue auto-hospedado en Docker sobre PostgreSQL local es
                        totalmente gratuito y completo.
                      </li>
                      <li className="text-amber-300 font-semibold pt-1">
                        Elimina licencias de auditoría WORM y software contable legal SaaS ($150–$400 USD/mes).
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Glue Layer Note */}
              <div className="rounded-2xl border border-sky-500/30 bg-sky-950/20 p-5 space-y-2">
                <h4 className="text-sm font-bold text-sky-300 flex items-center gap-2">
                  <span>🔗 Nota Arquitectónica: Integración con Directorios Corporativos (Active Directory / LDAP / Entra ID)</span>
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Para cumplir el requisito de integrar el directorio corporativo del cliente, las 4 soluciones se
                  despliegan detrás de un <strong>proxy de identidad único (OIDC/SSO con Keycloak o Authentik, también
                  100% open source)</strong> y una base central <strong>PostgreSQL 16 + pgvector</strong>. Así, cuando
                  un abogado inicia sesión con su correo corporativo de Microsoft 365 / Active Directory, su identidad y
                  rol (<em>Paralegal</em>, <em>Abogado Senior</em>, <em>Socio Aprobador</em>) fluyen automáticamente
                  hacia Vane, crewAI y las bitácoras inmutables de Blnk.
                </p>
              </div>

              {/* Software Cost Comparison Table */}
              <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/80">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-900 border-b border-slate-800 text-slate-300 font-mono text-[11px] uppercase">
                      <th className="p-3.5">Componente</th>
                      <th className="p-3.5">Licencia</th>
                      <th className="p-3.5">Costo OSS Auto-Hospedado</th>
                      <th className="p-3.5">Equivalente SaaS (10 Abogados)</th>
                      <th className="p-3.5">Ahorro Anual</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 text-slate-300">
                    <tr>
                      <td className="p-3.5 font-semibold text-white">Vane (ex-Perplexica)</td>
                      <td className="p-3.5 font-mono text-emerald-300">MIT</td>
                      <td className="p-3.5 text-emerald-300 font-bold">$0 / mes</td>
                      <td className="p-3.5">Perplexity Pro: $200 / mes</td>
                      <td className="p-3.5 font-mono text-cyan-300">$2,400 USD</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-white">Meetily AI Assistant</td>
                      <td className="p-3.5 font-mono text-emerald-300">MIT</td>
                      <td className="p-3.5 text-emerald-300 font-bold">$0 / mes</td>
                      <td className="p-3.5">Granola / Fireflies: $140–$190 / mes</td>
                      <td className="p-3.5 font-mono text-cyan-300">$1,680–$2,280 USD</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-white">crewAI + Ollama</td>
                      <td className="p-3.5 font-mono text-emerald-300">MIT</td>
                      <td className="p-3.5 text-emerald-300 font-bold">$0 / mes</td>
                      <td className="p-3.5">Orquestador IA Legal SaaS: ~$350 / mes</td>
                      <td className="p-3.5 font-mono text-cyan-300">$4,200 USD</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-white">Blnk Ledger + PG16</td>
                      <td className="p-3.5 font-mono text-amber-300">Apache-2.0</td>
                      <td className="p-3.5 text-emerald-300 font-bold">$0 / mes</td>
                      <td className="p-3.5">BD Cloud + Auditoría/Billing: ~$250 / mes</td>
                      <td className="p-3.5 font-mono text-cyan-300">$3,000 USD</td>
                    </tr>
                    <tr className="bg-emerald-950/30 font-bold">
                      <td className="p-3.5 text-white" colSpan={2}>
                        TOTAL ESTIMADO (10 ABOGADOS · SOLO SOFTWARE)
                      </td>
                      <td className="p-3.5 text-emerald-300">$0 USD / mes</td>
                      <td className="p-3.5 text-rose-300">~$940–$990 USD / mes</td>
                      <td className="p-3.5 font-mono text-emerald-300">+$11,280 USD / año</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-400">
                * Nota: El cálculo base de OSS Atlas (~$540 USD/mes equivalente nube) corresponde a una operación inicial
                conservadora de infraestructura + licencias para un despacho pequeño (3–6 usuarios). Con 10+ abogados, el
                ahorro anual supera fácilmente los $11,000 USD porque el costo en software open source permanece en $0 USD
                sin importar cuántos usuarios nuevos ingresen a la firma.
              </p>
            </section>

            {/* SECTION 4: HARDWARE CAPA 0 & PHYSICAL REQUIREMENTS */}
            <section id="hardware" className="scroll-mt-28 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-amber-300">
                  Sección 04 · Capa 0: Infraestructura Física On-Premise
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Hardware recomendado y necesidades físicas de instalación en oficina
                </h2>
              </div>

              <p className="text-slate-300">
                Para albergar las bases de datos transaccionales (PostgreSQL 16 + pgvector), el libro mayor inmutable
                Blnk, el puente de directorio corporativo y los motores de IA sin exponer expedientes fuera de la
                oficina, OSS Atlas recomendó el{" "}
                <strong className="text-amber-300">
                  Nivel 2: Servidor Torre PYME (DDR5 ECC Enterprise Tower — ~$1,950 USD)
                </strong>
                , con referentes comerciales probados como <strong>Dell PowerEdge T160 / T360</strong> o{" "}
                <strong>Lenovo ThinkSystem ST50 V3</strong>.
              </p>

              {/* Hardware Specs Card */}
              <div className="rounded-2xl border border-amber-500/35 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 p-6 space-y-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-[11px] font-mono uppercase text-amber-300">
                      🏆 Recomendación Oficial Capa 0 · OSS Atlas
                    </span>
                    <h3 className="text-xl font-extrabold text-white mt-1">
                      Servidor Torre PYME (DDR5 ECC Enterprise Tower)
                    </h3>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="text-2xl font-extrabold text-white">$1,950 USD</p>
                    <p className="text-xs font-mono text-emerald-400">
                      Equilibrio en 3.6 meses · Ahorro Año 1: +$4,530 USD
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                  <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
                    <p className="font-mono text-slate-400 uppercase text-[10px]">CPU &amp; Arquitectura</p>
                    <p className="text-white font-bold mt-1">Intel Xeon E-2400 / Xeon 6300 / AMD EPYC 4004-4005</p>
                    <p className="text-slate-400 mt-0.5">8C/16T hasta 16C/32T grado servidor 24/7</p>
                  </div>
                  <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
                    <p className="font-mono text-slate-400 uppercase text-[10px]">Memoria RAM ECC</p>
                    <p className="text-white font-bold mt-1">64 GB – 128 GB DDR5 ECC Unbuffered</p>
                    <p className="text-slate-400 mt-0.5">Corrige errores de bits en vivo (cero corrupción de bitácoras)</p>
                  </div>
                  <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
                    <p className="font-mono text-slate-400 uppercase text-[10px]">Almacenamiento Redundante</p>
                    <p className="text-white font-bold mt-1">2× 2 TB NVMe + 2× 4 TB SATA/SAS (RAID 1/10)</p>
                    <p className="text-slate-400 mt-0.5">Si falla un disco físico, el despacho sigue operando sin pérdidas</p>
                  </div>
                  <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
                    <p className="font-mono text-slate-400 uppercase text-[10px]">Red &amp; Gestión Remota</p>
                    <p className="text-white font-bold mt-1">Dual 1 GbE / 2.5 GbE + iDRAC / XCC2 / IPMI</p>
                    <p className="text-slate-400 mt-0.5">Mantenimiento remoto de hardware sin desplazamiento técnico</p>
                  </div>
                  <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
                    <p className="font-mono text-slate-400 uppercase text-[10px]">Chasis &amp; Acústica</p>
                    <p className="text-white font-bold mt-1">Torre Compacta Silenciosa (17L · 25–32 dB)</p>
                    <p className="text-slate-400 mt-0.5">Apta para oficina jurídica sin cuarto frío ni rack ruidoso</p>
                  </div>
                  <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
                    <p className="font-mono text-slate-400 uppercase text-[10px]">Expansión Futura</p>
                    <p className="text-white font-bold mt-1">Ranura PCIe Gen 5 / Gen 4 + 3–4 bahías 3.5&quot;</p>
                    <p className="text-slate-400 mt-0.5">Permite añadir tarjeta GPU dedicada si la firma crece en IA</p>
                  </div>
                </div>
              </div>

              {/* Architectural Cutaway Illustration */}
              <figure className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-xl">
                <Image
                  src="/blog/images/office-server-setup.jpg"
                  alt="Instalación física de Servidor Torre PYME y UPS en oficina jurídica conectando múltiples abogados en paralelo y sedes regionales"
                  width={1280}
                  height={720}
                  className="w-full h-auto"
                />
                <figcaption className="px-4 py-3 text-xs text-slate-400 border-t border-slate-800/80">
                  Visualización de instalación real en despacho jurídico: la torre compacta (17L) y su UPS ocupan el
                  espacio de un archivador pequeño, alimentando en paralelo a todos los abogados de la oficina y a
                  equipos remotos vía VPN cifrada.
                </figcaption>
              </figure>

              {/* Diagram 4: Physical Topology */}
              <OfficePhysicalTopologyDiagram />

              {/* Checklist of Physical Installation Requirements in Colombia */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">
                  Checklist de necesidades físicas para instalar la solución en Colombia
                </h3>
                <p className="text-sm text-slate-300">
                  Una de las mayores ventajas de esta arquitectura es que{" "}
                  <strong className="text-white">NO exige construir un cuarto de servidores industrial ni instalar aire
                  acondicionado de precisión</strong>. Sin embargo, para garantizar operación continua 24/7 y cero
                  pérdida de expedientes en oficinas colombianas, debes considerar estos 6 requisitos físicos:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
                    <h4 className="font-bold text-amber-300">1. Energía eléctrica regulada + UPS obligatoria</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      El servidor consume <strong>130W a 240W</strong> (similar a un PC de escritorio potente). En
                      Colombia, ante microcortes o variaciones de voltaje, es indispensable conectar la torre a un{" "}
                      <strong>tomacorriente con polo a tierra real</strong> y una{" "}
                      <strong>UPS interactiva u Online de onda senoidal pura (1000VA–1500VA, ~$180–$320 USD)</strong>{" "}
                      enlazada por cable USB al servidor para apagado limpio automático si se va la luz por más de 10
                      minutos. <em>Costo eléctrico 24/7 en Colombia: ~$110,000 a $180,000 COP/mes (~$25–$42 USD).</em>
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
                    <h4 className="font-bold text-cyan-300">2. Espacio físico, ventilación y clima</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Requiere un mueble seguro con llave o rincón ventilado (el chasis 17L mide aprox. 18 × 36 × 38 cm),
                      dejando <strong>15–20 cm libres al frente y atrás</strong> para expulsar calor, elevado del suelo
                      para evitar polvo y humedad. Temperatura ambiente ideal: <strong>18 °C a 28 °C</strong>. En Bogotá,
                      Manizales, Tunja o Medellín basta ventilación natural de oficina; en climas cálidos (Cali,
                      Barranquilla, Bucaramanga, Cartagena) basta el aire acondicionado estándar de oficina.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
                    <h4 className="font-bold text-emerald-300">3. Red cableada Cat6 y acceso a despachos regionales</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Nunca conectes un servidor jurídico por Wi-Fi. Se conecta mediante{" "}
                      <strong>cable Ethernet Cat6 directo al switch Gigabit</strong> de la oficina (idealmente usando
                      los dos puertos: uno para tráfico de abogados y el puerto iDRAC/IPMI aislado para soporte remoto).
                      Para abogados litigando en otras ciudades o en teletrabajo, se habilita un{" "}
                      <strong>túnel VPN WireGuard / Tailscale</strong> cifrado de extremo a extremo sin exponer puertos
                      abiertos a internet. Internet recomendado: fibra simétrica 100–300 Mbps.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
                    <h4 className="font-bold text-purple-300">4. Acústica y seguridad física del equipo</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      A diferencia de los servidores tipo rack de centro de datos (que suenan como turbinas), una torre
                      Dell T160 o Lenovo ST50 V3 opera alrededor de <strong>25 a 32 dB</strong> (comparable a una sala
                      de lectura silenciosa). Por cumplimiento de Ley 1581, ubícala en un espacio con acceso físico
                      restringido (oficina de dirección, archivo cerrado o gabinete ventilado con cerradura) y activa{" "}
                      <strong>cifrado de disco completo (LUKS)</strong>.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2 md:col-span-2">
                    <h4 className="font-bold text-rose-300">5. Estrategia de Respaldo 3-2-1 (RAID no es Backup)</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      El arreglo <strong>RAID 1/10</strong> del servidor garantiza que si un disco duro se daña hoy, la
                      firma no pierde ni un segundo de trabajo ni un solo archivo. Sin embargo, para blindarse frente a
                      robo, incendio o borrado humano accidental, complementa la torre con la regla{" "}
                      <strong>3-2-1</strong>: copia nocturna automática cifrada (AES-256 con <em>Restic</em> o{" "}
                      <em>BorgBackup</em>) hacia un disco externo rotativo y una réplica cifrada fuera de la sede (p. ej.
                      almacenamiento S3 cifrado de ~$5–$10 USD/mes, donde el proveedor jamás posee la llave de
                      descifrado).
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 5: MULTI-USER PARALLEL CONCURRENCY */}
            <section id="concurrencia" className="scroll-mt-28 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                  Sección 05 · Capacidad Real y Escalamiento
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  ¿Es uso particular (1 persona) o cuántos usuarios pueden trabajar en paralelo?
                </h2>
              </div>

              <div className="rounded-2xl border border-emerald-500/35 bg-emerald-950/20 p-5 sm:p-6">
                <p className="text-base sm:text-lg font-bold text-white">
                  Respuesta directa: <span className="text-emerald-300">NO es de uso particular.</span> Es una plataforma
                  corporativa multiusuario cliente-servidor.
                </p>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  Los abogados <strong>no trabajan sentados frente al servidor físico</strong>. Cada integrante del
                  despacho accede desde su propio computador portátil (Windows, Mac o Linux) mediante el navegador web
                  en red local o VPN segura, autenticado con su usuario del directorio corporativo. El servidor central
                  procesa, almacena y audita el trabajo de todo el equipo simultáneamente.
                </p>
              </div>

              <p className="text-slate-300">
                Ahora bien, para dar un dimensionamiento{" "}
                <strong className="text-white">técnicamente honesto y preciso</strong> —evitando promesas irreales—,
                debemos distinguir dos tipos de carga de trabajo que ocurren en paralelo sobre el mismo servidor:
              </p>

              <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside">
                <li>
                  <strong className="text-white">Carga transaccional y documental</strong> (consultar expedientes,
                  revisar borradores, aprobar asesorías formales, escribir bitácoras en Blnk, navegar resultados en
                  PostgreSQL 16): el Servidor Torre PYME soporta cómodamente{" "}
                  <strong className="text-emerald-300">25 a 50+ usuarios simultáneos</strong> con latencias menores a
                  250 ms.
                </li>
                <li>
                  <strong className="text-white">Carga de inferencia de IA local</strong> (generar respuestas con Ollama
                  en Vane, ejecutar cadenas multi-agente en crewAI y transcribir audios largos en Meetily): aquí el
                  cuello de botella depende de si la torre opera <strong>solo con CPU</strong> o si incorpora una{" "}
                  <strong>tarjeta GPU dedicada en su ranura PCIe Gen 5/4</strong>.
                </li>
              </ul>

              {/* Concurrency Sizing Table */}
              <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/80">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-900 border-b border-slate-800 text-slate-300 font-mono text-[11px] uppercase">
                      <th className="p-3.5">Escenario de Hardware</th>
                      <th className="p-3.5">Inversión Est.</th>
                      <th className="p-3.5">Tamaño de Firma Ideal</th>
                      <th className="p-3.5">Usuarios Web / Bitácora en Paralelo</th>
                      <th className="p-3.5">Consultas IA (LLM) Simultáneas</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 text-slate-300">
                    <tr className="bg-cyan-950/20">
                      <td className="p-3.5">
                        <strong className="text-cyan-300">A. Torre PYME Base (Solo CPU)</strong>
                        <p className="text-[11px] text-slate-400">Xeon E-2400 / EPYC + 64–128 GB DDR5 ECC</p>
                      </td>
                      <td className="p-3.5 font-mono text-white font-bold">$1,950 USD</td>
                      <td className="p-3.5 font-semibold text-white">3 a 12 abogados (Boutique)</td>
                      <td className="p-3.5 text-emerald-300 font-semibold">Hasta 25–40 usuarios</td>
                      <td className="p-3.5">
                        <strong>1 a 2 en paralelo</strong> (cola ordenada de ~15–40 seg con modelos 7B–8B cuantizados;
                        1–2 audios Meetily en segundo plano).
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5">
                        <strong className="text-emerald-300">B. Torre PYME + GPU PCIe (Recomendado si hay alto uso IA)</strong>
                        <p className="text-[11px] text-slate-400">Misma torre + GPU 16–24 GB VRAM (p. ej. RTX 4060 Ti 16GB / RTX 4000 SFF Ada)</p>
                      </td>
                      <td className="p-3.5 font-mono text-white font-bold">~$2,550–$3,050 USD</td>
                      <td className="p-3.5 font-semibold text-white">12 a 35 abogados (Firma Mediana)</td>
                      <td className="p-3.5 text-emerald-300 font-semibold">Hasta 50+ usuarios</td>
                      <td className="p-3.5">
                        <strong>4 a 8 en paralelo</strong> en ~3–6 seg por respuesta + transcripción Whisper casi
                        instantánea.
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5">
                        <strong className="text-amber-300">C. Nivel 4: AI Inference Workstation</strong>
                        <p className="text-[11px] text-slate-400">GPU 32 GB GDDR7 o 128 GB Memoria Unificada</p>
                      </td>
                      <td className="p-3.5 font-mono text-white font-bold">$4,250 USD</td>
                      <td className="p-3.5 font-semibold text-white">35 a 80+ abogados (Alta Intensidad IA)</td>
                      <td className="p-3.5 text-emerald-300 font-semibold">Hasta 80–100+ usuarios</td>
                      <td className="p-3.5">
                        <strong>10 a 15+ en paralelo</strong> corriendo modelos jurídicos grandes (32B–70B) y múltiples
                        agentes crewAI simultáneos.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-4 text-xs sm:text-sm text-slate-300">
                <strong className="text-amber-300">Consejo de adopción inteligente (Escalamiento sin desperdicio):</strong>{" "}
                Un despacho en Colombia puede arrancar hoy mismo con el{" "}
                <strong className="text-white">Escenario A ($1,950 USD)</strong> para validar la adopción con 5 a 12
                abogados —y si algún día requiere acelerar las respuestas simultáneas de IA,{" "}
                <strong>no tiene que botar ni reemplazar el servidor</strong>: simplemente inserta una GPU dedicada en la
                ranura PCIe Gen 5/4 disponible del mismo chasis (Escenario B) o habilita un puente híbrido Zero-Data-Retention
                solo para picos excepcionales.
              </div>
            </section>

            {/* SECTION 6: ROI & ADOPTION PLAN */}
            <section id="roi-adopcion" className="scroll-mt-28 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                  Sección 06 · Argumento de Negocio &amp; Hoja de Ruta
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Retorno de inversión (ROI) y plan de adopción en 4 semanas
                </h2>
              </div>

              {/* Diagram 3: Hardware ROI Chart */}
              <HardwareRoiComparisonDiagram />

              <p className="text-slate-300">
                Más allá del ahorro directo de más de <strong className="text-emerald-300">$4,530 USD en el primer año</strong>{" "}
                (y cerca de <strong className="text-cyan-300">$10,000 USD en 24 meses</strong>), el argumento decisivo
                para socios y directores jurídicos en Colombia es{" "}
                <strong className="text-white">la propiedad permanente de su infraestructura y su conocimiento</strong>:
                cada jurisprudencia clasificada, cada minuta de audiencia y cada bitácora de autorización permanece en
                un activo físico propio, auditable, sin cuotas por asiento que castiguen el crecimiento de la firma.
              </p>

              {/* 4-Week Implementation Roadmap */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    week: "SEMANA 1",
                    title: "Capa 0 & Identidad",
                    color: "border-amber-500/40 text-amber-300",
                    items: [
                      "Instalación Torre PYME + UPS senoidal pura",
                      "Configuración RAID 1/10, cifrado LUKS y Docker",
                      "Conexión LDAP / Active Directory / VPN WireGuard",
                    ],
                  },
                  {
                    week: "SEMANA 2",
                    title: "Vane & Meetily",
                    color: "border-cyan-500/40 text-cyan-300",
                    items: [
                      "Despliegue de Vane + SearXNG + Ollama local",
                      "Carga del corpus normativo y doctrina interna",
                      "Pruebas de transcripción de audiencias con Meetily",
                    ],
                  },
                  {
                    week: "SEMANA 3",
                    title: "crewAI & Blnk",
                    color: "border-purple-500/40 text-purple-300",
                    items: [
                      "Creación de agentes (Investigador, Redactor, Auditor)",
                      "Reglas estrictas BORRADOR vs. ASESORÍA FORMAL",
                      "Activación de bitácoras inmutables en Blnk Ledger",
                    ],
                  },
                  {
                    week: "SEMANA 4",
                    title: "Piloto & Producción",
                    color: "border-emerald-500/40 text-emerald-300",
                    items: [
                      "Piloto real con 3–5 abogados sobre radicados activos",
                      "Validación de citas y prueba de respaldo 3-2-1",
                      "Capacitación al equipo y salida oficial a producción",
                    ],
                  },
                ].map((phase) => (
                  <div
                    key={phase.week}
                    className={`rounded-2xl border ${phase.color.split(" ")[0]} bg-slate-900/75 p-4 space-y-2.5`}
                  >
                    <span className={`text-[11px] font-mono font-bold ${phase.color.split(" ")[1]}`}>
                      {phase.week}
                    </span>
                    <h4 className="text-sm font-bold text-white">{phase.title}</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                      {phase.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Final CTA Box: Download PDF + Hardware Affiliate + OSS Atlas RAG */}
              <div className="rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/30 p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-cyan-300">
                    Siguiente Paso · Documentación Lista para Presentar al Cliente
                  </span>
                  <h3 className="text-2xl font-extrabold text-white">
                    Descarga esta arquitectura en PDF o cotiza el hardware recomendado
                  </h3>
                  <p className="text-sm text-slate-300 max-w-3xl">
                    Hemos maquetado este artículo completo en un documento PDF ejecutivo de alta legibilidad —con los 4
                    diagramas, las ilustraciones, el cuadro comparativo de costos, el checklist físico y la tabla de
                    concurrencia— listo para entregar directamente en tu reunión comercial en Colombia.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={post.pdfUrl}
                    download={post.pdfFileName}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/20 transition-all"
                  >
                    <span>📄 Descargar Documento Completo (.PDF)</span>
                  </a>

                  <a
                    href={towerAmazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-all"
                  >
                    <span>🛒 Ver Servidor Torre PYME en Amazon</span>
                  </a>

                  <Link
                    href="/#rag-assistant-section"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 font-semibold text-sm transition-all"
                  >
                    <span>🤖 Evaluar Otro Caso en OSS Atlas</span>
                  </Link>
                </div>

                <p className="text-[11px] text-slate-400 pt-2 border-t border-slate-800/80">
                  Transparencia OSS Atlas: Todo el software recomendado es 100% Open Source (MIT / Apache-2.0) sin
                  muros de pago. Como afiliado de Amazon Associates (ID <code className="text-slate-300">iotdico-20</code>),
                  OSS Atlas puede recibir una comisión por compras elegibles de hardware físico sin costo adicional para
                  el cliente, sosteniendo así la plataforma libre y abierta.
                </p>
              </div>
            </section>
          </article>
        </div>
      </main>
    </div>
  );
}
