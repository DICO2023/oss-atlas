import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { getBlogPostBySlug } from "../../../lib/blogData";
import { buildAmazonAffiliateUrl } from "../../../lib/hardwareCatalog";
import { BlogNavbar } from "../../../components/blog/BlogNavbar";
import {
  FinanceEndToEndDiagram,
  TwelveAgentsGovernanceDiagram,
  FinanceRoiComparisonDiagram,
  FinancePhysicalTopologyDiagram,
} from "../../../components/blog/FinanceArchitectureDiagrams";

export const metadata: Metadata = {
  title:
    "Departamento Financiero con 12 Agentes IA y Open Source para PYMEs en Colombia | Blog OSS Atlas",
  description:
    "Caso de estudio #02 de OSS Atlas: cómo articular Casbin, PostgreSQL, Blnk Financial Ledger Core y Presenton sobre un Servidor Torre PYME DDR5 ECC para automatizar finanzas en PYMEs de 10 a 100 personas sin perder el control humano.",
};

const TOC_ITEMS = [
  { id: "necesidad", label: "1. El problema en PYMEs de 10 a 100 personas" },
  { id: "articulacion", label: "2. Los 12 agentes, 3 candados y 4 capas OSS" },
  { id: "software", label: "3. Detalle de las 4 soluciones, uso y costos" },
  { id: "hardware", label: "4. Hardware Capa 0 y necesidades físicas" },
  { id: "concurrencia", label: "5. ¿Uso particular o equipo en paralelo?" },
  { id: "roi-adopcion", label: "6. ROI financiero y adopción en 4 semanas" },
];

