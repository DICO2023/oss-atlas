import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import puppeteer from "puppeteer-core";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendDir = path.resolve(__dirname, "..");

const CHROME_CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];

function findBrowserExecutable() {
  for (const p of CHROME_CANDIDATES) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error("No Chromium/Chrome/Edge executable found on this machine.");
}

function toDataUri(relPath) {
  const fullPath = path.join(frontendDir, relPath);
  const buf = fs.readFileSync(fullPath);
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

async function generatePdf() {
  const heroImg = toDataUri("public/blog/images/hero-finance-ai-colombia.jpg");
  const workflowImg = toDataUri("public/blog/images/workflow-finance-12-agents.jpg");
  const officeImg = toDataUri("public/blog/images/office-finance-server.jpg");

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>OSS Atlas · Artículo #02 — Departamento Financiero IA 100% Open Source para PYMEs en Colombia</title>
  <style>
    @page {
      size: A4;
      margin: 16mm 14mm 18mm 14mm;
    }
    @page :first {
      margin: 0;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0;
      font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
      color: #1e293b;
      background: #ffffff;
      font-size: 9.8pt;
      line-height: 1.5;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    /* COVER PAGE */
    .cover {
      width: 210mm;
      height: 297mm;
      background: linear-gradient(160deg, #020617 0%, #0b162c 55%, #171226 100%);
      color: #f8fafc;
      padding: 18mm 16mm 16mm 16mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      page-break-after: always;
      position: relative;
      overflow: hidden;
    }
    .cover-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(251, 191, 36, 0.3);
      padding-bottom: 10px;
    }
    .brand-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-weight: 800;
      font-size: 14pt;
      color: #ffffff;
    }
    .brand-badge {
      font-family: Consolas, monospace;
      font-size: 8.5pt;
      padding: 3px 9px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.18);
      border: 1px solid rgba(52, 211, 153, 0.45);
      color: #6ee7b7;
    }
    .issue-tag {
      font-family: Consolas, monospace;
      font-size: 8.5pt;
      color: #fbbf24;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }
    .cover-hero-img {
      width: 100%;
      height: 82mm;
      object-fit: cover;
      border-radius: 14px;
      border: 1px solid rgba(251, 191, 36, 0.35);
      margin: 8mm 0 6mm 0;
    }
    .cover-kicker {
      font-family: Consolas, monospace;
      font-size: 8.5pt;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #fbbf24;
      margin-bottom: 6px;
    }
    .cover h1 {
      margin: 0 0 10px 0;
      font-size: 21.5pt;
      line-height: 1.15;
      font-weight: 800;
      color: #ffffff;
    }
    .cover-subtitle {
      font-size: 10.6pt;
      line-height: 1.48;
      color: #cbd5e1;
      margin: 0 0 14px 0;
    }
    .cover-kpis {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 9px;
      margin-top: 8px;
    }
    .kpi-card {
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid rgba(51, 65, 85, 0.9);
      border-radius: 10px;
      padding: 10px;
    }
    .kpi-label {
      font-family: Consolas, monospace;
      font-size: 7.2pt;
      text-transform: uppercase;
      color: #94a3b8;
    }
    .kpi-value {
      font-size: 14pt;
      font-weight: 800;
      margin: 3px 0 2px 0;
    }
    .kpi-sub {
      font-size: 7.5pt;
      color: #94a3b8;
      line-height: 1.25;
    }
    .c-emerald { color: #34d399; }
    .c-cyan { color: #22d3ee; }
    .c-amber { color: #fbbf24; }
    .c-purple { color: #c084fc; }

    .cover-footer {
      border-top: 1px solid rgba(148, 163, 184, 0.25);
      padding-top: 10px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      font-size: 8.5pt;
      color: #94a3b8;
    }
    .cover-footer strong { color: #f8fafc; }

    /* INNER PAGES */
    h2 {
      font-size: 14.2pt;
      color: #0f172a;
      margin: 0 0 8px 0;
      padding-bottom: 5px;
      border-bottom: 2px solid #d97706;
      line-height: 1.22;
      page-break-after: avoid;
    }
    .sec-kicker {
      font-family: Consolas, monospace;
      font-size: 8pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #b45309;
      margin-bottom: 2px;
      page-break-after: avoid;
    }
    h3 {
      font-size: 11pt;
      color: #0f172a;
      margin: 10px 0 5px 0;
      page-break-after: avoid;
    }
    p { margin: 0 0 8px 0; text-align: justify; }

    .quote-box {
      background: #fffbeb;
      border-left: 4px solid #d97706;
      border-radius: 0 10px 10px 0;
      padding: 10px 13px;
      margin: 8px 0 11px 0;
      break-inside: avoid;
    }
    .quote-title {
      font-family: Consolas, monospace;
      font-size: 7.8pt;
      font-weight: 700;
      color: #92400e;
      text-transform: uppercase;
      margin-bottom: 4px;
    }
    .quote-text {
      font-style: italic;
      color: #0f172a;
      font-size: 9.4pt;
      margin: 0;
      text-align: left;
    }

    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; margin: 8px 0 11px 0; }
    .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; margin: 8px 0 11px 0; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin: 8px 0 11px 0; }
    .card {
      border: 1px solid #cbd5e1;
      border-radius: 9px;
      padding: 9px 10px;
      background: #f8fafc;
      break-inside: avoid;
    }
    .card-title { font-weight: 700; font-size: 9.3pt; color: #0f172a; margin-bottom: 3px; }
    .card p { font-size: 8.6pt; line-height: 1.4; color: #334155; text-align: left; margin: 0; }

    .tool-card {
      border: 1px solid #cbd5e1;
      border-top: 3.5px solid #0891b2;
      border-radius: 10px;
      padding: 10px 11px;
      margin-bottom: 10px;
      background: #ffffff;
      break-inside: avoid;
    }
    .tool-card.cyan { border-top-color: #0284c7; }
    .tool-card.emerald { border-top-color: #059669; }
    .tool-card.amber { border-top-color: #d97706; }
    .tool-card.purple { border-top-color: #7c3aed; }

    .tool-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 8px;
      margin-bottom: 7px;
      padding-bottom: 5px;
      border-bottom: 1px solid #e2e8f0;
    }
    .tool-name { font-size: 11.2pt; font-weight: 800; color: #0f172a; }
    .tool-meta { font-family: Consolas, monospace; font-size: 7.7pt; color: #475569; margin-top: 2px; }
    .pill {
      display: inline-block;
      font-family: Consolas, monospace;
      font-size: 7.4pt;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 6px;
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      color: #0f172a;
      margin-left: 4px;
    }
    .pill.green { background: #ecfdf5; border-color: #6ee7b7; color: #065f46; }
    .pill.amber { background: #fffbeb; border-color: #fcd34d; color: #92400e; }

    .figure-box {
      margin: 9px 0 11px 0;
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      overflow: hidden;
      background: #071124;
      break-inside: avoid;
    }
    .figure-box img { display: block; width: 100%; height: auto; max-height: 67mm; object-fit: cover; }
    .figure-cap {
      background: #f8fafc;
      color: #475569;
      font-size: 7.9pt;
      padding: 6px 10px;
      border-top: 1px solid #cbd5e1;
    }

    .svg-box {
      margin: 9px 0 11px 0;
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 8px;
      background: #071124;
      break-inside: avoid;
    }
    .svg-title {
      font-family: Consolas, monospace;
      font-size: 7.9pt;
      font-weight: 700;
      color: #fbbf24;
      margin: 0 0 5px 4px;
      text-transform: uppercase;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 8px 0 11px 0;
      font-size: 8.4pt;
      break-inside: avoid;
    }
    th {
      background: #0f172a;
      color: #f8fafc;
      font-family: Consolas, monospace;
      font-size: 7.6pt;
      text-transform: uppercase;
      text-align: left;
      padding: 6.5px 8px;
      border: 1px solid #0f172a;
    }
    td {
      padding: 6px 8px;
      border: 1px solid #cbd5e1;
      vertical-align: top;
      color: #1e293b;
    }
    tr:nth-child(even) td { background: #f8fafc; }
    tr.highlight td { background: #ecfdf5; font-weight: 700; color: #064e3b; }
    tr.cyan-hl td { background: #ecfeff; }

    .callout {
      border-radius: 9px;
      padding: 9px 12px;
      margin: 9px 0 11px 0;
      font-size: 8.9pt;
      break-inside: avoid;
    }
    .callout.emerald { background: #ecfdf5; border: 1px solid #6ee7b7; color: #064e3b; }
    .callout.amber { background: #fffbeb; border: 1px solid #fcd34d; color: #78350f; }
    .callout.sky { background: #f0f9ff; border: 1px solid #7dd3fc; color: #0c4a6e; }

    .page-break { page-break-before: always; }
    .small-note { font-size: 7.7pt; color: #64748b; margin-top: 4px; }
  </style>
</head>
<body>

  <!-- ==================== PORTADA ==================== -->
  <section class="cover">
    <div>
      <div class="cover-top">
        <div class="brand-pill">
          <span>OSS Atlas</span>
          <span class="brand-badge">v1.0 · 100% OPEN SOURCE</span>
        </div>
        <div class="issue-tag">Blog B2B · Caso de Estudio #02</div>
      </div>

      <img class="cover-hero-img" src="${heroImg}" alt="Departamento Financiero IA Open Source para PYMEs en Colombia" />

      <div class="cover-kicker">Fintech &amp; Billing PYME Colombia · 12 Agentes + 1 Director Financiero · Capa 0 On-Premise</div>
      <h1>Departamento Financiero con 12 Agentes de IA y Software 100% Open Source para PYMEs</h1>
      <p class="cover-subtitle">
        Cómo articular <strong>Casbin Authorization Engine</strong>, <strong>PostgreSQL Relational Core</strong>,
        <strong>Blnk Financial Ledger Core</strong> y <strong>Presenton AI Slide Builder</strong> sobre un
        <strong>Servidor Torre PYME DDR5 ECC</strong> para dejar de teclear facturas y montar el mismo Excel cada mes,
        entregando a gerencia una única lista consolidada: lo que espera tu OK.
      </p>

      <div class="cover-kpis">
        <div class="kpi-card">
          <div class="kpi-label">Licencias Software</div>
          <div class="kpi-value c-emerald">$0 USD</div>
          <div class="kpi-sub">Apache-2.0 &amp; PostgreSQL · Sin cuotas por usuario</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Hardware Capa 0</div>
          <div class="kpi-value c-cyan">$1,950 USD</div>
          <div class="kpi-sub">Torre PYME DDR5 ECC · Inversión única</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Equilibrio (ROI)</div>
          <div class="kpi-value c-amber">3.6 meses</div>
          <div class="kpi-sub">Ahorro Año 1: +$4,530 USD vs. Nube</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Salud del Stack</div>
          <div class="kpi-value c-purple">95.6%</div>
          <div class="kpi-sub">4 capas completas · 100% privado</div>
        </div>
      </div>
    </div>

    <div class="cover-footer">
      <div>
        <strong>Autoría:</strong> EdisonPEÑA (Iotdico) · <strong>Plataforma:</strong> https://ossatlas.iotdico.com<br/>
        Documento técnico-ejecutivo descargable para PYMEs de 10 a 100 personas en Colombia
      </div>
      <div style="text-align:right;">
        <strong>Fecha:</strong> 15 de diciembre de 2026<br/>
        <strong>Edición:</strong> Artículo #02 · Fintech B2B
      </div>
    </div>
  </section>

  <!-- ==================== SECCIÓN 1 ==================== -->
  <div class="sec-kicker">Sección 01 · El Reto Real en PYMEs de 10 a 100 Personas</div>
  <h2>1. Cambiar el trabajo de teclear facturas por el de decidir y aprobar</h2>

  <p>
    En empresas colombianas de 10 a 100 empleados, personas que conocen a fondo el negocio pierden horas cada semana
    tecleando facturas PDF/XML, revisando extractos bancarios uno a uno y montando el mismo Excel de cierre cada mes.
    Esta arquitectura 100% Open Source <strong>no sustituye a tu equipo ni a tu contador/gestoría</strong>: automatiza
    la preparación en servidor propio para que gerencia dedique <strong>5 minutos al día</strong> (lista única de lo que
    espera tu OK) y <strong>20 minutos a la semana</strong> (comité financiero automatizado).
  </p>

  <div class="quote-box">
    <div class="quote-title">Necesidad textual ingresada en el Arquitecto RAG de OSS Atlas</div>
    <p class="quote-text">
      “Necesito diseñar un departamento financiero asistido por agentes de IA auto-hospedado para una empresa PYME de 10
      a 100 personas, donde un agente Director Financiero coordina 12 agentes especializados en 4 equipos y entrega a
      gerencia una única lista consolidada de pendientes que esperan aprobación humana. Debe leer y extraer datos de
      facturas en PDF y hojas de cálculo sin duplicados, clasificar gastos y ejecutar conciliación bancaria automática
      contra extractos exportados en modo solo lectura (sin escribir en el ERP ni en el banco). También debe preparar
      borradores de cobro, programar pagos a 30 días, proyectar flujo de caja a 90 días con alertas tempranas, precalcular
      IVA trimestral, medir coste laboral y rentabilidad por cliente, y detectar suscripciones sin uso. Requiero base de
      datos transaccional y búsqueda documental con cero alucinaciones (si falta un dato debe marcar SIN DATO), libro
      contable auditable de doble partida, control de permisos por rol RBAC para que ninguna operación se pague ni emita
      sin el OK de una persona, y privacidad total en servidor propio.”
    </p>
  </div>

  <h3>Los 3 candados inquebrantables del modelo operativo</h3>
  <div class="grid-3">
    <div class="card" style="border-top:3px solid #e11d48;">
      <div class="card-title">Candado 1 · Cero Alucinaciones</div>
      <p>Lo que falta no se inventa: cualquier campo ausente en una factura o extracto sale explícitamente marcado como <strong>SIN DATO</strong> para revisión humana.</p>
    </div>
    <div class="card" style="border-top:3px solid #d97706;">
      <div class="card-title">Candado 2 · Decisión Humana</div>
      <p>Ningún agente paga, transfiere ni envía correos por su cuenta. Prepara borradores bajo control <strong>Casbin RBAC</strong> y una persona autorizada da el OK.</p>
    </div>
    <div class="card" style="border-top:3px solid #0284c7;">
      <div class="card-title">Candado 3 · Modo Solo Lectura</div>
      <p>No escribe en tu ERP ni toca el banco: lee únicamente los archivos exportados (PDF, XML DIAN, CSV/Excel), eliminando riesgo operativo.</p>
    </div>
  </div>

  <div class="callout emerald">
    <strong>Rutina real para la gerencia:</strong> El sistema corre en lote cada noche leyendo facturas y extractos.
    A las 8:00 a. m. entregas <strong>5 minutos diarios</strong> revisando una única bandeja (“Esperan tu OK”) y los
    lunes dedicas <strong>20 minutos</strong> al comité ejecutivo con la presentación ya compilada por Presenton.
  </div>

  <!-- ==================== SECCIÓN 2 ==================== -->
  <div class="page-break"></div>
  <div class="sec-kicker">Sección 02 · Modelo Multi-Agente y Arquitectura de 4 Capas</div>
  <h2>2. Los 12 agentes, los 4 equipos y la arquitectura de OSS Atlas</h2>

  <p>
    OSS Atlas clasificó la necesidad en <strong>Fintech &amp; Billing Empresarial B2B</strong> y emitió una arquitectura
    completa en sus 4 capas con un <strong>Health Score promedio de 95.6%</strong> y licencias 100% permisivas
    (Apache-2.0 y PostgreSQL): <strong>Casbin</strong> (Capa 1), <strong>PostgreSQL</strong> (Capa 2),
    <strong>Blnk Financial Ledger Core</strong> (Capa 3) y <strong>Presenton AI Slide Builder</strong> (Capa 4).
  </p>

  <div class="figure-box">
    <img src="${workflowImg}" alt="Flujo visual de los 4 equipos financieros y 3 candados" />
    <div class="figure-cap">
      <strong>Flujo de los 4 equipos financieros:</strong> 1) Ingesta y conciliación de facturas sin duplicados → 2)
      Tesorería y caja a 90 días → 3) Vigilancia fiscal, laboral y auditoría del gasto → 4) Tablero ejecutivo y
      presentaciones protegidos por los 3 candados.
    </div>
  </div>

  <!-- Diagram 1: 4 Layers End-to-End -->
  <div class="svg-box">
    <div class="svg-title">Diagrama 1 · Arquitectura Integral de Capas 0 a 4 (OSS Atlas · Health 95.6%)</div>
    <svg viewBox="0 0 980 448" style="width:100%; height:auto; display:block;">
      <rect x="0" y="0" width="980" height="448" rx="10" fill="#071124" />
      <rect x="18" y="14" width="944" height="56" rx="9" fill="#0f172a" stroke="#334155" stroke-dasharray="4 3" />
      <text x="34" y="32" fill="#94a3b8" font-size="9.8" font-family="Consolas,monospace" font-weight="700">INGESTA SOLO LECTURA (CANDADO 3) · NUNCA ESCRIBE EN EL ERP NI EN EL BANCO</text>
      <rect x="34" y="39" width="286" height="23" rx="6" fill="#1e293b" stroke="#38bdf8" />
      <text x="177" y="54" fill="#e2e8f0" font-size="10.2" text-anchor="middle" font-weight="600">Facturas PDF / XML DIAN + Hojas Excel</text>
      <rect x="340" y="39" width="298" height="23" rx="6" fill="#1e293b" stroke="#34d399" />
      <text x="489" y="54" fill="#e2e8f0" font-size="10.2" text-anchor="middle" font-weight="600">Extractos Bancarios Exportados (CSV/OFX)</text>
      <rect x="658" y="39" width="288" height="23" rx="6" fill="#1e293b" stroke="#fbbf24" />
      <text x="802" y="54" fill="#e2e8f0" font-size="10.2" text-anchor="middle" font-weight="600">Gerencia / CFO / Contabilidad (Decide OK)</text>

      <rect x="18" y="84" width="944" height="184" rx="10" fill="#0b1326" stroke="#1e3a5f" />
      <text x="34" y="103" fill="#22d3ee" font-size="9.8" font-family="Consolas,monospace" font-weight="700">CAPAS 1 A 4 · STACK OPEN SOURCE AUDITADO (APACHE-2.0 &amp; POSTGRESQL)</text>

      <rect x="34" y="116" width="208" height="136" rx="10" fill="#082f49" stroke="#22d3ee" stroke-width="1.5" />
      <text x="46" y="136" fill="#67e8f9" font-size="9.5" font-family="Consolas,monospace" font-weight="700">CAPA 1 · AUTH / RBAC</text>
      <text x="46" y="155" fill="#ffffff" font-size="13.5" font-weight="700">Casbin Engine</text>
      <text x="46" y="174" fill="#cbd5e1" font-size="10.3">• Candado humano obligatorio</text>
      <text x="46" y="190" fill="#cbd5e1" font-size="10.3">• Permisos RBAC/ABAC por rol</text>
      <text x="46" y="206" fill="#cbd5e1" font-size="10.3">• Agentes: solo borrador</text>
      <text x="46" y="236" fill="#67e8f9" font-size="9.3" font-family="Consolas,monospace">Health 94.8% · RRF 0.0143</text>

      <line x1="242" y1="184" x2="268" y2="184" stroke="#22d3ee" stroke-width="2.5" />
      <polygon points="268,179 276,184 268,189" fill="#22d3ee" />

      <rect x="276" y="116" width="208" height="136" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="1.5" />
      <text x="288" y="136" fill="#6ee7b7" font-size="9.5" font-family="Consolas,monospace" font-weight="700">CAPA 2 · DBS ACID</text>
      <text x="288" y="155" fill="#ffffff" font-size="13.5" font-weight="700">PostgreSQL Core</text>
      <text x="288" y="174" fill="#d1fae5" font-size="10.3">• Facturas sin duplicados</text>
      <text x="288" y="190" fill="#d1fae5" font-size="10.3">• Vacíos = SIN DATO (ACID)</text>
      <text x="288" y="206" fill="#d1fae5" font-size="10.3">• pgvector + réplica WAL</text>
      <text x="288" y="236" fill="#6ee7b7" font-size="9.3" font-family="Consolas,monospace">Health 99.0% · RRF 0.0139</text>

      <line x1="484" y1="184" x2="510" y2="184" stroke="#22d3ee" stroke-width="2.5" />
      <polygon points="510,179 518,184 510,189" fill="#22d3ee" />

      <rect x="518" y="116" width="208" height="136" rx="10" fill="#451a03" stroke="#f59e0b" stroke-width="1.5" />
      <text x="530" y="136" fill="#fcd34d" font-size="9.5" font-family="Consolas,monospace" font-weight="700">CAPA 3 · LEDGER B2B</text>
      <text x="530" y="155" fill="#ffffff" font-size="13.5" font-weight="700">Blnk Ledger Core</text>
      <text x="530" y="174" fill="#fef3c7" font-size="10.3">• Doble partida auditable</text>
      <text x="530" y="190" fill="#fef3c7" font-size="10.3">• Conciliación bancaria auto</text>
      <text x="530" y="206" fill="#fef3c7" font-size="10.3">• Caja 90d, pagos 30d e IVA</text>
      <text x="530" y="236" fill="#fcd34d" font-size="9.3" font-family="Consolas,monospace">Health 94.5% · RRF 0.0325</text>

      <line x1="726" y1="184" x2="752" y2="184" stroke="#f59e0b" stroke-width="2.5" />
      <polygon points="752,179 760,184 752,189" fill="#f59e0b" />

      <rect x="760" y="116" width="188" height="136" rx="10" fill="#3b0764" stroke="#c084fc" stroke-width="1.5" />
      <text x="772" y="136" fill="#d8b4fe" font-size="9.5" font-family="Consolas,monospace" font-weight="700">CAPA 4 · REPORTERÍA IA</text>
      <text x="772" y="155" fill="#ffffff" font-size="13.5" font-weight="700">Presenton Slides</text>
      <text x="772" y="174" fill="#f3e8ff" font-size="10.3">• Comités .PPTX y .PDF auto</text>
      <text x="772" y="190" fill="#f3e8ff" font-size="10.3">• Lista única “Esperan OK”</text>
      <text x="772" y="206" fill="#f3e8ff" font-size="10.3">• Plantillas corporativas</text>
      <text x="772" y="236" fill="#d8b4fe" font-size="9.3" font-family="Consolas,monospace">Health 93.9% · RRF 0.0308</text>

      <rect x="18" y="280" width="944" height="56" rx="9" fill="#0f172a" stroke="#334155" />
      <text x="34" y="299" fill="#38bdf8" font-size="9.8" font-family="Consolas,monospace" font-weight="700">CÉLULA DE ORQUESTACIÓN LOCAL · 1 DIRECTOR FINANCIERO + 12 AGENTES (DOCKER COMPOSE)</text>
      <text x="34" y="320" fill="#cbd5e1" font-size="10.6">Ollama Local + Extractor PDF/Excel (Docling/Python)   │   Redis (Colas Nocturnas)   │   Tablero Web “5 min/día · 20 min/semana”</text>

      <rect x="18" y="350" width="944" height="84" rx="10" fill="#172033" stroke="#f59e0b" stroke-width="1.5" />
      <text x="34" y="371" fill="#fbbf24" font-size="10.2" font-family="Consolas,monospace" font-weight="700">CAPA 0 · HARDWARE FÍSICO ON-PREMISE — SERVIDOR TORRE PYME ($1,950 USD · ROI 3.6 MESES)</text>
      <text x="34" y="394" fill="#ffffff" font-size="11.2" font-weight="600">Intel Xeon E-2400 / AMD EPYC 4004 · 64–128 GB DDR5 ECC · RAID 1/10 (2×2TB NVMe + 2×4TB SATA)</text>
      <text x="34" y="415" fill="#94a3b8" font-size="10.2">Chasis silencioso 17L (sin cuarto frío) · Dual GbE + iDRAC/IPMI remoto · Ranura PCIe Gen 5/4 para GPU opcional · UPS Senoidal Pura</text>
    </svg>
  </div>

  <!-- PAGE BREAK FOR DIAGRAM 2 + MATRIX -->
  <div class="page-break"></div>

  <h3>Organigrama funcional: 1 Director Financiero, 4 equipos y 12 agentes</h3>
  <p>
    Cada equipo tiene un mandato delimitado y entrega sus resultados auditados a PostgreSQL y Blnk. El agente
    <strong>Director Financiero</strong> consolida los hallazgos y los presenta a gerencia sin ruido ni datos inventados:
  </p>

  <!-- Diagram 2: 12 Agents & 3 Locks -->
  <div class="svg-box">
    <div class="svg-title">Diagrama 2 · Mapa de los 12 Agentes en 4 Equipos y los 3 Candados de Gobernanza</div>
    <svg viewBox="0 0 960 328" style="width:100%; height:auto; display:block;">
      <rect x="0" y="0" width="960" height="328" rx="10" fill="#071124" />
      <rect x="250" y="14" width="460" height="60" rx="10" fill="#172554" stroke="#38bdf8" stroke-width="1.6" />
      <text x="480" y="34" fill="#38bdf8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">ORQUESTADOR CENTRAL · 5 MIN AL DÍA / 20 MIN A LA SEMANA</text>
      <text x="480" y="53" fill="#ffffff" font-size="13.5" text-anchor="middle" font-weight="800">Director Financiero IA → Lista Única “Esperan tu OK”</text>
      <text x="480" y="67" fill="#bae6fd" font-size="9.5" text-anchor="middle">Consolida borradores en Blnk/PostgreSQL y compila comité en Presenton</text>

      <line x1="480" y1="74" x2="480" y2="94" stroke="#38bdf8" stroke-width="2" />
      <line x1="128" y1="94" x2="832" y2="94" stroke="#38bdf8" stroke-width="1.6" />
      <line x1="128" y1="94" x2="128" y2="108" stroke="#22d3ee" stroke-width="1.6" />
      <line x1="362" y1="94" x2="362" y2="108" stroke="#34d399" stroke-width="1.6" />
      <line x1="598" y1="94" x2="598" y2="108" stroke="#c084fc" stroke-width="1.6" />
      <line x1="832" y1="94" x2="832" y2="108" stroke="#fbbf24" stroke-width="1.6" />

      <rect x="22" y="108" width="212" height="136" rx="10" fill="#082f49" stroke="#22d3ee" stroke-width="1.4" />
      <text x="34" y="128" fill="#67e8f9" font-size="9.3" font-family="Consolas,monospace" font-weight="700">EQUIPO 1 · METEN DATOS</text>
      <text x="34" y="149" fill="#ffffff" font-size="11" font-weight="700">1. Facturador</text>
      <text x="34" y="162" fill="#cbd5e1" font-size="9.3">Lee PDFs/XML sin duplicados</text>
      <text x="34" y="183" fill="#ffffff" font-size="11" font-weight="700">2. Clasificador</text>
      <text x="34" y="196" fill="#cbd5e1" font-size="9.3">Asigna centro de costo / PUC</text>
      <text x="34" y="217" fill="#ffffff" font-size="11" font-weight="700">3. Conciliador</text>
      <text x="34" y="230" fill="#cbd5e1" font-size="9.3">Cruza facturas con banco (Blnk)</text>

      <rect x="256" y="108" width="212" height="136" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="1.4" />
      <text x="268" y="128" fill="#6ee7b7" font-size="9.3" font-family="Consolas,monospace" font-weight="700">EQUIPO 2 · MUEVEN DINERO</text>
      <text x="268" y="149" fill="#ffffff" font-size="11" font-weight="700">4. Cobrador</text>
      <text x="268" y="162" fill="#d1fae5" font-size="9.3">Reclamaciones en borrador</text>
      <text x="268" y="183" fill="#ffffff" font-size="11" font-weight="700">5. Pagador</text>
      <text x="268" y="196" fill="#d1fae5" font-size="9.3">Agenda pagos próximos 30 días</text>
      <text x="268" y="217" fill="#ffffff" font-size="11" font-weight="700">6. Tesorero</text>
      <text x="268" y="230" fill="#d1fae5" font-size="9.3">Caja a 90 días en semáforo</text>

      <rect x="492" y="108" width="212" height="136" rx="10" fill="#2e1065" stroke="#c084fc" stroke-width="1.4" />
      <text x="504" y="128" fill="#d8b4fe" font-size="9.3" font-family="Consolas,monospace" font-weight="700">EQUIPO 3 · VIGILAN RIESGO</text>
      <text x="504" y="149" fill="#ffffff" font-size="11" font-weight="700">7. Fiscal</text>
      <text x="504" y="162" fill="#ede9fe" font-size="9.3">IVA trimestral / retenciones CO</text>
      <text x="504" y="183" fill="#ffffff" font-size="11" font-weight="700">8. Laboral</text>
      <text x="504" y="196" fill="#ede9fe" font-size="9.3">Coste real de cada persona</text>
      <text x="504" y="217" fill="#ffffff" font-size="11" font-weight="700">9. Auditor del Gasto</text>
      <text x="504" y="230" fill="#ede9fe" font-size="9.3">Detecta suscripciones sin uso</text>

      <rect x="726" y="108" width="212" height="136" rx="10" fill="#451a03" stroke="#fbbf24" stroke-width="1.4" />
      <text x="738" y="128" fill="#fde68a" font-size="9.3" font-family="Consolas,monospace" font-weight="700">EQUIPO 4 · PIENSAN NEGOCIO</text>
      <text x="738" y="149" fill="#ffffff" font-size="11" font-weight="700">10. Analista</text>
      <text x="738" y="162" fill="#fef3c7" font-size="9.3">Qué cliente te hace ganar</text>
      <text x="738" y="183" fill="#ffffff" font-size="11" font-weight="700">11. Presupuestador</text>
      <text x="738" y="196" fill="#fef3c7" font-size="9.3">Planeado contra lo real</text>
      <text x="738" y="217" fill="#ffffff" font-size="11" font-weight="700">12. Vigía</text>
      <text x="738" y="230" fill="#fef3c7" font-size="9.3">Avisos tempranos proactivos</text>

      <rect x="22" y="258" width="916" height="54" rx="9" fill="#111827" stroke="#f43f5e" stroke-dasharray="4 3" />
      <text x="480" y="278" fill="#fda4af" font-size="10" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">LOS 3 CANDADOS INQUEBRANTABLES (CASBIN + POSTGRESQL + BLNK)</text>
      <text x="480" y="298" fill="#f1f5f9" font-size="10.2" text-anchor="middle">1. Lo faltante sale como [SIN DATO]   │   2. Nunca paga ni emite: una persona da el OK   │   3. Solo lectura sobre exportaciones</text>
    </svg>
  </div>

  <table>
    <thead>
      <tr>
        <th style="width:29%;">Requisito del Cliente</th>
        <th style="width:25%;">Capa &amp; Solución OSS Atlas</th>
        <th style="width:46%;">Mecanismo Técnico que lo Garantiza</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Nadie paga ni emite sin OK humano</strong></td>
        <td>Capa 1 · Casbin Engine</td>
        <td>Políticas RBAC/ABAC estrictas: los 12 agentes solo crean borradores; solo Gerencia/CFO tiene permiso de aprobación.</td>
      </tr>
      <tr>
        <td><strong>Sin duplicados y regla SIN DATO</strong></td>
        <td>Capa 2 · PostgreSQL Core</td>
        <td>Integridad ACID, llaves únicas <code>(NIT + #factura)</code>, aritmética decimal exacta <code>NUMERIC</code> y campos vacíos mapeados a <code>SIN DATO</code>.</td>
      </tr>
      <tr>
        <td><strong>Conciliación, caja 90d, pagos 30d e IVA</strong></td>
        <td>Capa 3 · Blnk Ledger Core</td>
        <td>Libro contable inmutable de doble partida sobre exportaciones bancarias en modo solo lectura con conciliación automática.</td>
      </tr>
      <tr>
        <td><strong>Comités ejecutivos sin montar Excels</strong></td>
        <td>Capa 4 · Presenton Slides</td>
        <td>Compila caja, margen, alertas y la lista “Esperan tu OK” en presentaciones <code>.PPTX</code> y <code>.PDF</code> editables con plantilla corporativa.</td>
      </tr>
      <tr>
        <td><strong>Privacidad financiera y cero pérdidas</strong></td>
        <td>Capa 0 · Torre PYME ECC</td>
        <td>RAM DDR5 ECC anti-corrupción, RAID 1/10 redundante, UPS senoidal pura y respaldo nocturno cifrado 3-2-1.</td>
      </tr>
    </tbody>
  </table>

  <!-- ==================== SECCIÓN 3 ==================== -->
  <div class="page-break"></div>
  <div class="sec-kicker">Sección 03 · Análisis Técnico y Económico de Software</div>
  <h2>3. Detalle de las 4 soluciones: características, uso y costos reales</h2>

  <div class="tool-card cyan">
    <div class="tool-header">
      <div>
        <div class="tool-name">3.1 Casbin Authorization Engine</div>
        <div class="tool-meta">Repo: casbin/casbin · Capa 1 (AUTH) · Go / Python / Node.js · Trigger: Enforce Permission Check</div>
      </div>
      <div>
        <span class="pill green">Apache-2.0</span>
        <span class="pill">Health 94.8%</span>
        <span class="pill">RRF 0.0143</span>
      </div>
    </div>
    <div class="grid-3" style="margin:0;">
      <div class="card">
        <div class="card-title">Características</div>
        <p>Motor de permisos <strong>RBAC/ABAC</strong> de altísima velocidad con políticas auditables en PostgreSQL y reglas condicionales por monto o centro de costo.</p>
      </div>
      <div class="card">
        <div class="card-title">Cómo se usa</div>
        <p>Aplica el <strong>Candado 2</strong>: restringe los 12 agentes a rol <code>borrador</code> y bloquea cualquier pago, cobro o cierre hasta recibir el <code>OK</code> autenticado de Gerencia o CFO.</p>
      </div>
      <div class="card">
        <div class="card-title">Costo de uso</div>
        <p><strong>$0 USD en licencia (Apache-2.0)</strong>, sin límites de usuarios ni evaluaciones. Ahorra <strong>$1,800–$4,800 USD/año</strong> frente a motores IAM/FGAC SaaS.</p>
      </div>
    </div>
  </div>

  <div class="tool-card emerald">
    <div class="tool-header">
      <div>
        <div class="tool-name">3.2 PostgreSQL Relational Core</div>
        <div class="tool-meta">Repo: postgres/postgres · Capa 2 (DBS) · ACID / MVCC / pgvector · Trigger: WAL Replication</div>
      </div>
      <div>
        <span class="pill green">PostgreSQL</span>
        <span class="pill">Health 99.0%</span>
        <span class="pill">RRF 0.0139</span>
      </div>
    </div>
    <div class="grid-3" style="margin:0;">
      <div class="card">
        <div class="card-title">Características</div>
        <p>Base de datos relacional ACID líder mundial con tipos decimales exactos, concurrencia MVCC, búsqueda semántica <strong>pgvector</strong> y recuperación puntual WAL.</p>
      </div>
      <div class="card">
        <div class="card-title">Cómo se usa</div>
        <p>Centraliza facturas PDF/XML, extractos, nómina y presupuestos. Impide facturas duplicadas por llave única y garantiza el <strong>Candado 1 (SIN DATO)</strong>.</p>
      </div>
      <div class="card">
        <div class="card-title">Costo de uso</div>
        <p><strong>$0 USD en licencia</strong> sin límite de volumen ni usuarios. Ahorra <strong>$2,640–$5,400 USD/año</strong> frente a bases gestionadas en AWS RDS o Azure.</p>
      </div>
    </div>
  </div>

  <div class="tool-card amber">
    <div class="tool-header">
      <div>
        <div class="tool-name">3.3 Blnk Financial Ledger Core</div>
        <div class="tool-meta">Repo: blnkfinance/blnk · Capa 3 (PAYMENTS) · Go / PostgreSQL / Redis · Trigger: Double-Entry Commit</div>
      </div>
      <div>
        <span class="pill amber">Apache-2.0</span>
        <span class="pill">Health 94.5%</span>
        <span class="pill">RRF 0.0325</span>
      </div>
    </div>
    <div class="grid-3" style="margin:0;">
      <div class="card">
        <div class="card-title">Características</div>
        <p>Libro contable inmutable de <strong>doble partida</strong> con motor nativo de conciliación bancaria, idempotencia estricta y estados <em>inflight</em> (borrador pendiente).</p>
      </div>
      <div class="card">
        <div class="card-title">Cómo se usa</div>
        <p>Cruza facturas contra extractos exportados en modo solo lectura, programa pagos a 30 días, proyecta caja a 90 días en semáforo y acumula el IVA trimestral.</p>
      </div>
      <div class="card">
        <div class="card-title">Costo de uso</div>
        <p><strong>$0 USD auto-hospedado (Apache-2.0)</strong> sin cobro por transacción (<em>Blnk Cloud</em> es opcional). Ahorra <strong>$3,000–$7,200 USD/año</strong> frente a SaaS de tesorería.</p>
      </div>
    </div>
  </div>

  <!-- PAGE BREAK FOR TOOL 4 + COST TABLE -->
  <div class="page-break"></div>

  <div class="tool-card purple">
    <div class="tool-header">
      <div>
        <div class="tool-name">3.4 Presenton AI Slide Builder</div>
        <div class="tool-meta">Repo: presenton/presenton · Capa 4 (AI) · Python / Next.js / Docker · Trigger: Markdown Presentation Compile</div>
      </div>
      <div>
        <span class="pill green">Apache-2.0</span>
        <span class="pill">Health 93.9%</span>
        <span class="pill">RRF 0.0308</span>
      </div>
    </div>
    <div class="grid-3" style="margin:0;">
      <div class="card">
        <div class="card-title">Características</div>
        <p>Generador open-source de presentaciones editables <strong>.PPTX y .PDF</strong> con plantillas corporativas y API local sobre Ollama (alternativa privada a Gamma $12/mes).</p>
      </div>
      <div class="card">
        <div class="card-title">Cómo se usa</div>
        <p>Convierte automáticamente las cifras auditadas de PostgreSQL y Blnk (caja, margen, IVA, rentabilidad por cliente y alertas) en el deck del comité semanal de 20 minutos.</p>
      </div>
      <div class="card">
        <div class="card-title">Costo de uso</div>
        <p><strong>$0 USD en licencia (Apache-2.0)</strong> y $0/reporte con Ollama local (o ~$15–$40/mes si eliges API externa Zero-Data-Retention). Ahorra <strong>$1,440–$3,600 USD/año</strong>.</p>
      </div>
    </div>
  </div>

  <div class="callout sky">
    <strong>Transparencia de arquitectura (Extracción PDF y 12 Agentes):</strong> Sobre Casbin + PostgreSQL + Blnk +
    Presenton, los 12 agentes corren como flujos Python en Docker usando <strong>Ollama local</strong> y un extractor
    open-source de facturas PDF/Excel (como <em>Docling</em>). Al delegar toda suma y conciliación a PostgreSQL y Blnk,
    ningún cálculo contable depende de aritmética probabilística de un LLM.
  </div>

  <h3>Cuadro comparativo de costos de software (PYME de 10 a 100 empleados)</h3>
  <table>
    <thead>
      <tr>
        <th>Capa &amp; Herramienta</th>
        <th>Licencia</th>
        <th>Costo Auto-Hospedado</th>
        <th>Equivalente SaaS en Nube</th>
        <th>Ahorro Anual Estimado</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Casbin Authorization Engine</strong></td>
        <td>Apache-2.0</td>
        <td><strong>$0 USD / mes</strong></td>
        <td>IAM / RBAC Gestionado (~$150 / mes)</td>
        <td>$1,800 USD / año</td>
      </tr>
      <tr>
        <td><strong>PostgreSQL Core + pgvector</strong></td>
        <td>PostgreSQL</td>
        <td><strong>$0 USD / mes</strong></td>
        <td>Cloud DB + Vector Store (~$220 / mes)</td>
        <td>$2,640 USD / año</td>
      </tr>
      <tr>
        <td><strong>Blnk Financial Ledger Core</strong></td>
        <td>Apache-2.0</td>
        <td><strong>$0 USD / mes</strong></td>
        <td>Tesorería &amp; Conciliación SaaS (~$350 / mes)</td>
        <td>$4,200 USD / año</td>
      </tr>
      <tr>
        <td><strong>Presenton AI + Agentes Local</strong></td>
        <td>Apache-2.0</td>
        <td><strong>$0 USD / mes</strong></td>
        <td>Gamma + BI / IA Financiera (~$240 / mes)</td>
        <td>$2,880 USD / año</td>
      </tr>
      <tr class="highlight">
        <td colspan="2">TOTAL SOLO SOFTWARE (USUARIOS ILIMITADOS)</td>
        <td>$0 USD / mes</td>
        <td>~$960 USD / mes</td>
        <td>+$11,520 USD / año</td>
      </tr>
    </tbody>
  </table>
  <p class="small-note">
    * Nota: El cálculo base conservador de OSS Atlas (~$540 USD/mes nube equivalente) refleja infraestructura cloud mínima;
    al incorporar licencias SaaS de tesorería, BI e IA para el equipo financiero, el ahorro anual supera los $11,500 USD.
  </p>

  <!-- ==================== SECCIÓN 4 ==================== -->
  <div class="page-break"></div>
  <div class="sec-kicker">Sección 04 · Capa 0: Hardware Físico e Instalación en Oficina</div>
  <h2>4. Hardware recomendado y necesidades físicas en Colombia</h2>

  <p>
    Para respaldar la combinación crítica de <strong>PostgreSQL Relational Core + Casbin + Blnk Financial Ledger Core</strong>
    sin riesgo de corrupción silenciosa de balances ni pérdida de facturas, OSS Atlas recomendó el <strong>Nivel 2:
    Servidor Torre PYME (DDR5 ECC Enterprise Tower — $1,950 USD)</strong>, con referentes corporativos como
    <strong>Dell PowerEdge T160 / T360</strong> o <strong>Lenovo ThinkSystem ST50 V3</strong>.
  </p>

  <table>
    <thead>
      <tr>
        <th style="width:24%;">Componente Físico</th>
        <th style="width:40%;">Especificación Recomendada (Torre PYME)</th>
        <th style="width:36%;">Por qué es clave para el área financiera</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>CPU Server Grade</strong></td>
        <td>Intel Xeon E-2400 / Xeon 6300 / AMD EPYC 4004-4005 (8C/16T a 16C/32T)</td>
        <td>Estabilidad 24/7 para correr lotes nocturnos de los 12 agentes y decenas de sesiones simultáneas de día.</td>
      </tr>
      <tr>
        <td><strong>Memoria DDR5 ECC</strong></td>
        <td>64 GB – 128 GB DDR5 ECC Unbuffered (4400–5600 MT/s)</td>
        <td>Corrige errores de bits en memoria en vivo: evita corrupción silenciosa en libros contables, IVA y balances.</td>
      </tr>
      <tr>
        <td><strong>Almacenamiento RAID</strong></td>
        <td>2× 2 TB NVMe Enterprise + 2× 4 TB SATA/SAS (RAID 1/10)</td>
        <td>Alta velocidad NVMe para conciliaciones y redundancia física: si falla un disco, cero pérdida de facturas.</td>
      </tr>
      <tr>
        <td><strong>Red &amp; Gestión Remota</strong></td>
        <td>Dual 1 GbE / 2.5 GbE + Puerto iDRAC / XCC2 / IPMI</td>
        <td>Soporte de hardware fuera de banda sin desplazar técnicos a la oficina.</td>
      </tr>
      <tr>
        <td><strong>Chasis &amp; Expansión</strong></td>
        <td>Torre compacta silenciosa (17L · 25–32 dB) + PCIe Gen 5/4</td>
        <td>Convive en oficina administrativa sin cuarto frío y admite GPU dedicada futura en su ranura PCIe.</td>
      </tr>
    </tbody>
  </table>

  <div class="figure-box">
    <img src="${officeImg}" alt="Instalación física del servidor Torre PYME en oficina financiera PYME" />
    <div class="figure-cap">
      <strong>Instalación en oficina PYME:</strong> Torre silenciosa (17L) + UPS en gabinete ventilado con llave, sirviendo
      en paralelo a gerencia, contabilidad, tesorería y al contador/revisor fiscal externo mediante VPN cifrada.
    </div>
  </div>

  <!-- PAGE BREAK FOR CHECKLIST + TOPOLOGY -->
  <div class="page-break"></div>

  <h3>Checklist de necesidades físicas para instalar la solución en Colombia</h3>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. Energía regulada + UPS obligatoria</div>
      <p>Consumo real: <strong>130W–240W</strong> (~$110,000 a $180,000 COP/mes operando 24/7). Exige tomacorriente con <strong>polo a tierra real</strong> y una <strong>UPS de onda senoidal pura (1000VA–1500VA, ~$220 USD)</strong> con cable USB para cierre limpio de PostgreSQL WAL ante cortes de energía.</p>
    </div>
    <div class="card">
      <div class="card-title">2. Espacio, ventilación y temperatura</div>
      <p>No requiere cuarto frío industrial. Basta un mueble o closet seguro con llave (18 × 36 × 38 cm), elevado del piso, con 15–20 cm libres de ventilación y temperatura entre <strong>18 °C y 28 °C</strong> (ventilación natural en Bogotá/Medellín o A/C normal en Cali/Costa).</p>
    </div>
    <div class="card">
      <div class="card-title">3. Red cableada Cat6 y VPN para gestoría</div>
      <p>Conexión directa por <strong>cable Cat6</strong> al switch Gigabit (nunca Wi-Fi). Para el gerente remoto o contador/revisor fiscal externo: túnel cifrado <strong>WireGuard / Tailscale</strong> sin abrir puertos a internet. Fibra recomendada: 100–300 Mbps.</p>
    </div>
    <div class="card">
      <div class="card-title">4. Acústica, cifrado y Respaldo 3-2-1</div>
      <p>Ruido bajo (<strong>25–32 dB</strong>). Activar cifrado de disco <strong>LUKS</strong> por confidencialidad de nómina/estados financieros y copia nocturna cifrada AES-256 (Restic) a disco externo rotativo + nube S3 cifrada (~$5–$10/mes) contra robo o incendio.</p>
    </div>
  </div>

  <!-- Diagram 4: Physical Topology -->
  <div class="svg-box">
    <div class="svg-title">Diagrama 4 · Topología Física de Oficina Financiera y Conectividad VPN Externa</div>
    <svg viewBox="0 0 960 225" style="width:100%; height:auto; display:block;">
      <rect x="0" y="0" width="960" height="225" rx="10" fill="#071124" />
      <rect x="20" y="24" width="168" height="96" rx="9" fill="#1c1917" stroke="#f59e0b" stroke-width="1.5" />
      <text x="104" y="45" fill="#fbbf24" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">ENERGÍA PROTEGIDA</text>
      <text x="104" y="65" fill="#ffffff" font-size="12" text-anchor="middle" font-weight="700">UPS Senoidal Pura</text>
      <text x="104" y="83" fill="#d6d3d1" font-size="9.5" text-anchor="middle">1000VA–1500VA + Tierra</text>
      <text x="104" y="99" fill="#d6d3d1" font-size="9.5" text-anchor="middle">Cierre limpio WAL PG16</text>

      <line x1="188" y1="72" x2="224" y2="72" stroke="#f59e0b" stroke-width="2.5" />

      <rect x="224" y="16" width="224" height="112" rx="10" fill="#082f49" stroke="#22d3ee" stroke-width="1.8" />
      <text x="336" y="37" fill="#67e8f9" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">SERVIDOR ON-PREMISE (17L)</text>
      <text x="336" y="57" fill="#ffffff" font-size="13" text-anchor="middle" font-weight="700">Torre PYME DDR5 ECC</text>
      <text x="336" y="76" fill="#bae6fd" font-size="10" text-anchor="middle">Xeon / EPYC · 64–128 GB ECC</text>
      <text x="336" y="92" fill="#bae6fd" font-size="10" text-anchor="middle">RAID 1/10 · 130–240W · 25–32 dB</text>
      <text x="336" y="110" fill="#34d399" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle">Batch nocturno 12 agentes + Día</text>

      <line x1="448" y1="72" x2="498" y2="72" stroke="#22d3ee" stroke-width="2.5" />
      <text x="473" y="64" fill="#67e8f9" font-size="9" font-family="Consolas,monospace" text-anchor="middle">Cat6</text>

      <rect x="498" y="28" width="154" height="88" rx="9" fill="#0f172a" stroke="#64748b" stroke-width="1.5" />
      <text x="575" y="49" fill="#94a3b8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">RED CORPORATIVA</text>
      <text x="575" y="69" fill="#ffffff" font-size="12" text-anchor="middle" font-weight="700">Switch Gigabit</text>
      <text x="575" y="86" fill="#cbd5e1" font-size="9.5" text-anchor="middle">VLAN Finanzas + IPMI</text>
      <text x="575" y="101" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Fibra 100–300 Mbps</text>

      <line x1="652" y1="54" x2="706" y2="54" stroke="#38bdf8" stroke-width="2" />
      <path d="M 652 92 L 678 92 L 678 168 L 706 168" fill="none" stroke="#c084fc" stroke-width="2" />

      <rect x="706" y="16" width="234" height="86" rx="9" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5" />
      <text x="823" y="36" fill="#38bdf8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">EQUIPO INTERNO EN PARALELO</text>
      <text x="823" y="55" fill="#ffffff" font-size="11.5" text-anchor="middle" font-weight="700">Gerencia, Contabilidad y Caja</text>
      <text x="823" y="73" fill="#cbd5e1" font-size="9.5" text-anchor="middle">3–15 usuarios simultáneos (Web)</text>
      <text x="823" y="89" fill="#6ee7b7" font-size="9.5" text-anchor="middle">Roles Casbin (Lectura vs. OK)</text>

      <rect x="706" y="120" width="234" height="88" rx="9" fill="#1e1b4b" stroke="#c084fc" stroke-width="1.5" />
      <text x="823" y="140" fill="#d8b4fe" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">CONTADOR / REVISORÍA EXTERNA</text>
      <text x="823" y="159" fill="#ffffff" font-size="11.5" text-anchor="middle" font-weight="700">VPN Cifrada (WireGuard)</text>
      <text x="823" y="177" fill="#e9d5ff" font-size="9.5" text-anchor="middle">Rol Casbin solo auditoría/IVA</text>
      <text x="823" y="193" fill="#e9d5ff" font-size="9.5" text-anchor="middle">Sin enviar Excels por correo</text>

      <line x1="336" y1="128" x2="336" y2="152" stroke="#34d399" stroke-width="2" stroke-dasharray="4 3" />
      <rect x="20" y="152" width="632" height="56" rx="9" fill="#064e3b" stroke="#34d399" />
      <text x="336" y="174" fill="#6ee7b7" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">RESPALDO CONTABLE 3-2-1 CIFRADO (AES-256) + CONSUMO ELÉCTRICO CO</text>
      <text x="336" y="193" fill="#ffffff" font-size="10" text-anchor="middle">Copia nocturna a disco externo rotativo + nube S3 cifrada (~$5–$10/mes) │ Consumo luz 24/7: ~$110k–$180k COP/mes</text>
    </svg>
  </div>

  <!-- ==================== SECCIÓN 5 & 6 ==================== -->
  <div class="page-break"></div>
  <div class="sec-kicker">Sección 05 · Capacidad Real Multiusuario</div>
  <h2>5. ¿Es uso particular o cuántos usuarios pueden trabajar en paralelo?</h2>

  <div class="callout emerald">
    <strong>Respuesta directa: NO es uso particular (1 persona).</strong> Es una plataforma corporativa
    <strong>multiusuario cliente-servidor</strong>. Todo el equipo financiero y gerencial (Gerente, CFO, Contabilidad,
    Tesorería y Revisor Fiscal por VPN) trabaja en paralelo desde sus portátiles, cada uno viendo únicamente lo que su
    rol en <strong>Casbin</strong> le permite.
  </div>

  <p>
    Además, como los <strong>12 agentes</strong> procesan las facturas y extractos en lotes programados (madrugada y
    mediodía), al llegar a la oficina las cifras ya están precalculadas en PostgreSQL y Blnk para responder en
    milisegundos a decenas de usuarios simultáneos:
  </p>

  <table>
    <thead>
      <tr>
        <th style="width:26%;">Escenario de Hardware</th>
        <th style="width:15%;">Inversión Est.</th>
        <th style="width:17%;">PYME Ideal</th>
        <th style="width:18%;">Usuarios Web / Blnk en Paralelo</th>
        <th style="width:24%;">Agentes IA &amp; Presenton</th>
      </tr>
    </thead>
    <tbody>
      <tr class="cyan-hl">
        <td><strong>A. Torre PYME Base (Solo CPU)</strong><br/>Xeon E-2400 / EPYC · 64–128 GB ECC</td>
        <td><strong>$1,950 USD</strong></td>
        <td>10 a 45 empleados (3–8 u. fin.)</td>
        <td>30 a 50+ usuarios simultáneos</td>
        <td><strong>12 agentes en lote nocturno</strong> + 1–2 consultas/slides en vivo simultáneas (~15–35 s).</td>
      </tr>
      <tr>
        <td><strong>B. Torre PYME + GPU PCIe</strong><br/>Misma torre + GPU 16–24 GB VRAM</td>
        <td><strong>~$2,550–$3,050 USD</strong></td>
        <td>45 a 100 empleados (8–15 u. fin.)</td>
        <td>60+ usuarios simultáneos</td>
        <td><strong>4–8 consultas/slides en paralelo</strong> en ~3–6 seg + OCR masivo de facturas en minutos.</td>
      </tr>
      <tr>
        <td><strong>C. Nivel 4: AI Workstation</strong><br/>GPU 32 GB GDDR7 / 128 GB Unif.</td>
        <td><strong>$4,250 USD</strong></td>
        <td>Grupos / Multi-sociedad</td>
        <td>100+ usuarios simultáneos</td>
        <td><strong>10–15+ agentes simultáneos</strong> en tiempo real con modelos 32B–70B para varias áreas.</td>
      </tr>
    </tbody>
  </table>

  <div class="callout amber">
    <strong>Escalamiento sin desperdicio:</strong> La PYME puede iniciar hoy con el <strong>Escenario A ($1,950 USD)</strong>
    y, cuando crezca hacia 100 empleados o requiera IA conversacional en vivo de alta concurrencia, insertar una GPU en
    la ranura PCIe Gen 5/4 del mismo servidor sin reemplazar su inversión.
  </div>

  <div class="sec-kicker" style="margin-top: 10px;">Sección 06 · Retorno de Inversión y Hoja de Ruta</div>
  <h2>6. ROI financiero a 24 meses y adopción en 4 semanas</h2>

  <!-- Diagram 3: ROI + Radar -->
  <div class="svg-box">
    <div class="svg-title">Diagrama 3 · Curva de Costo Acumulado (24 Meses) y Perfil Radar de Hardware Capa 0</div>
    <svg viewBox="0 0 960 272" style="width:100%; height:auto; display:block;">
      <rect x="0" y="0" width="960" height="272" rx="10" fill="#071124" />
      <text x="28" y="28" fill="#ffffff" font-size="12" font-weight="700">Gasto Acumulado USD (0 a 24 Meses)</text>
      <text x="28" y="44" fill="#94a3b8" font-size="9.5">Torre PYME ($1,950) + UPS ($220) + Energía CO ($35/mes) vs. Nube/SaaS ($540/mes)</text>

      <line x1="76" y1="222" x2="575" y2="222" stroke="#1e293b" />
      <text x="68" y="226" fill="#64748b" font-size="9.5" font-family="Consolas,monospace" text-anchor="end">$0</text>
      <line x1="76" y1="169" x2="575" y2="169" stroke="#1e293b" />
      <text x="68" y="173" fill="#64748b" font-size="9.5" font-family="Consolas,monospace" text-anchor="end">$5,000</text>
      <line x1="76" y1="116" x2="575" y2="116" stroke="#1e293b" />
      <text x="68" y="120" fill="#64748b" font-size="9.5" font-family="Consolas,monospace" text-anchor="end">$10,000</text>
      <line x1="76" y1="63" x2="575" y2="63" stroke="#1e293b" />
      <text x="68" y="67" fill="#64748b" font-size="9.5" font-family="Consolas,monospace" text-anchor="end">$15,000</text>

      <text x="76" y="241" fill="#94a3b8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle">M0</text>
      <text x="159" y="241" fill="#94a3b8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle">M4</text>
      <text x="242" y="241" fill="#94a3b8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle">M8</text>
      <text x="325" y="241" fill="#94a3b8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle">M12</text>
      <text x="408" y="241" fill="#94a3b8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle">M16</text>
      <text x="491" y="241" fill="#94a3b8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle">M20</text>
      <text x="575" y="241" fill="#94a3b8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle">M24</text>

      <polyline fill="none" stroke="#fb7185" stroke-width="3" points="76,222 575,84.6" />
      <circle cx="575" cy="84.6" r="4.5" fill="#fb7185" />
      <text x="565" y="75" fill="#fda4af" font-size="10.5" font-weight="700" text-anchor="end">Nube + SaaS: $12,960</text>

      <polyline fill="none" stroke="#22d3ee" stroke-width="3" points="76,199 575,190" />
      <circle cx="575" cy="190" r="4.5" fill="#22d3ee" />
      <text x="565" y="181" fill="#67e8f9" font-size="10.5" font-weight="700" text-anchor="end">Torre PYME + UPS + Luz: $3,010</text>

      <line x1="164" y1="65" x2="164" y2="222" stroke="#34d399" stroke-width="1.5" stroke-dasharray="4 3" />
      <circle cx="164" cy="197.4" r="5" fill="#34d399" stroke="#020617" stroke-width="1.5" />
      <rect x="174" y="119" width="144" height="38" rx="7" fill="#064e3b" stroke="#34d399" />
      <text x="246" y="135" fill="#6ee7b7" font-size="9" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">PUNTO DE EQUILIBRIO</text>
      <text x="246" y="149" fill="#ffffff" font-size="10" text-anchor="middle" font-weight="700">3.6 a 4.3 meses</text>

      <rect x="610" y="18" width="330" height="236" rx="10" fill="#0f172a" stroke="#334155" />
      <text x="628" y="40" fill="#fbbf24" font-size="10" font-family="Consolas,monospace" font-weight="700">PERFIL DE INGENIERÍA · TORRE PYME</text>

      <text x="628" y="68" fill="#e2e8f0" font-size="10" font-weight="600">Eficiencia ROI / Costo</text>
      <text x="922" y="68" fill="#34d399" font-size="10" font-family="Consolas,monospace" font-weight="700" text-anchor="end">90/100</text>
      <rect x="628" y="74" width="294" height="8" rx="4" fill="#1e293b" />
      <rect x="628" y="74" width="265" height="8" rx="4" fill="#34d399" />

      <text x="628" y="104" fill="#e2e8f0" font-size="10" font-weight="600">Almacenamiento NVMe IOPS</text>
      <text x="922" y="104" fill="#22d3ee" font-size="10" font-family="Consolas,monospace" font-weight="700" text-anchor="end">88/100</text>
      <rect x="628" y="110" width="294" height="8" rx="4" fill="#1e293b" />
      <rect x="628" y="110" width="259" height="8" rx="4" fill="#22d3ee" />

      <text x="628" y="140" fill="#e2e8f0" font-size="10" font-weight="600">Memoria RAM &amp; DDR5 ECC</text>
      <text x="922" y="140" fill="#38bdf8" font-size="10" font-family="Consolas,monospace" font-weight="700" text-anchor="end">86/100</text>
      <rect x="628" y="146" width="294" height="8" rx="4" fill="#1e293b" />
      <rect x="628" y="146" width="253" height="8" rx="4" fill="#38bdf8" />

      <text x="628" y="176" fill="#e2e8f0" font-size="10" font-weight="600">Cómputo CPU Server Grade</text>
      <text x="922" y="176" fill="#c084fc" font-size="10" font-family="Consolas,monospace" font-weight="700" text-anchor="end">82/100</text>
      <rect x="628" y="182" width="294" height="8" rx="4" fill="#1e293b" />
      <rect x="628" y="182" width="241" height="8" rx="4" fill="#c084fc" />

      <text x="628" y="212" fill="#e2e8f0" font-size="10" font-weight="600">Red Dual GbE + IPMI/iDRAC</text>
      <text x="922" y="212" fill="#f59e0b" font-size="10" font-family="Consolas,monospace" font-weight="700" text-anchor="end">80/100</text>
      <rect x="628" y="218" width="294" height="8" rx="4" fill="#1e293b" />
      <rect x="628" y="218" width="235" height="8" rx="4" fill="#f59e0b" />

      <text x="628" y="244" fill="#94a3b8" font-size="9.5">Ahorro neto acumulado a 24 meses: &gt;$9,900 USD</text>
    </svg>
  </div>

  <!-- PAGE BREAK FOR ROADMAP + CONCLUSION -->
  <div class="page-break"></div>

  <h3>Plan de adopción e implementación en 4 semanas</h3>
  <div class="grid-4">
    <div class="card">
      <div class="card-title" style="color:#b45309;">SEMANA 1 · Capa 0 + RBAC</div>
      <p>Instalación Torre PYME + UPS senoidal, RAID 1/10, PostgreSQL 16 anti-duplicados y roles Casbin (Lectura vs. OK).</p>
    </div>
    <div class="card">
      <div class="card-title" style="color:#0369a1;">SEMANA 2 · Blnk + Ingesta</div>
      <p>Lectura PDF/XML DIAN y extractos bancarios CSV, conciliación en Blnk doble partida y regla estricta SIN DATO.</p>
    </div>
    <div class="card">
      <div class="card-title" style="color:#6d28d9;">SEMANA 3 · 12 Agentes</div>
      <p>Activación de los 4 equipos (Caja 90d, IVA, Margen, Suscripciones), lista única de OK y plantilla Presenton .PPTX/.PDF.</p>
    </div>
    <div class="card">
      <div class="card-title" style="color:#047857;">SEMANA 4 · Paralelo</div>
      <p>Corrida en paralelo frente al cierre real del mes anterior, acceso VPN al contador, prueba 3-2-1 y salida a producción.</p>
    </div>
  </div>

  <div class="callout sky" style="margin-top:12px;">
    <strong>Conclusión ejecutiva para la gerencia:</strong> Con una inversión única de <strong>$1,950 USD</strong> en
    hardware corporativo (+~$220 USD en UPS), una PYME de 10 a 100 empleados transforma su operación financiera con
    <strong>12 agentes y 1 Director Financiero IA</strong> sobre 4 soluciones open source líderes (<strong>Casbin,
    PostgreSQL, Blnk y Presenton — Health Score 95.6%</strong>): <strong>$0 USD en licencias de software</strong>,
    3 candados estrictos anti-error, privacidad absoluta en oficina y retorno completo en menos de 4 meses.<br/><br/>
    <strong>Plataforma Open Source:</strong> https://ossatlas.iotdico.com · <strong>Autor:</strong> EdisonPEÑA (Iotdico) ·
    <strong>Transparencia:</strong> Hardware referenciado mediante el programa ético Amazon Associates (<code>iotdico-20</code>) sin costo adicional para el cliente.
  </div>

</body>
</html>`;

  const outputPdfPath = path.join(
    frontendDir,
    "public",
    "blog",
    "oss-atlas-departamento-financiero-ia-colombia.pdf"
  );
  fs.mkdirSync(path.dirname(outputPdfPath), { recursive: true });

  const executablePath = findBrowserExecutable();
  console.log(`Using Chromium executable: ${executablePath}`);

  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
  });

  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });
    await page.pdf({
      path: outputPdfPath,
      format: "A4",
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: `
        <div style="width:100%; font-size:7.5pt; font-family:Segoe UI,sans-serif; color:#64748b; padding:0 14mm; display:flex; justify-content:space-between;">
          <span><strong>OSS Atlas</strong> · Blog B2B — Artículo #02 (Colombia)</span>
          <span>Departamento Financiero IA 100% Open Source para PYMEs</span>
        </div>`,
      footerTemplate: `
        <div style="width:100%; font-size:7.5pt; font-family:Segoe UI,sans-serif; color:#64748b; padding:0 14mm; display:flex; justify-content:space-between;">
          <span>EdisonPEÑA (Iotdico) · https://ossatlas.iotdico.com · Licencias Apache-2.0 / PostgreSQL</span>
          <span>Página <span class="pageNumber"></span> de <span class="totalPages"></span></span>
        </div>`,
      margin: {
        top: "16mm",
        right: "14mm",
        bottom: "18mm",
        left: "14mm",
      },
    });
    const stat = fs.statSync(outputPdfPath);
    console.log(`PDF generated successfully: ${outputPdfPath} (${(stat.size / 1024).toFixed(1)} KB)`);
  } finally {
    await browser.close();
  }
}

generatePdf().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