export default function FinanceColombiaArticlePage() {
  const post = getBlogPostBySlug("departamento-financiero-ia-pyme-colombia")!;
  const towerAmazonUrl = buildAmazonAffiliateUrl(
    "Dell PowerEdge T160 T360 Server Tower Xeon E-2400 ECC DDR5"
  );

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 selection:bg-cyan-500/30">
      {/* Ambient Background Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-24 w-[480px] h-[480px] bg-cyan-500/8 rounded-full blur-3xl" />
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
          <span className="text-amber-300">{post.issueNumber}</span>
        </div>

        {/* Hero Header */}
        <header className="space-y-6 mb-10">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
            <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 font-bold">
              {post.issueNumber} · FINTECH PYME COLOMBIA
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
              <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-amber-500/30 to-cyan-500/30 border border-amber-400/40 flex items-center justify-center font-mono font-bold text-amber-200 text-sm">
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
        <figure className="mb-10 rounded-3xl overflow-hidden border border-amber-500/25 shadow-2xl shadow-amber-950/30 bg-slate-950">
          <Image
            src={post.coverImage}
            alt="Departamento Financiero IA con 12 Agentes Open Source y Servidor Torre PYME On-Premise en Colombia"
            width={1280}
            height={720}
            priority
            className="w-full h-auto max-h-[470px] object-cover"
          />
          <figcaption className="px-5 py-3 text-xs text-slate-400 bg-slate-950/90 border-t border-slate-800/80 flex flex-wrap justify-between gap-2">
            <span>
              Arquitectura de 4 capas completas emitida por OSS Atlas para PYMEs de 10 a 100 empleados en Colombia.
            </span>
            <span className="font-mono text-amber-300">Apache-2.0 &amp; PostgreSQL · Health Score 95.6%</span>
          </figcaption>
        </figure>

        {/* Executive KPI Summary Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5">
            <p className="text-[11px] font-mono uppercase text-slate-400">Costo Licencias SW</p>
            <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400 mt-1">$0 USD</p>
            <p className="text-xs text-slate-400 mt-1">Apache-2.0 &amp; PostgreSQL · 0% Lock-In</p>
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
            <p className="text-[11px] font-mono uppercase text-slate-400">Salud del Stack</p>
            <p className="text-2xl sm:text-3xl font-extrabold text-purple-300 mt-1">95.6%</p>
            <p className="text-xs text-slate-400 mt-1">4 capas completas · Privacidad 100% local</p>
          </div>
        </section>

        {/* Two-Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Sticky TOC */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
                Contenido del Artículo
              </p>
              <nav aria-label="Tabla de contenido" className="space-y-2">
                {TOC_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="block text-xs text-slate-300 hover:text-amber-300 hover:translate-x-0.5 transition-all py-1 border-l-2 border-slate-800 hover:border-amber-400 pl-3"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-5 space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold">
                Propuesta Ejecutiva PDF
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                Descarga este análisis de 10 páginas con los 4 diagramas, costos comparados, checklist físico y tabla de
                concurrencia para presentar a gerencia.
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

          {/* Main Prose */}
          <article className="lg:col-span-9 space-y-14 text-slate-200 leading-relaxed">
            {/* SECTION 1 */}
            <section id="necesidad" className="scroll-mt-28 space-y-5">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-amber-300">
                  Sección 01 · El Reto Diario en PYMEs de 10 a 100 Personas
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Cambiar el trabajo de teclear facturas por el de decidir y aprobar
                </h2>
              </div>

              <p className="text-slate-300">
                En la mayoría de empresas colombianas de 10 a 100 empleados ocurre el mismo cuello de botella: personas
                que conocen a fondo el negocio pasan horas cada semana descargando facturas electrónicas PDF/XML,
                revisando movimientos bancarios uno por uno, cazando pagos vencidos y reconstruyendo el mismo archivo de
                Excel al final de cada mes. El problema no es falta de talento, sino{" "}
                <strong className="text-white">exceso de captura manual repetitiva sin una arquitectura unificada</strong>.
              </p>

              <p className="text-slate-300">
                Al mismo tiempo, ninguna gerencia responsable quiere conectar una IA “a ciegas” que pueda inventar
                cifras fiscales, ejecutar pagos por su cuenta o modificar el ERP y la banca corporativa. Por eso esta
                solución parte de una premisa clara:{" "}
                <strong className="text-emerald-300">
                  no sustituye a nadie de tu oficina ni a tu contador/gestoría; convierte horas de digitación en 5
                  minutos al día y 20 minutos a la semana de revisión ejecutiva.
                </strong>
              </p>

              <blockquote className="rounded-2xl border-l-4 border-amber-400 bg-slate-900/90 p-5 sm:p-6 shadow-lg">
                <p className="text-xs font-mono uppercase tracking-wider text-amber-300 mb-2">
                  Necesidad textual evaluada en el Arquitecto RAG de OSS Atlas:
                </p>
                <p className="text-sm sm:text-base italic text-slate-100 leading-relaxed">
                  “Necesito diseñar un departamento financiero asistido por agentes de IA auto-hospedado para una
                  empresa PYME de 10 a 100 personas, donde un agente Director Financiero coordina 12 agentes
                  especializados en 4 equipos y entrega a gerencia una única lista consolidada de pendientes que esperan
                  aprobación humana. Debe leer y extraer datos de facturas en PDF y hojas de cálculo sin duplicados,
                  clasificar gastos y ejecutar conciliación bancaria automática contra extractos exportados en modo solo
                  lectura (sin escribir en el ERP ni en el banco). También debe preparar borradores de cobro, programar
                  pagos a 30 días, proyectar flujo de caja a 90 días con alertas tempranas, precalcular IVA trimestral,
                  medir coste laboral y rentabilidad por cliente, y detectar suscripciones sin uso. Requiero base de
                  datos transaccional y búsqueda documental con cero alucinaciones (si falta un dato debe marcar SIN
                  DATO), libro contable auditable de doble partida, control de permisos por rol RBAC para que ninguna
                  operación se pague ni emita sin el OK de una persona, y privacidad total en servidor propio.”
                </p>
              </blockquote>

              {/* 3 Locks Highlight */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-xl border border-rose-500/30 bg-rose-950/15 p-4 space-y-1.5">
                  <p className="text-xs font-mono font-bold text-rose-300">🔒 CANDADO 1 · CERO ALUCINACIONES</p>
                  <h3 className="text-sm font-bold text-white">Lo que falta sale como SIN DATO</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Si una factura carece de retención, fecha de vencimiento o centro de costo, el motor jamás estima ni
                    inventa el valor: lo marca explícitamente como <code className="text-rose-200">SIN DATO</code> para
                    revisión.
                  </p>
                </div>
                <div className="rounded-xl border border-amber-500/30 bg-amber-950/15 p-4 space-y-1.5">
                  <p className="text-xs font-mono font-bold text-amber-300">🔒 CANDADO 2 · DECISIÓN HUMANA</p>
                  <h3 className="text-sm font-bold text-white">Prepara, y una persona da el OK</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Ningún agente paga, transfiere ni envía correos de cobro por su cuenta. Todo queda en una lista
                    única de pendientes controlada por permisos RBAC estrictos.
                  </p>
                </div>
                <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/15 p-4 space-y-1.5">
                  <p className="text-xs font-mono font-bold text-cyan-300">🔒 CANDADO 3 · SOLO LECTURA</p>
                  <h3 className="text-sm font-bold text-white">No escribe en tu ERP ni en el banco</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Opera únicamente sobre archivos exportados (PDF, XML DIAN, CSV/Excel bancario), eliminando riesgos
                    de alteración contable o credenciales bancarias expuestas.
                  </p>
                </div>
              </div>
            </section>

            {/* SECTION 2 */}
            <section id="articulacion" className="scroll-mt-28 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                  Sección 02 · Diseño Sistémico de 4 Capas Completas
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Cómo se articulan las 4 soluciones para operar los 12 agentes financieros
                </h2>
              </div>

              <p className="text-slate-300">
                Al procesar esta necesidad, el motor híbrido RRF de <strong className="text-white">OSS Atlas</strong>{" "}
                clasificó el dominio como <strong className="text-amber-300">Fintech &amp; Billing Empresarial B2B</strong>{" "}
                y ensambló una arquitectura balanceada en las <strong className="text-white">4 capas completas</strong>{" "}
                con un <strong className="text-emerald-300">Health Score promedio del 95.6%</strong> y licencias 100%
                permisivas (<strong>Apache-2.0 y PostgreSQL</strong>):{" "}
                <strong className="text-white">Casbin Authorization Engine</strong>,{" "}
                <strong className="text-white">PostgreSQL Relational Core</strong>,{" "}
                <strong className="text-white">Blnk Financial Ledger Core</strong> y{" "}
                <strong className="text-white">Presenton AI Slide Builder</strong>.
              </p>

              <figure className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-xl">
                <Image
                  src="/blog/images/workflow-finance-12-agents.jpg"
                  alt="Flujo visual de los 4 equipos financieros convergiendo en el tablero ejecutivo protegido por 3 candados"
                  width={1280}
                  height={720}
                  className="w-full h-auto"
                />
                <figcaption className="px-4 py-3 text-xs text-slate-400 border-t border-slate-800/80">
                  Flujo operativo: 1) Ingesta y conciliación de facturas sin duplicados → 2) Tesorería y semáforo de
                  caja a 90 días → 3) Vigilancia fiscal, laboral y auditoría del gasto → 4) Tablero ejecutivo y
                  presentaciones gerenciales protegidos por los 3 candados.
                </figcaption>
              </figure>

              {/* Diagram 2: 12 Agents & 3 Locks */}
              <TwelveAgentsGovernanceDiagram />

              {/* Diagram 1: 4 Layers End-to-End */}
              <FinanceEndToEndDiagram />

              {/* Daily Routine Box */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/65 p-6 space-y-4">
                <h3 className="text-lg font-bold text-white">
                  La rutina real en la empresa: 5 minutos al día y 20 minutos a la semana
                </h3>
                <ol className="space-y-3 text-sm text-slate-300 list-decimal list-inside">
                  <li>
                    <strong className="text-cyan-300">Ingesta automática (sin teclear):</strong> Administración deposita
                    las facturas PDF/XML y el extracto bancario exportado (CSV/Excel) en una carpeta interna del
                    servidor. El <em>Facturador</em>, <em>Clasificador</em> y <em>Conciliador</em> extraen los campos,
                    validan en <strong className="text-white">PostgreSQL</strong> que no haya duplicados, marcan
                    cualquier campo vacío como <code className="text-rose-300">SIN DATO</code> y concilian movimientos
                    contra <strong className="text-white">Blnk Ledger</strong>.
                  </li>
                  <li>
                    <strong className="text-emerald-300">Revisión diaria (5 minutos cada mañana):</strong> El gerente o
                    director financiero abre una sola pantalla filtrada por <strong className="text-white">Casbin</strong>{" "}
                    con la lista <em>“Esperan tu OK”</em> (ej.: 3 borradores de cobro a clientes clave, 2 facturas de
                    proveedores próximas a vencer en 30 días, 1 cargo bancario sin soporte y 1 suscripción SaaS sin uso).
                    Con un clic aprueba, rechaza o pide aclaración.
                  </li>
                  <li>
                    <strong className="text-amber-300">Comité semanal (20 minutos los lunes):</strong> Los equipos de
                    vigilancia y estrategia (<em>Fiscal, Laboral, Auditor, Analista, Presupuestador, Vigía</em>)
                    consolidan el pre-cálculo de IVA, coste real por persona, margen por cliente y proyección de caja a
                    90 días. <strong className="text-white">Presenton</strong> compila automáticamente una presentación{" "}
                    <code>.PPTX</code> y <code>.PDF</code> corporativa lista para la reunión de gerencia sin armar un
                    solo gráfico a mano.
                  </li>
                </ol>
              </div>

              {/* Coverage Matrix */}
              <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/75">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-900 border-b border-slate-800 text-slate-300 font-mono text-[11px] uppercase">
                      <th className="p-3.5">Requisito del Cliente</th>
                      <th className="p-3.5">Capa &amp; Solución OSS Atlas</th>
                      <th className="p-3.5">Mecanismo Técnico de Cumplimiento</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 text-slate-300">
                    <tr>
                      <td className="p-3.5 font-semibold text-white">Candado humano: nadie paga ni emite sin OK</td>
                      <td className="p-3.5 font-mono text-cyan-300">Capa 1 · Casbin Engine</td>
                      <td className="p-3.5">Políticas RBAC/ABAC estrictas: los 12 agentes solo tienen permiso <code>draft</code>; solo Gerencia/CFO tiene permiso <code>approve</code>.</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-white">Facturas sin duplicados y regla SIN DATO</td>
                      <td className="p-3.5 font-mono text-emerald-300">Capa 2 · PostgreSQL Core</td>
                      <td className="p-3.5">Integridad ACID, llaves únicas <code>(NIT + #factura)</code>, campos estrictamente nulos mapeados a <code>SIN DATO</code> y replicación WAL.</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-white">Conciliación bancaria, pagos 30d, caja 90d e IVA</td>
                      <td className="p-3.5 font-mono text-amber-300">Capa 3 · Blnk Ledger Core</td>
                      <td className="p-3.5">Libro contable inmutable de doble partida sobre exportaciones bancarias en modo solo lectura con motor de conciliación automática.</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-white">Lista única ejecutiva y comités sin montar Excels</td>
                      <td className="p-3.5 font-mono text-purple-300">Capa 4 · Presenton AI Slides</td>
                      <td className="p-3.5">Compila métricas de caja, margen, alertas y pendientes en presentaciones editables <code>.PPTX</code> y <code>.PDF</code> con plantilla propia.</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-white">Privacidad financiera total y continuidad 24/7</td>
                      <td className="p-3.5 font-mono text-rose-300">Capa 0 · Torre PYME DDR5 ECC</td>
                      <td className="p-3.5">Servidor propio en oficina con RAM ECC (cero corrupción silenciosa), RAID 1/10, UPS senoidal y respaldo cifrado 3-2-1.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* SECTION 3: DEEP DIVE INTO THE 4 SOFTWARE SOLUTIONS */}
            <section id="software" className="scroll-mt-28 space-y-8">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-purple-300">
                  Sección 03 · Detalle Técnico y Económico de Cada Solución
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Las 4 soluciones Open Source: características, uso diario y costos reales
                </h2>
              </div>

              {/* Solution 1: Casbin */}
              <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/70 p-6 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono uppercase text-cyan-300">
                      Capa 1 · Identidad &amp; Control de Aprobaciones (AUTH)
                    </span>
                    <h3 className="text-xl font-extrabold text-white mt-0.5">
                      Casbin Authorization Engine
                    </h3>
                    <p className="text-xs font-mono text-slate-400">
                      GitHub: casbin/casbin · Go / Python / Node.js · ACL / RBAC / ABAC · Trigger: Enforce Permission Check
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-mono">
                    <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-500/35 text-cyan-300">
                      Apache-2.0
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-emerald-300">
                      Health: 94.8%
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-slate-300">
                      RRF: 0.0143 (Cos: 0.95)
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-sm">
                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-emerald-300 text-xs uppercase font-mono">Características Clave</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                      <li>Motor de autorización de altísima velocidad con modelos <strong>RBAC, ABAC y jerarquía de roles</strong>.</li>
                      <li>Políticas declarativas auditables guardadas directamente en PostgreSQL.</li>
                      <li>Evaluación en microsegundos en cada llamada API antes de tocar datos o emitir documentos.</li>
                      <li>Soporta umbrales por monto (ej.: pagos &gt; \$10M COP requieren doble aprobación).</li>
                    </ul>
                  </div>

                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-cyan-300 text-xs uppercase font-mono">¿Cómo se usa en finanzas?</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Materializa técnicamente el <strong>Candado 2</strong>: a los 12 agentes IA se les asigna un rol{" "}
                      <code>agent_preparer</code> que únicamente puede leer exportaciones y crear borradores en estado{" "}
                      <em>Pendiente de OK</em>. Ninguna acción de liberación de pago, envío de cobro o cierre fiscal
                      pasa el filtro <code>Enforce Permission Check</code> sin la sesión autenticada de Gerencia o CFO.
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-amber-300 text-xs uppercase font-mono">¿Cuánto cuesta usarlo?</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      <li>
                        <strong className="text-emerald-300">Licencia: $0 USD</strong> (Apache-2.0, sin cuotas por
                        usuario ni por verificación de permisos).
                      </li>
                      <li>
                        <strong className="text-white">Ejecución local: $0 USD</strong> embebido directamente en el
                        backend financiero.
                      </li>
                      <li className="text-amber-300 font-semibold pt-1">
                        Ahorro vs. motores IAM/FGAC SaaS (Auth0 FGA / Permit.io): $150–$400 USD/mes ($1,800–$4,800/año).
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Solution 2: PostgreSQL */}
              <div className="rounded-2xl border border-emerald-500/30 bg-slate-900/70 p-6 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono uppercase text-emerald-300">
                      Capa 2 · Base de Datos Transaccional &amp; Búsqueda Documental (DBS)
                    </span>
                    <h3 className="text-xl font-extrabold text-white mt-0.5">
                      PostgreSQL Relational Core
                    </h3>
                    <p className="text-xs font-mono text-slate-400">
                      GitHub: postgres/postgres · ACID / MVCC / pgvector · Trigger: Write-Ahead Log (WAL) Replication
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-mono">
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-300">
                      PostgreSQL License
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-cyan-300">
                      Health: 99.0%
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-slate-300">
                      RRF: 0.0139 (Cos: 0.95)
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-sm">
                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-emerald-300 text-xs uppercase font-mono">Características Clave</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                      <li>Estándar mundial en integridad <strong>ACID</strong> y concurrencia sin bloqueos (MVCC).</li>
                      <li>Extensión <strong>pgvector</strong> para búsqueda semántica sobre contratos, facturas y notas.</li>
                      <li><strong>Write-Ahead Log (WAL)</strong> para recuperación punto-en-el-tiempo sin perder datos.</li>
                      <li>Restricciones estrictas de esquema (<code>UNIQUE</code>, <code>CHECK</code>, tipos decimales exactos <code>NUMERIC</code> sin errores de redondeo).</li>
                    </ul>
                  </div>

                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-cyan-300 text-xs uppercase font-mono">¿Cómo se usa en finanzas?</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Almacena en tablas auditables todas las facturas leídas, extractos bancarios exportados, nómina
                      para cálculo del coste laboral, presupuestos por centro de costo y suscripciones recurrentes.
                      Impide matemáticamente el registro de facturas duplicadas y garantiza el <strong>Candado 1</strong>{" "}
                      exponiendo explícitamente cualquier dato ausente como <code>SIN DATO</code>.
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-amber-300 text-xs uppercase font-mono">¿Cuánto cuesta usarlo?</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      <li>
                        <strong className="text-emerald-300">Licencia: $0 USD</strong> (PostgreSQL License, sin límites
                        de tamaño, núcleos ni conexiones).
                      </li>
                      <li>
                        <strong className="text-white">Operación local: $0 USD/mes</strong> corriendo en los discos NVMe
                        Enterprise del servidor propio.
                      </li>
                      <li className="text-amber-300 font-semibold pt-1">
                        Ahorro vs. bases gestionadas Cloud (AWS RDS / Azure PG + Vector DB): $200–$450 USD/mes.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Solution 3: Blnk */}
              <div className="rounded-2xl border border-amber-500/30 bg-slate-900/70 p-6 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono uppercase text-amber-300">
                      Capa 3 · Libro Contable de Doble Partida &amp; Conciliación (PAYMENTS)
                    </span>
                    <h3 className="text-xl font-extrabold text-white mt-0.5">
                      Blnk Financial Ledger Core
                    </h3>
                    <p className="text-xs font-mono text-slate-400">
                      GitHub: blnkfinance/blnk · Go / PostgreSQL / Redis · Trigger: Double-Entry Transaction Commit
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
                      RRF: 0.0325 (#2 Léxico · Cos: 1.0)
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-sm">
                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-emerald-300 text-xs uppercase font-mono">Características Clave</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                      <li>Motor contable <strong>de doble partida inmutable</strong> (débito = crédito exacto).</li>
                      <li>Módulo nativo de <strong>conciliación automática</strong> entre fuentes internas y extractos bancarios.</li>
                      <li>Idempotencia estricta: imposible contabilizar dos veces la misma factura o transferencia.</li>
                      <li>Soporte para cuentas por cobrar, cuentas por pagar, estados <em>inflight</em> (borrador) y metadatos fiscales.</li>
                    </ul>
                  </div>

                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-cyan-300 text-xs uppercase font-mono">¿Cómo se usa en finanzas?</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Es el núcleo de los equipos <em>Conciliador, Cobrador, Pagador, Tesorero y Fiscal</em>: cruza
                      facturas contra los extractos exportados del banco en modo solo lectura, mantiene en estado{" "}
                      <code>inflight</code> los pagos a 30 días hasta que gerencia dé el OK, alimenta la proyección de
                      caja a 90 días en semáforo y acumula con exactitud el IVA generado y descontable del trimestre.
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-amber-300 text-xs uppercase font-mono">¿Cuánto cuesta usarlo?</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      <li>
                        <strong className="text-emerald-300">Core Open Source: $0 USD</strong> (Apache-2.0, sin cobros
                        por volumen de transacciones ni asientos).
                      </li>
                      <li>
                        <strong className="text-slate-200">Transparencia:</strong> Existe una nube comercial opcional (
                        <em>Blnk Cloud</em>), pero el despliegue auto-hospedado en Docker es 100% gratuito y completo.
                      </li>
                      <li className="text-amber-300 font-semibold pt-1">
                        Ahorro vs. plataformas de tesorería y conciliación SaaS: $250–$600 USD/mes ($3,000–$7,200/año).
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Solution 4: Presenton */}
              <div className="rounded-2xl border border-purple-500/30 bg-slate-900/70 p-6 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono uppercase text-purple-300">
                      Capa 4 · Reportería Ejecutiva Automatizada con IA (AI)
                    </span>
                    <h3 className="text-xl font-extrabold text-white mt-0.5">
                      Presenton AI Slide Builder
                    </h3>
                    <p className="text-xs font-mono text-slate-400">
                      GitHub: presenton/presenton · Python / Next.js / Docker · Trigger: Markdown Presentation Compile
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-mono">
                    <span className="px-2.5 py-1 rounded-lg bg-purple-500/15 border border-purple-500/35 text-purple-300">
                      Apache-2.0
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-emerald-300">
                      Health: 93.9%
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-slate-300">
                      RRF: 0.0308 (#7 Léxico · Cos: 0.91)
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-sm">
                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-emerald-300 text-xs uppercase font-mono">Características Clave</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                      <li>Genera presentaciones editables en <strong>PowerPoint (.PPTX) y PDF</strong> vía API o interfaz web.</li>
                      <li>Soporta <strong>plantillas corporativas propias</strong> y gráficas estructuradas con datos reales.</li>
                      <li>Funciona con <strong>Ollama local</strong> (100% privado, sin enviar estados financieros a la nube).</li>
                      <li>Alternativa libre a Gamma ($12/usuario/mes) sin créditos ni límites mensuales.</li>
                    </ul>
                  </div>

                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-cyan-300 text-xs uppercase font-mono">¿Cómo se usa en finanzas?</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Cada viernes o cierre de mes, el agente <em>Director Financiero</em> toma las cifras auditadas de
                      PostgreSQL y Blnk (caja actual, margen, cobros/pagos a 30 días, previsión a 90 días, IVA,
                      rentabilidad por cliente y alertas del <em>Vigía</em>) y dispara la API de Presenton para producir
                      en segundos el informe ejecutivo <code>.PPTX/.PDF</code> listo para la junta directiva.
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-2">
                    <h4 className="font-bold text-amber-300 text-xs uppercase font-mono">¿Cuánto cuesta usarlo?</h4>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      <li>
                        <strong className="text-emerald-300">Software: $0 USD</strong> (Apache-2.0, presentaciones
                        ilimitadas sin marcas de agua).
                      </li>
                      <li>
                        <strong className="text-white">Con Ollama local: $0 USD/reporte.</strong> Si se opta por API
                        externa privada (ej. Claude/OpenAI Zero-Data-Retention), el costo en tokens es mínimo (~$15–$40
                        USD/mes para toda la empresa).
                      </li>
                      <li className="text-amber-300 font-semibold pt-1">
                        Ahorro vs. Gamma + herramientas BI/reporting SaaS: $120–$300 USD/mes ($1,440–$3,600/año).
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Architectural Transparency Note */}
              <div className="rounded-2xl border border-sky-500/30 bg-sky-950/20 p-5 space-y-2">
                <h4 className="text-sm font-bold text-sky-300">
                  ⚙️ Nota de Integración: Motor de Extracción PDF y Ejecución de los 12 Agentes
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Sobre estas 4 columnas vertebrales (<strong>Casbin + PostgreSQL + Blnk + Presenton</strong>), los 12
                  agentes financieros se ejecutan como flujos Python livianos en Docker conectados a{" "}
                  <strong>Ollama local</strong> (o API empresarial con política cero retención) y un extractor
                  open-source de facturas PDF/Excel (como <strong>Docling</strong>, también MIT/Apache-2.0 en el
                  catálogo de OSS Atlas). Al separar el cálculo contable (Blnk/PostgreSQL) del modelo de lenguaje, las
                  sumas, retenciones y proyecciones <strong>nunca dependen de aritmética probabilística de un LLM</strong>.
                </p>
              </div>

              {/* Software Cost Comparison Table */}
              <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/80">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-900 border-b border-slate-800 text-slate-300 font-mono text-[11px] uppercase">
                      <th className="p-3.5">Capa &amp; Herramienta</th>
                      <th className="p-3.5">Licencia</th>
                      <th className="p-3.5">Costo Auto-Hospedado</th>
                      <th className="p-3.5">Equivalente SaaS (PYME 10–100)</th>
                      <th className="p-3.5">Ahorro Anual</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 text-slate-300">
                    <tr>
                      <td className="p-3.5 font-semibold text-white">Casbin Authorization Engine</td>
                      <td className="p-3.5 font-mono text-cyan-300">Apache-2.0</td>
                      <td className="p-3.5 text-emerald-300 font-bold">$0 / mes</td>
                      <td className="p-3.5">IAM / RBAC Gestionado: ~$150 / mes</td>
                      <td className="p-3.5 font-mono text-cyan-300">$1,800 USD</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-white">PostgreSQL Core + pgvector</td>
                      <td className="p-3.5 font-mono text-emerald-300">PostgreSQL</td>
                      <td className="p-3.5 text-emerald-300 font-bold">$0 / mes</td>
                      <td className="p-3.5">Cloud DB + Vector Store: ~$220 / mes</td>
                      <td className="p-3.5 font-mono text-cyan-300">$2,640 USD</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-white">Blnk Financial Ledger Core</td>
                      <td className="p-3.5 font-mono text-amber-300">Apache-2.0</td>
                      <td className="p-3.5 text-emerald-300 font-bold">$0 / mes</td>
                      <td className="p-3.5">Tesorería &amp; Conciliación SaaS: ~$350 / mes</td>
                      <td className="p-3.5 font-mono text-cyan-300">$4,200 USD</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-white">Presenton AI + Agentes Local</td>
                      <td className="p-3.5 font-mono text-purple-300">Apache-2.0</td>
                      <td className="p-3.5 text-emerald-300 font-bold">$0 / mes</td>
                      <td className="p-3.5">Gamma + BI / IA Financiera: ~$240 / mes</td>
                      <td className="p-3.5 font-mono text-cyan-300">$2,880 USD</td>
                    </tr>
                    <tr className="bg-emerald-950/30 font-bold">
                      <td className="p-3.5 text-white" colSpan={2}>
                        TOTAL SOFTWARE (SIN LÍMITE DE USUARIOS)
                      </td>
                      <td className="p-3.5 text-emerald-300">$0 USD / mes</td>
                      <td className="p-3.5 text-rose-300">~$960 USD / mes</td>
                      <td className="p-3.5 font-mono text-emerald-300">+$11,520 USD / año</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-400">
                * Nota: El modelo base conservador de OSS Atlas (~$540 USD/mes nube equivalente) refleja solo la
                infraestructura cloud equivalente mínima; al incluir suscripciones SaaS de tesorería, IA y reportería
                para varios usuarios financieros, el ahorro anual supera los $11,000 USD.
              </p>
            </section>

            {/* SECTION 4: HARDWARE CAPA 0 */}
            <section id="hardware" className="scroll-mt-28 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-amber-300">
                  Sección 04 · Capa 0: Hardware Físico On-Premise
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Hardware recomendado y necesidades físicas de instalación en oficina
                </h2>
              </div>

              <p className="text-slate-300">
                Debido a la combinación crítica de base de datos relacional transaccional (PostgreSQL), libro contable
                de doble partida (Blnk) y motor de autorizaciones (Casbin), OSS Atlas recomendó el{" "}
                <strong className="text-amber-300">
                  Nivel 2: Servidor Torre PYME (DDR5 ECC Enterprise Tower — ~$1,950 USD)
                </strong>
                , con referentes corporativos como <strong>Dell PowerEdge T160 / T360</strong> o{" "}
                <strong>Lenovo ThinkSystem ST50 V3</strong>.
              </p>

              {/* Specs Grid */}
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
                    <p className="font-mono text-slate-400 uppercase text-[10px]">CPU Server Grade</p>
                    <p className="text-white font-bold mt-1">Intel Xeon E-2400 / Xeon 6300 / AMD EPYC 4004-4005</p>
                    <p className="text-slate-400 mt-0.5">8C/16T a 16C/32T diseñado para operar 24/7 sin degradación</p>
                  </div>
                  <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
                    <p className="font-mono text-slate-400 uppercase text-[10px]">Memoria DDR5 ECC</p>
                    <p className="text-white font-bold mt-1">64 GB – 128 GB DDR5 ECC Unbuffered</p>
                    <p className="text-slate-400 mt-0.5">Erradica corrupción silenciosa en balances, IVA y libros Blnk</p>
                  </div>
                  <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
                    <p className="font-mono text-slate-400 uppercase text-[10px]">Almacenamiento RAID 1/10</p>
                    <p className="text-white font-bold mt-1">2× 2 TB NVMe Enterprise + 2× 4 TB SATA/SAS</p>
                    <p className="text-slate-400 mt-0.5">Redundancia física: tolera fallo de disco sin perder facturas</p>
                  </div>
                  <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
                    <p className="font-mono text-slate-400 uppercase text-[10px]">Red &amp; Gestión Remota</p>
                    <p className="text-white font-bold mt-1">Dual 1 GbE / 2.5 GbE + iDRAC / XCC2 / IPMI</p>
                    <p className="text-slate-400 mt-0.5">Soporte y mantenimiento remoto sin visitas físicas costosas</p>
                  </div>
                  <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
                    <p className="font-mono text-slate-400 uppercase text-[10px]">Chasis &amp; Ruido</p>
                    <p className="text-white font-bold mt-1">Torre Compacta Silenciosa (17L · 25–32 dB)</p>
                    <p className="text-slate-400 mt-0.5">Apta para oficina administrativa sin construir cuarto frío</p>
                  </div>
                  <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
                    <p className="font-mono text-slate-400 uppercase text-[10px]">Expansión PCIe</p>
                    <p className="text-white font-bold mt-1">PCIe Gen 5 / Gen 4 + 3–4 bahías 3.5&quot;</p>
                    <p className="text-slate-400 mt-0.5">Permite añadir GPU dedicada futura si escala la IA en vivo</p>
                  </div>
                </div>
              </div>

              {/* Office Cutaway Image */}
              <figure className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-xl">
                <Image
                  src="/blog/images/office-finance-server.jpg"
                  alt="Instalación física del servidor Torre PYME y UPS en la oficina financiera de una PYME colombiana"
                  width={1280}
                  height={720}
                  className="w-full h-auto"
                />
                <figcaption className="px-4 py-3 text-xs text-slate-400 border-t border-slate-800/80">
                  Instalación real en una PYME de 10 a 100 empleados: la torre silenciosa y su UPS residen en un
                  gabinete ventilado con llave, sirviendo en paralelo a gerencia, contabilidad, tesorería y al contador
                  externo por VPN cifrada.
                </figcaption>
              </figure>

              {/* Diagram 4: Physical Topology */}
              <FinancePhysicalTopologyDiagram />

              {/* Physical Checklist */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">
                  Necesidades físicas que debes considerar antes de instalarlo en Colombia
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
                    <h4 className="font-bold text-amber-300">1. Protección eléctrica y consumo mensual en COP</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Consume <strong>130W a 240W</strong> (operar 24/7 cuesta apenas{" "}
                      <strong>~$110,000 a $180,000 COP/mes</strong> en tarifa comercial colombiana, ~$25–$42 USD). Es
                      obligatorio conectarlo a un <strong>tomacorriente con polo a tierra</strong> mediante una{" "}
                      <strong>UPS de onda senoidal pura (1000VA–1500VA, ~$220 USD)</strong> con cable USB al servidor
                      para cerrar PostgreSQL/WAL limpiamente si hay cortes de luz.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
                    <h4 className="font-bold text-cyan-300">2. Espacio físico, ventilación y clima</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong>No exige cuarto de servidores ni aire de precisión.</strong> Ocupa el volumen de un
                      computador compacto (17L, aprox. 18 × 36 × 38 cm). Ubícalo elevado del suelo en un mueble o closet
                      con llave y rejillas de ventilación (15–20 cm libres atrás/adelante), entre{" "}
                      <strong>18 °C y 28 °C</strong> (en Bogotá/Medellín basta ventilación natural; en Cali o la Costa,
                      el A/C normal de la oficina).
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
                    <h4 className="font-bold text-emerald-300">3. Red cableada Cat6 y acceso seguro para gestoría</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Conéctalo por <strong>cable Ethernet Cat6 directo al switch Gigabit</strong> (nunca por Wi-Fi),
                      aislando el puerto <code>iDRAC/IPMI</code> para soporte técnico. Si tu contador externo, revisor
                      fiscal o gerente trabaja remoto, habilita un <strong>túnel VPN WireGuard / Tailscale</strong>{" "}
                      cifrado sin exponer el servidor a internet público. Fibra recomendada: 100–300 Mbps.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
                    <h4 className="font-bold text-rose-300">4. Seguridad física, cifrado y Respaldo 3-2-1</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Al tratarse de información financiera y nómina, activa <strong>cifrado de disco LUKS</strong> y
                      acceso físico restringido. El <strong>RAID 1/10</strong> te salva si falla un disco duro, pero
                      complétalo con la regla <strong>3-2-1</strong>: respaldo nocturno cifrado AES-256 (<em>Restic</em>)
                      a disco externo rotativo y una copia cifrada fuera de la sede (S3 cifrado de ~$5–$10 USD/mes).
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 5: MULTI-USER CONCURRENCY */}
            <section id="concurrencia" className="scroll-mt-28 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                  Sección 05 · Capacidad Real Multiusuario en PYMEs
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  ¿Es solo para una persona o cuántos usuarios pueden usarlo en paralelo?
                </h2>
              </div>

              <div className="rounded-2xl border border-emerald-500/35 bg-emerald-950/20 p-5 sm:p-6">
                <p className="text-base sm:text-lg font-bold text-white">
                  Respuesta directa: <span className="text-emerald-300">NO es uso particular.</span> Es un servidor
                  corporativo multiusuario diseñado para todo el equipo financiero y gerencial en paralelo.
                </p>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  En una PYME de 10 a 100 empleados, normalmente entre <strong>3 y 12 personas</strong> interactúan con
                  la información financiera (Gerente General, CFO, Contabilidad, Auxiliares de Facturación, Tesorería,
                  Talento Humano y el Revisor Fiscal externo). Todos entran en simultáneo desde sus portátiles actuales
                  vía navegador web, cada uno viendo únicamente lo que su rol de <strong>Casbin</strong> le autoriza.
                </p>
              </div>

              <p className="text-slate-300">
                Además, este caso financiero tiene una ventaja enorme de eficiencia: el trabajo pesado de los{" "}
                <strong className="text-white">12 agentes</strong> (leer facturas del día, conciliar extractos, recalcular
                caja a 90 días y preparar borradores) se ejecuta en{" "}
                <strong className="text-cyan-300">procesamiento programado nocturno o por lotes</strong>. Así, cuando el
                equipo llega a las 8:00 a. m., los resultados ya están precalculados en PostgreSQL y Blnk para responder
                en milisegundos a decenas de usuarios en paralelo.
              </p>

              {/* Concurrency Table */}
              <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/80">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-900 border-b border-slate-800 text-slate-300 font-mono text-[11px] uppercase">
                      <th className="p-3.5">Escenario de Hardware</th>
                      <th className="p-3.5">Inversión Est.</th>
                      <th className="p-3.5">PYME Ideal</th>
                      <th className="p-3.5">Usuarios Simultáneos (Web / Blnk / OK)</th>
                      <th className="p-3.5">Capacidad de Agentes IA &amp; Presenton</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 text-slate-300">
                    <tr className="bg-cyan-950/20">
                      <td className="p-3.5">
                        <strong className="text-cyan-300">A. Torre PYME Base (Solo CPU)</strong>
                        <p className="text-[11px] text-slate-400">Xeon E-2400 / EPYC + 64–128 GB DDR5 ECC</p>
                      </td>
                      <td className="p-3.5 font-mono text-white font-bold">$1,950 USD</td>
                      <td className="p-3.5 font-semibold text-white">10 a 45 empleados (3–8 usuarios fin.)</td>
                      <td className="p-3.5 text-emerald-300 font-semibold">30 a 50+ usuarios en paralelo</td>
                      <td className="p-3.5">
                        <strong>12 agentes en lote nocturno</strong> + 1–2 consultas IA o generación de slides Presenton
                        en vivo simultáneas (~15–35 s).
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5">
                        <strong className="text-emerald-300">B. Torre PYME + GPU PCIe (Escalado)</strong>
                        <p className="text-[11px] text-slate-400">Misma torre + GPU 16–24 GB VRAM (ej. RTX 4060 Ti 16GB / RTX 4000 Ada)</p>
                      </td>
                      <td className="p-3.5 font-mono text-white font-bold">~$2,550–$3,050 USD</td>
                      <td className="p-3.5 font-semibold text-white">45 a 100 empleados (8–15 usuarios fin.)</td>
                      <td className="p-3.5 text-emerald-300 font-semibold">60+ usuarios en paralelo</td>
                      <td className="p-3.5">
                        <strong>4 a 8 consultas conversacionales o slides en paralelo</strong> en ~3–6 seg + OCR masivo
                        de cientos de facturas PDF en minutos.
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5">
                        <strong className="text-amber-300">C. Nivel 4: AI Inference Workstation</strong>
                        <p className="text-[11px] text-slate-400">GPU 32 GB GDDR7 / 128 GB Memoria Unificada</p>
                      </td>
                      <td className="p-3.5 font-mono text-white font-bold">$4,250 USD</td>
                      <td className="p-3.5 font-semibold text-white">Grupos empresariales / Multi-sociedad</td>
                      <td className="p-3.5 text-emerald-300 font-semibold">100+ usuarios en paralelo</td>
                      <td className="p-3.5">
                        <strong>10–15+ agentes simultáneos en tiempo real</strong> con modelos de 32B–70B para finanzas,
                        compras y ventas sobre el mismo equipo.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-4 text-xs sm:text-sm text-slate-300">
                <strong className="text-amber-300">Por qué esta arquitectura es ideal para arrancar sin riesgo:</strong>{" "}
                Empieza con la <strong className="text-white">Torre PYME base ($1,950 USD)</strong> corriendo los 12
                agentes en horario programado (02:00 a. m. y mediodía) y atendiendo a todo tu equipo financiero al
                instante. Si la empresa crece hacia los 100 empleados y necesita consultas IA simultáneas en tiempo real,
                añades una GPU en la ranura PCIe disponible sin botar el servidor.
              </div>
            </section>

            {/* SECTION 6: ROI & ROADMAP */}
            <section id="roi-adopcion" className="scroll-mt-28 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                  Sección 06 · Retorno de Inversión y Plan de Adopción
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  ROI comprobado en 3.6 meses y hoja de ruta en 4 semanas
                </h2>
              </div>

              <FinanceRoiComparisonDiagram />

              <p className="text-slate-300">
                Con un ahorro conservador de <strong className="text-emerald-300">+$4,530 USD en el primer año</strong>{" "}
                (y más de <strong className="text-cyan-300">$9,900 USD a 24 meses</strong>), el verdadero retorno en una
                PYME es aún mayor: al liberar entre <strong>40 y 80 horas mensuales de digitación manual</strong>, detectar
                suscripciones ociosas con el <em>Auditor del Gasto</em> y anticipar tensiones de liquidez con 90 días de
                antelación, el sistema suele pagarse solo incluso antes del tercer mes.
              </p>

              {/* 4-Week Roadmap */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    week: "SEMANA 1",
                    title: "Capa 0, PostgreSQL y Casbin",
                    color: "border-amber-500/40 text-amber-300",
                    items: [
                      "Instalación Torre PYME + UPS senoidal + RAID 1/10",
                      "Despliegue Docker: PostgreSQL 16 + esquema anti-duplicados",
                      "Definición de roles RBAC en Casbin (Lectura vs. OK)",
                    ],
                  },
                  {
                    week: "SEMANA 2",
                    title: "Ingesta & Blnk Ledger",
                    color: "border-cyan-500/40 text-cyan-300",
                    items: [
                      "Pipelines de lectura PDF/XML DIAN y extractos CSV",
                      "Activación de Blnk doble partida y conciliación bancaria",
                      "Validación estricta de regla SIN DATO en campos vacíos",
                    ],
                  },
                  {
                    week: "SEMANA 3",
                    title: "Los 12 Agentes & Presenton",
                    color: "border-purple-500/40 text-purple-300",
                    items: [
                      "Configuración de los 4 equipos (Caja 90d, IVA, Margen)",
                      "Tablero único 'Lo que espera tu OK' para Gerencia",
                      "Plantilla corporativa en Presenton (.PPTX y .PDF)",
                    ],
                  },
                  {
                    week: "SEMANA 4",
                    title: "Paralelo & Producción",
                    color: "border-emerald-500/40 text-emerald-300",
                    items: [
                      "Corrida en paralelo contra el cierre real del mes anterior",
                      "Prueba de acceso VPN para contador/revisoría fiscal",
                      "Verificación de backup 3-2-1 y rutina diaria de 5 min",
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

              {/* Final CTA */}
              <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-slate-900 via-slate-950 to-amber-950/20 p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-amber-300">
                    Siguiente Paso · Documento Ejecutivo Listo para Gerencia
                  </span>
                  <h3 className="text-2xl font-extrabold text-white">
                    Descarga esta arquitectura en PDF o revisa el hardware recomendado
                  </h3>
                  <p className="text-sm text-slate-300 max-w-3xl">
                    Descarga la versión ejecutiva completa en PDF —con ilustraciones, los 4 diagramas, el desglose de
                    los 12 agentes, la comparativa de costos, el checklist de instalación física y la tabla de
                    concurrencia— lista para entregar a tu cliente o comité directivo en Colombia.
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
                    href="/blog"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 font-semibold text-sm transition-all"
                  >
                    <span>📰 Ver Todos los Artículos del Blog</span>
                  </Link>
                </div>

                <p className="text-[11px] text-slate-400 pt-2 border-t border-slate-800/80">
                  Transparencia OSS Atlas: Todo el software recomendado es 100% Open Source (Apache-2.0 / PostgreSQL)
                  sin paywalls. Como afiliado de Amazon Associates (ID <code className="text-slate-300">iotdico-20</code>),
                  OSS Atlas puede recibir una comisión por compras elegibles de hardware físico sin costo adicional para
                  el cliente.
                </p>
              </div>
            </section>
          </article>
        </div>
      </main>
    </div>
  );
}
