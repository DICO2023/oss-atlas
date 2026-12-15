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
  const heroImg = toDataUri("public/blog/images/hero-legal-colombia-oss.jpg");
  const workflowImg = toDataUri("public/blog/images/workflow-legal-agents.jpg");
  const officeImg = toDataUri("public/blog/images/office-server-setup.jpg");

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>OSS Atlas · Artículo #01 — Asistente de Consulta Jurídica en Colombia 100% Open Source</title>
  <style>
    @page {
      size: A4;
      margin: 16mm 14mm 18mm 14mm;
    }
    @page :first {
      margin: 0;
    }
    * {
      box-sizing: border-box;
    }
    body {
      margin: 0;
      padding: 0;
      font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
      color: #1e293b;
      background: #ffffff;
      font-size: 10pt;
      line-height: 1.52;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    /* COVER PAGE */
    .cover {
      width: 210mm;
      height: 297mm;
      background: linear-gradient(160deg, #020617 0%, #0b162c 55%, #071929 100%);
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
      border-bottom: 1px solid rgba(56, 189, 248, 0.25);
      padding-bottom: 10px;
    }
    .brand-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-weight: 800;
      font-size: 14pt;
      letter-spacing: -0.02em;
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
      color: #38bdf8;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }
    .cover-hero-img {
      width: 100%;
      height: 82mm;
      object-fit: cover;
      border-radius: 14px;
      border: 1px solid rgba(34, 211, 238, 0.35);
      margin: 8mm 0 6mm 0;
    }
    .cover-kicker {
      font-family: Consolas, monospace;
      font-size: 8.5pt;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #34d399;
      margin-bottom: 6px;
    }
    .cover h1 {
      margin: 0 0 10px 0;
      font-size: 22pt;
      line-height: 1.15;
      font-weight: 800;
      color: #ffffff;
    }
    .cover-subtitle {
      font-size: 10.8pt;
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
      padding: 10px 10px;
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
    .cover-footer strong {
      color: #f8fafc;
    }

    /* INNER CONTENT STYLES */
    h2 {
      font-size: 14.5pt;
      color: #0f172a;
      margin: 0 0 8px 0;
      padding-bottom: 5px;
      border-bottom: 2px solid #0891b2;
      line-height: 1.22;
      page-break-after: avoid;
    }
    .sec-kicker {
      font-family: Consolas, monospace;
      font-size: 8pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #0891b2;
      margin-bottom: 2px;
      page-break-after: avoid;
    }
    h3 {
      font-size: 11.2pt;
      color: #0f172a;
      margin: 12px 0 5px 0;
      page-break-after: avoid;
    }
    p {
      margin: 0 0 8px 0;
      text-align: justify;
    }
    ul, ol {
      margin: 4px 0 10px 0;
      padding-left: 18px;
    }
    li {
      margin-bottom: 4px;
    }

    .quote-box {
      background: #f0f9ff;
      border-left: 4px solid #0891b2;
      border-radius: 0 10px 10px 0;
      padding: 11px 14px;
      margin: 10px 0 12px 0;
      break-inside: avoid;
    }
    .quote-title {
      font-family: Consolas, monospace;
      font-size: 7.8pt;
      font-weight: 700;
      color: #0369a1;
      text-transform: uppercase;
      margin-bottom: 4px;
    }
    .quote-text {
      font-style: italic;
      color: #0f172a;
      font-size: 10pt;
      margin: 0;
      text-align: left;
    }

    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 9px;
      margin: 8px 0 12px 0;
    }
    .grid-3 {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 8px;
      margin: 8px 0 12px 0;
    }
    .grid-4 {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin: 8px 0 12px 0;
    }
    .card {
      border: 1px solid #cbd5e1;
      border-radius: 9px;
      padding: 9px 11px;
      background: #f8fafc;
      break-inside: avoid;
    }
    .card-title {
      font-weight: 700;
      font-size: 9.5pt;
      color: #0f172a;
      margin-bottom: 3px;
    }
    .card p, .card li {
      font-size: 8.8pt;
      line-height: 1.42;
      color: #334155;
      text-align: left;
    }

    .tool-card {
      border: 1px solid #cbd5e1;
      border-top: 3.5px solid #0891b2;
      border-radius: 10px;
      padding: 10px 12px;
      margin-bottom: 10px;
      background: #ffffff;
      break-inside: avoid;
    }
    .tool-card.emerald { border-top-color: #059669; }
    .tool-card.cyan { border-top-color: #0284c7; }
    .tool-card.purple { border-top-color: #7c3aed; }
    .tool-card.amber { border-top-color: #d97706; }

    .tool-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 8px;
      margin-bottom: 7px;
      padding-bottom: 6px;
      border-bottom: 1px solid #e2e8f0;
    }
    .tool-name {
      font-size: 11.5pt;
      font-weight: 800;
      color: #0f172a;
      margin: 0;
    }
    .tool-meta {
      font-family: Consolas, monospace;
      font-size: 7.8pt;
      color: #475569;
      margin-top: 2px;
    }
    .pill {
      display: inline-block;
      font-family: Consolas, monospace;
      font-size: 7.5pt;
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
      margin: 10px 0 12px 0;
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      overflow: hidden;
      background: #071124;
      break-inside: avoid;
    }
    .figure-box img {
      display: block;
      width: 100%;
      height: auto;
      max-height: 68mm;
      object-fit: cover;
    }
    .figure-cap {
      background: #f8fafc;
      color: #475569;
      font-size: 8pt;
      padding: 6px 10px;
      border-top: 1px solid #cbd5e1;
    }

    .svg-box {
      margin: 10px 0 12px 0;
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 8px;
      background: #071124;
      break-inside: avoid;
    }
    .svg-title {
      font-family: Consolas, monospace;
      font-size: 8pt;
      font-weight: 700;
      color: #38bdf8;
      margin: 0 0 5px 4px;
      text-transform: uppercase;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 8px 0 12px 0;
      font-size: 8.5pt;
      break-inside: avoid;
    }
    th {
      background: #0f172a;
      color: #f8fafc;
      font-family: Consolas, monospace;
      font-size: 7.8pt;
      text-transform: uppercase;
      text-align: left;
      padding: 7px 8px;
      border: 1px solid #0f172a;
    }
    td {
      padding: 6.5px 8px;
      border: 1px solid #cbd5e1;
      vertical-align: top;
      color: #1e293b;
    }
    tr:nth-child(even) td {
      background: #f8fafc;
    }
    tr.highlight td {
      background: #ecfdf5;
      font-weight: 700;
      color: #064e3b;
    }
    tr.cyan-hl td {
      background: #ecfeff;
    }

    .callout {
      border-radius: 9px;
      padding: 10px 12px;
      margin: 10px 0 12px 0;
      font-size: 9pt;
      break-inside: avoid;
    }
    .callout.emerald {
      background: #ecfdf5;
      border: 1px solid #6ee7b7;
      color: #064e3b;
    }
    .callout.amber {
      background: #fffbeb;
      border: 1px solid #fcd34d;
      color: #78350f;
    }
    .callout.sky {
      background: #f0f9ff;
      border: 1px solid #7dd3fc;
      color: #0c4a6e;
    }

    .page-break {
      page-break-before: always;
    }
    .small-note {
      font-size: 7.8pt;
      color: #64748b;
      margin-top: 4px;
    }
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
        <div class="issue-tag">Blog B2B · Caso de Estudio #01</div>
      </div>

      <img class="cover-hero-img" src="${heroImg}" alt="Arquitectura Open Source Jurídica Colombia" />

      <div class="cover-kicker">LegalTech Colombia · Arquitectura RAG Sin Alucinaciones · Capa 0 On-Premise</div>
      <h1>Asistente de Consulta Jurídica en Colombia 100% Open Source: Software, Trazabilidad y Hardware Físico</h1>
      <p class="cover-subtitle">
        Cómo articular <strong>Vane (ex-Perplexica)</strong>, <strong>Meetily</strong>, <strong>crewAI</strong> y
        <strong>Blnk Financial Ledger Core</strong> sobre un <strong>Servidor Torre PYME DDR5 ECC</strong> para
        recuperar normas y jurisprudencia con citas verificables, distinguir borradores de asesoría formal y atender
        radicados de despachos judiciales regionales sin depender de nubes propietarias.
      </p>

      <div class="cover-kpis">
        <div class="kpi-card">
          <div class="kpi-label">Licencias Software</div>
          <div class="kpi-value c-emerald">$0 USD</div>
          <div class="kpi-sub">MIT &amp; Apache-2.0 · Sin cobros por abogado</div>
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
          <div class="kpi-label">Salud Estructural</div>
          <div class="kpi-value c-purple">94.8%</div>
          <div class="kpi-sub">Health Score promedio · Ley 1581 CO</div>
        </div>
      </div>
    </div>

    <div class="cover-footer">
      <div>
        <strong>Autoría:</strong> EdisonPEÑA (Iotdico) · <strong>Plataforma:</strong> https://ossatlas.iotdico.com<br/>
        Documento técnico-ejecutivo descargable para adopción empresarial en Colombia
      </div>
      <div style="text-align:right;">
        <strong>Fecha:</strong> 15 de diciembre de 2026<br/>
        <strong>Edición:</strong> Artículo Inaugural #01
      </div>
    </div>
  </section>

  <!-- ==================== SECCIÓN 1 ==================== -->
  <div class="sec-kicker">Sección 01 · Punto de Partida Real en Colombia</div>
  <h2>1. La necesidad del cliente y sus 6 requisitos críticos</h2>

  <p>
    En el ejercicio del derecho en Colombia —especialmente en firmas que atienden litigios, asesorías y radicados ante
    despachos judiciales regionales— adoptar inteligencia artificial mediante chats propietarios en la nube introduce
    tres riesgos críticos: pérdida de confidencialidad frente a la <strong>Ley 1581 de 2012 (Hábeas Data)</strong> y el
    secreto profesional, costos crecientes por cada abogado incorporado y alucinaciones de normas o sentencias
    inexistentes. Esta arquitectura nació directamente de un requerimiento real evaluado con el motor híbrido RRF de
    <strong>OSS Atlas</strong>:
  </p>

  <div class="quote-box">
    <div class="quote-title">Necesidad textual del cliente ingresada en OSS Atlas</div>
    <p class="quote-text">
      “Necesito un asistente de consulta jurídica que recupere normas, jurisprudencia y doctrina, muestre citas
      verificables y distinga borradores de asesoría formal. En Colombia, el proyecto debe atender trámites y radicados
      de despachos judiciales regionales; por ello ha de integrar directorios corporativos y conservar historial de
      autorizaciones y conservar bitácoras trazables de intervenciones y excepciones. Busco evitar pérdidas de
      información y facilitar revisión profesional de cada asunto.”
    </p>
  </div>

  <div class="grid-3">
    <div class="card">
      <div class="card-title">01. Citas verificables</div>
      <p>Recuperar leyes, sentencias (Corte Constitucional, Consejo de Estado, Corte Suprema) y doctrina con enlaces verificables.</p>
    </div>
    <div class="card">
      <div class="card-title">02. Borrador vs. Formal</div>
      <p>Garantizar que ningún borrador asistido por IA se entregue como asesoría formal sin aprobación profesional.</p>
    </div>
    <div class="card">
      <div class="card-title">03. Radicados regionales</div>
      <p>Organizar audiencias, términos y documentos por despacho judicial regional en todo el territorio colombiano.</p>
    </div>
    <div class="card">
      <div class="card-title">04. Directorio corporativo</div>
      <p>Integrar Active Directory, LDAP o Microsoft Entra ID para autenticar abogados y roles de aprobación.</p>
    </div>
    <div class="card">
      <div class="card-title">05. Bitácoras inmutables</div>
      <p>Conservar historial verificable de cada intervención, autorización o excepción sin borrados silenciosos.</p>
    </div>
    <div class="card">
      <div class="card-title">06. Cero pérdidas de datos</div>
      <p>Operar en hardware propio con memoria ECC, discos redundantes RAID 1/10, UPS y respaldos cifrados 3-2-1.</p>
    </div>
  </div>

  <div class="callout sky">
    <strong>Escenario real de operación en Colombia:</strong> Cuando el despacho recibe un auto de un Juzgado
    Administrativo o Civil del Circuito regional con término perentorio, el equipo sigue 4 pasos coordinados:
    <strong>(1) Meetily</strong> transcribe localmente la reunión/audiencia y extrae hechos y fechas sin nube externa;
    <strong>(2) Vane</strong> consulta normas, jurisprudencia de Altas Cortes y doctrina con citas numeradas clicables;
    <strong>(3) crewAI</strong> redacta un documento marcado obligatoriamente como <em>BORRADOR</em> y verifica cada cita
    antes de la revisión profesional de un abogado senior; y <strong>(4) Blnk</strong> sella en su bitácora inmutable la
    autorización final, cualquier excepción procesal y los gastos/honorarios asociados al radicado.
  </div>

  <!-- ==================== SECCIÓN 2 ==================== -->
  <div class="page-break"></div>
  <div class="sec-kicker">Sección 02 · Articulación End-to-End del Ecosistema</div>
  <h2>2. Cómo se articulan las 4 soluciones Open Source</h2>

  <p>
    OSS Atlas recuperó un ecosistema de 4 proyectos open-source líderes con <strong>Health Score promedio de 94.8%</strong>
    y licencias permisivas (MIT y Apache-2.0): <strong>Meetily</strong>, <strong>Vane (ex-Perplexica)</strong>,
    <strong>crewAI</strong> y <strong>Blnk Financial Ledger Core</strong>. Ninguna herramienta opera aislada: las cuatro
    se integran como un flujo continuo sobre PostgreSQL 16 (con <code>pgvector halfvec</code>), Redis y un puente de
    identidad corporativa (OIDC/LDAP).
  </p>

  <div class="figure-box">
    <img src="${workflowImg}" alt="Flujo de 4 etapas: Meetily, Vane, crewAI y Blnk" />
    <div class="figure-cap">
      <strong>Flujo visual de 4 etapas:</strong> 1) Captura privada de audiencias (Meetily) → 2) Búsqueda jurídica con citas
      verificables (Vane) → 3) Redacción multi-agente y compuerta humana (crewAI) → 4) Sellado inmutable en libro mayor (Blnk).
    </div>
  </div>

  <!-- SVG Diagram 1: End-to-End Architecture -->
  <div class="svg-box">
    <div class="svg-title">Diagrama 1 · Arquitectura Integral de Capas 0 a 4 (OSS Atlas)</div>
    <svg viewBox="0 0 980 460" style="width:100%; height:auto; display:block;">
      <rect x="0" y="0" width="980" height="460" rx="10" fill="#071124" />
      <!-- Top Row -->
      <rect x="18" y="14" width="944" height="58" rx="9" fill="#0f172a" stroke="#334155" stroke-dasharray="4 3" />
      <text x="34" y="33" fill="#94a3b8" font-size="10" font-family="Consolas,monospace" font-weight="700">ENTORNO OPERATIVO EN COLOMBIA · ACCESO MULTIUSUARIO AUTENTICADO</text>
      <rect x="34" y="40" width="286" height="24" rx="6" fill="#1e293b" stroke="#38bdf8" />
      <text x="177" y="56" fill="#e2e8f0" font-size="10.5" text-anchor="middle" font-weight="600">Abogados y Socios Revisores (Web / VPN)</text>
      <rect x="340" y="40" width="298" height="24" rx="6" fill="#1e293b" stroke="#34d399" />
      <text x="489" y="56" fill="#e2e8f0" font-size="10.5" text-anchor="middle" font-weight="600">Directorio Corporativo (AD / LDAP / Entra ID)</text>
      <rect x="658" y="40" width="288" height="24" rx="6" fill="#1e293b" stroke="#fbbf24" />
      <text x="802" y="56" fill="#e2e8f0" font-size="10.5" text-anchor="middle" font-weight="600">Radicados · Despachos Judiciales Regionales</text>

      <!-- Middle Row: 4 Tools -->
      <rect x="18" y="88" width="944" height="186" rx="10" fill="#0b1326" stroke="#1e3a5f" />
      <text x="34" y="108" fill="#22d3ee" font-size="10" font-family="Consolas,monospace" font-weight="700">CAPAS 3 Y 4 · FLUJO ORQUESTADO DE LAS 4 SOLUCIONES OPEN SOURCE (MIT / APACHE-2.0)</text>

      <rect x="34" y="122" width="208" height="136" rx="10" fill="#082f49" stroke="#22d3ee" stroke-width="1.5" />
      <text x="46" y="142" fill="#67e8f9" font-size="9.5" font-family="Consolas,monospace" font-weight="700">PASO 1 · CAPTURA (MIT)</text>
      <text x="46" y="161" fill="#ffffff" font-size="13.5" font-weight="700">Meetily AI Assistant</text>
      <text x="46" y="180" fill="#cbd5e1" font-size="10.5">• Audiencias y juntas locales</text>
      <text x="46" y="196" fill="#cbd5e1" font-size="10.5">• Whisper / Parakeet privado</text>
      <text x="46" y="212" fill="#cbd5e1" font-size="10.5">• Sin bots ni nube externa</text>
      <text x="46" y="242" fill="#67e8f9" font-size="9.5" font-family="Consolas,monospace">Health 95.45% · RRF 0.0296</text>

      <line x1="242" y1="190" x2="268" y2="190" stroke="#22d3ee" stroke-width="2.5" />
      <polygon points="268,185 276,190 268,195" fill="#22d3ee" />

      <rect x="276" y="122" width="208" height="136" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="1.5" />
      <text x="288" y="142" fill="#6ee7b7" font-size="9.5" font-family="Consolas,monospace" font-weight="700">PASO 2 · BÚSQUEDA (MIT)</text>
      <text x="288" y="161" fill="#ffffff" font-size="13.5" font-weight="700">Vane (ex-Perplexica)</text>
      <text x="288" y="180" fill="#d1fae5" font-size="10.5">• Normas, fallos y doctrina</text>
      <text x="288" y="196" fill="#d1fae5" font-size="10.5">• SearXNG + Ollama + PDFs</text>
      <text x="288" y="212" fill="#d1fae5" font-size="10.5">• Citas numeradas verificables</text>
      <text x="288" y="242" fill="#6ee7b7" font-size="9.5" font-family="Consolas,monospace">Health 95.8% · RRF 0.0161</text>

      <line x1="484" y1="190" x2="510" y2="190" stroke="#22d3ee" stroke-width="2.5" />
      <polygon points="510,185 518,190 510,195" fill="#22d3ee" />

      <rect x="518" y="122" width="208" height="136" rx="10" fill="#3b0764" stroke="#c084fc" stroke-width="1.5" />
      <text x="530" y="142" fill="#d8b4fe" font-size="9.5" font-family="Consolas,monospace" font-weight="700">PASO 3 · AGENTES (MIT)</text>
      <text x="530" y="161" fill="#ffffff" font-size="13.5" font-weight="700">crewAI Orchestrator</text>
      <text x="530" y="180" fill="#f3e8ff" font-size="10.5">• Separa BORRADOR vs FORMAL</text>
      <text x="530" y="196" fill="#f3e8ff" font-size="10.5">• Auditoría automática de citas</text>
      <text x="530" y="212" fill="#f3e8ff" font-size="10.5">• Revisión humana obligatoria</text>
      <text x="530" y="242" fill="#d8b4fe" font-size="9.5" font-family="Consolas,monospace">Health 93.35% · RRF 0.0164</text>

      <line x1="726" y1="190" x2="752" y2="190" stroke="#f59e0b" stroke-width="2.5" />
      <polygon points="752,185 760,190 752,195" fill="#f59e0b" />

      <rect x="760" y="122" width="188" height="136" rx="10" fill="#451a03" stroke="#f59e0b" stroke-width="1.5" />
      <text x="772" y="142" fill="#fcd34d" font-size="9.5" font-family="Consolas,monospace" font-weight="700">PASO 4 · LEDGER (APACHE)</text>
      <text x="772" y="161" fill="#ffffff" font-size="13.5" font-weight="700">Blnk Ledger Core</text>
      <text x="772" y="180" fill="#fef3c7" font-size="10.5">• Bitácora inmutable eventos</text>
      <text x="772" y="196" fill="#fef3c7" font-size="10.5">• Autorizaciones/excepciones</text>
      <text x="772" y="212" fill="#fef3c7" font-size="10.5">• Gastos y honorarios caso</text>
      <text x="772" y="242" fill="#fcd34d" font-size="9.5" font-family="Consolas,monospace">Health 94.5% · RRF 0.0161</text>

      <!-- Layer 1-2 -->
      <rect x="18" y="288" width="944" height="58" rx="9" fill="#0f172a" stroke="#334155" />
      <text x="34" y="308" fill="#38bdf8" font-size="10" font-family="Consolas,monospace" font-weight="700">CAPAS 1–2 · NÚCLEO COMPARTIDO (DOCKER COMPOSE EN RED PRIVADA)</text>
      <text x="34" y="330" fill="#cbd5e1" font-size="11">PostgreSQL 16 + pgvector (halfvec)   │   Redis   │   Ollama (LLM Local) + SearXNG   │   Puente SSO (Keycloak / Authentik → AD/LDAP)</text>

      <!-- Layer 0 -->
      <rect x="18" y="360" width="944" height="84" rx="10" fill="#172033" stroke="#f59e0b" stroke-width="1.5" />
      <text x="34" y="381" fill="#fbbf24" font-size="10.5" font-family="Consolas,monospace" font-weight="700">CAPA 0 · HARDWARE FÍSICO ON-PREMISE — SERVIDOR TORRE PYME ($1,950 USD · ROI 3.6 MESES)</text>
      <text x="34" y="404" fill="#ffffff" font-size="11.5" font-weight="600">Intel Xeon E-2400 / AMD EPYC 4004 · 64–128 GB DDR5 ECC · RAID 1/10 (2×2TB NVMe + 2×4TB SATA)</text>
      <text x="34" y="425" fill="#94a3b8" font-size="10.5">Chasis silencioso 17L (sin cuarto frío) · Dual GbE + iDRAC/IPMI remoto · Ranura PCIe Gen 5/4 para GPU opcional · UPS Senoidal Pura</text>
    </svg>
  </div>

  <!-- PAGE BREAK FOR SECTION 2 CONT + SECTION 3 -->
  <div class="page-break"></div>

  <h3>Control estricto: separación entre borrador de IA y asesoría formal</h3>
  <p>
    Para evitar que una respuesta preliminar se confunda con un concepto definitivo, crewAI y Blnk implementan una
    máquina de estados auditable donde todo documento generado automáticamente nace bloqueado con la etiqueta
    <strong>BORRADOR — NO VÁLIDO COMO ASESORÍA FORMAL</strong> y solo asciende a <strong>ASESORÍA FORMAL</strong>
    tras la revisión autenticada de un abogado senior o socio vía directorio corporativo.
  </p>

  <!-- SVG Diagram 2: State Machine -->
  <div class="svg-box">
    <div class="svg-title">Diagrama 2 · Flujo de Aprobación Profesional y Bitácora Inmutable de Excepciones</div>
    <svg viewBox="0 0 960 225" style="width:100%; height:auto; display:block;">
      <rect x="0" y="0" width="960" height="225" rx="10" fill="#071124" />
      <rect x="18" y="24" width="160" height="86" rx="9" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5" />
      <text x="98" y="45" fill="#38bdf8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">1. INGESTA</text>
      <text x="98" y="65" fill="#ffffff" font-size="12" text-anchor="middle" font-weight="700">Radicado + Audio</text>
      <text x="98" y="83" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Meetily + Autos Regional</text>
      <text x="98" y="98" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Despacho Judicial CO</text>

      <line x1="178" y1="67" x2="208" y2="67" stroke="#94a3b8" stroke-width="2" />
      <polygon points="208,62 216,67 208,72" fill="#94a3b8" />

      <rect x="216" y="24" width="174" height="86" rx="9" fill="#1e1b4b" stroke="#a855f7" stroke-width="1.5" />
      <text x="303" y="45" fill="#d8b4fe" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">2. BORRADOR IA</text>
      <text x="303" y="65" fill="#ffffff" font-size="12" text-anchor="middle" font-weight="700">Borrador con Citas</text>
      <text x="303" y="83" fill="#e9d5ff" font-size="9.5" text-anchor="middle">Vane [1..n] + crewAI</text>
      <text x="303" y="98" fill="#fde047" font-size="9" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">[NO ES ASESORÍA FORMAL]</text>

      <line x1="390" y1="67" x2="420" y2="67" stroke="#94a3b8" stroke-width="2" />
      <polygon points="420,62 428,67 420,72" fill="#94a3b8" />

      <rect x="428" y="24" width="172" height="86" rx="9" fill="#0f172a" stroke="#f59e0b" stroke-width="1.5" />
      <text x="514" y="45" fill="#fcd34d" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">3. COMPUERTA HUMANA</text>
      <text x="514" y="65" fill="#ffffff" font-size="12" text-anchor="middle" font-weight="700">Revisión Profesional</text>
      <text x="514" y="83" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Abogado Senior (SSO/AD)</text>
      <text x="514" y="98" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Valida fuentes y fondo</text>

      <line x1="600" y1="48" x2="656" y2="48" stroke="#34d399" stroke-width="2" />
      <polygon points="656,43 664,48 656,53" fill="#34d399" />
      <rect x="664" y="14" width="276" height="60" rx="9" fill="#064e3b" stroke="#34d399" stroke-width="1.5" />
      <text x="802" y="34" fill="#6ee7b7" font-size="9" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">APROBADO CON FIRMA DE DIRECTORIO</text>
      <text x="802" y="52" fill="#ffffff" font-size="12" text-anchor="middle" font-weight="700">Asesoría Formal Emitida</text>
      <text x="802" y="66" fill="#d1fae5" font-size="9.5" text-anchor="middle">Hash SHA-256 + ID Revisor sellado en Blnk</text>

      <path d="M 600 88 L 632 88 L 632 118 L 656 118" fill="none" stroke="#fb7185" stroke-width="2" />
      <polygon points="656,113 664,118 656,123" fill="#fb7185" />
      <rect x="664" y="88" width="276" height="60" rx="9" fill="#4c0519" stroke="#fb7185" stroke-width="1.5" />
      <text x="802" y="108" fill="#fda4af" font-size="9" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">EXCEPCIÓN / DEVOLUCIÓN TRAZADA</text>
      <text x="802" y="126" fill="#ffffff" font-size="12" text-anchor="middle" font-weight="700">Excepción Legal Registrada</text>
      <text x="802" y="140" fill="#ffe4e6" font-size="9.5" text-anchor="middle">Motivo, plazo y responsable en bitácora Blnk</text>

      <rect x="18" y="166" width="922" height="44" rx="8" fill="#1c1917" stroke="#f59e0b" stroke-dasharray="4 3" />
      <text x="479" y="185" fill="#fbbf24" font-size="10" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">BITÁCORA INMUTABLE EN BLNK LEDGER + POSTGRESQL 16 (APPEND-ONLY)</text>
      <text x="479" y="201" fill="#e7e5e4" font-size="9.8" text-anchor="middle">Registra Fecha/Hora UTC-5 · Usuario AD/LDAP · Radicado Judicial · Hash de Versión · Autorización o Excepción (sin sobrescritura)</text>
    </svg>
  </div>

  <table>
    <thead>
      <tr>
        <th style="width:30%;">Requisito del Cliente</th>
        <th style="width:24%;">Solución OSS Atlas</th>
        <th style="width:46%;">Mecanismo Técnico que lo Garantiza</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Normas, jurisprudencia y doctrina con citas verificables</strong></td>
        <td>Vane (ex-Perplexica)</td>
        <td>Metabúsqueda privada SearXNG + RAG sobre PDFs locales + Ollama con referencias numeradas clicables <code>[1][2]</code>.</td>
      </tr>
      <tr>
        <td><strong>Audiencias y juntas sin riesgo de confidencialidad</strong></td>
        <td>Meetily AI Assistant</td>
        <td>Transcripción local Whisper/Parakeet sin bots en llamadas; actas con acuerdos y términos por radicado.</td>
      </tr>
      <tr>
        <td><strong>Distinguir borrador de asesoría formal y facilitar revisión</strong></td>
        <td>crewAI Orchestrator</td>
        <td>Agentes con roles separados (Investigador, Redactor, Auditor) + aprobación humana obligatoria (Human-in-the-Loop).</td>
      </tr>
      <tr>
        <td><strong>Historial de autorizaciones, intervenciones y excepciones</strong></td>
        <td>Blnk Ledger Core</td>
        <td>Asientos inmutables (append-only) con usuario AD, timestamp, hash documental y control contable de gastos/honorarios.</td>
      </tr>
      <tr>
        <td><strong>Directorios corporativos y despachos regionales</strong></td>
        <td>PostgreSQL 16 + SSO</td>
        <td>Puente OIDC/LDAP (Keycloak/Authentik) contra Active Directory/Entra ID + catálogo de radicados y juzgados.</td>
      </tr>
      <tr>
        <td><strong>Evitar pérdidas de información</strong></td>
        <td>Torre PYME DDR5 ECC</td>
        <td>RAM ECC anti-corrupción, RAID 1/10 redundante, UPS senoidal pura y respaldo cifrado externo 3-2-1.</td>
      </tr>
    </tbody>
  </table>

  <!-- ==================== SECCIÓN 3 ==================== -->
  <div class="page-break"></div>
  <div class="sec-kicker">Sección 03 · Análisis Detallado de Software y Costos</div>
  <h2>3. Características, uso diario y costos reales de las 4 soluciones</h2>

  <div class="tool-card emerald">
    <div class="tool-header">
      <div>
        <div class="tool-name">3.1 Vane (antes Perplexica) AI Search</div>
        <div class="tool-meta">Repo: ItzCrazyKns/Vane · Capa 4 · TypeScript / SearXNG / Ollama</div>
      </div>
      <div>
        <span class="pill green">MIT</span>
        <span class="pill">Health 95.8%</span>
        <span class="pill">RRF 0.0161</span>
      </div>
    </div>
    <div class="grid-3" style="margin:0;">
      <div class="card">
        <div class="card-title">Características</div>
        <p>Buscador conversacional privado tipo Perplexity. Combina <strong>SearXNG</strong> (sin rastreo) y modelos locales <strong>Ollama</strong>, entregando citas numeradas con enlace directo y búsqueda sobre PDFs propios.</p>
      </div>
      <div class="card">
        <div class="card-title">Cómo se usa</div>
        <p>El abogado consulta en lenguaje natural (ej. vigencia de artículos en SUIN-Juriscol o sentencias de la Corte Constitucional) y valida cada cita directamente en la fuente original antes de redactar.</p>
      </div>
      <div class="card">
        <div class="card-title">Costo de uso</div>
        <p><strong>$0 USD en licencia (MIT)</strong> y $0/consulta con Ollama local. Opcionalmente permite API externa (~$10–$35/mes). Frente a Perplexity Pro ($20/usuario/mes), ahorra <strong>$2,400 USD/año</strong> para 10 abogados.</p>
      </div>
    </div>
  </div>

  <div class="tool-card cyan">
    <div class="tool-header">
      <div>
        <div class="tool-name">3.2 Meetily AI Meeting Assistant</div>
        <div class="tool-meta">Repo: Zackriya-Solutions/meetily · Capa 4 · Rust / Whisper / Parakeet / Ollama</div>
      </div>
      <div>
        <span class="pill green">MIT</span>
        <span class="pill">Health 95.45%</span>
        <span class="pill">RRF 0.0296</span>
      </div>
    </div>
    <div class="grid-3" style="margin:0;">
      <div class="card">
        <div class="card-title">Características</div>
        <p>Transcripción y minutas 100% locales en Rust con Whisper/Parakeet. <strong>No mete bots externos</strong> a las audiencias ni sube audios confidenciales a servidores de terceros.</p>
      </div>
      <div class="card">
        <div class="card-title">Cómo se usa</div>
        <p>Captura audiencias virtuales de la Rama Judicial, comités jurídicos o entrevistas con clientes, produciendo transcripciones con marcas de tiempo, compromisos y excepciones vinculadas al radicado.</p>
      </div>
      <div class="card">
        <div class="card-title">Costo de uso</div>
        <p><strong>$0 USD en licencia (MIT)</strong> sin límite de minutos. Alternativa privada a Granola ($14/usuario/mes) o Fireflies ($19/mes): ahorra <strong>$1,680 a $2,280 USD/año</strong> para 10 abogados.</p>
      </div>
    </div>
  </div>

  <div class="tool-card purple">
    <div class="tool-header">
      <div>
        <div class="tool-name">3.3 crewAI Orchestrator</div>
        <div class="tool-meta">Repo: crewAIInc/crewAI · Capa 4 · Python / Multi-Agente / Human-in-the-Loop</div>
      </div>
      <div>
        <span class="pill green">MIT</span>
        <span class="pill">Health 93.35%</span>
        <span class="pill">RRF 0.0164</span>
      </div>
    </div>
    <div class="grid-3" style="margin:0;">
      <div class="card">
        <div class="card-title">Características</div>
        <p>Framework líder para coordinar equipos de agentes especializados con roles definidos, reglas deterministas (<em>Flows</em>), guardrails anti-alucinación y compuertas de aprobación humana.</p>
      </div>
      <div class="card">
        <div class="card-title">Cómo se usa</div>
        <p>Ejecuta una célula de 3 agentes: <em>Investigador</em> (consulta Vane/pgvector), <em>Redactor</em> (genera <code>BORRADOR</code> etiquetado) y <em>Auditor</em> (verifica citas y excepciones) antes de enviar al abogado revisor.</p>
      </div>
      <div class="card">
        <div class="card-title">Costo de uso</div>
        <p><strong>$0 USD en framework open source (MIT)</strong>. Aunque existe una nube opcional de pago (<em>CrewAI Enterprise</em>), no se requiere: todo corre gratis en Docker local con Ollama.</p>
      </div>
    </div>
  </div>

  <div class="tool-card amber">
    <div class="tool-header">
      <div>
        <div class="tool-name">3.4 Blnk Financial Ledger Core</div>
        <div class="tool-meta">Repo: blnkfinance/blnk · Capa 3 · Go / PostgreSQL / Redis · Doble Partida Inmutable</div>
      </div>
      <div>
        <span class="pill amber">Apache-2.0</span>
        <span class="pill">Health 94.5%</span>
        <span class="pill">RRF 0.0161</span>
      </div>
    </div>
    <div class="grid-3" style="margin:0;">
      <div class="card">
        <div class="card-title">Características</div>
        <p>Libro mayor inmutable (append-only) con idempotencia estricta y metadatos JSON por asiento. Impide borrados o modificaciones silenciosas: toda corrección queda trazada.</p>
      </div>
      <div class="card">
        <div class="card-title">Cómo aporta al caso jurídico</div>
        <p><strong>Doble función:</strong> 1) Bitácora inmutable de autorizaciones, intervenciones y excepciones por radicado con usuario AD y hash SHA-256; 2) Control contable exacto de anticipos, aranceles y honorarios por proceso.</p>
      </div>
      <div class="card">
        <div class="card-title">Costo de uso</div>
        <p><strong>$0 USD en licencia (Apache-2.0)</strong> auto-hospedado en Docker sobre PostgreSQL local, sin límite de registros (la oferta comercial <em>Blnk Cloud</em> es totalmente opcional).</p>
      </div>
    </div>
  </div>

  <div class="callout sky">
    <strong>Integración de Directorios Corporativos (Active Directory / LDAP / Microsoft Entra ID):</strong>
    Las 4 soluciones operan detrás de un proveedor de identidad Open Source (Keycloak o Authentik con OIDC/SAML) federado
    al directorio corporativo del cliente. Así, los permisos de <em>Paralegal</em>, <em>Abogado Senior</em> y <em>Socio
    Aprobador</em> se heredan automáticamente sin duplicar contraseñas ni perder trazabilidad.
  </div>

  <h3>Cuadro comparativo de costos de software (referencia para 10 abogados)</h3>
  <table>
    <thead>
      <tr>
        <th>Componente del Stack</th>
        <th>Licencia</th>
        <th>Costo Auto-Hospedado</th>
        <th>Equivalente SaaS (10 Usuarios)</th>
        <th>Ahorro Anual Estimado</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Vane (ex-Perplexica)</strong></td>
        <td>MIT</td>
        <td><strong>$0 USD / mes</strong></td>
        <td>Perplexity Pro ($200 / mes)</td>
        <td>$2,400 USD / año</td>
      </tr>
      <tr>
        <td><strong>Meetily AI Assistant</strong></td>
        <td>MIT</td>
        <td><strong>$0 USD / mes</strong></td>
        <td>Granola / Fireflies ($140–$190 / mes)</td>
        <td>$1,680–$2,280 USD / año</td>
      </tr>
      <tr>
        <td><strong>crewAI + Ollama Local</strong></td>
        <td>MIT</td>
        <td><strong>$0 USD / mes</strong></td>
        <td>Orquestador IA Legal SaaS (~$350 / mes)</td>
        <td>$4,200 USD / año</td>
      </tr>
      <tr>
        <td><strong>Blnk Ledger + PG16/SSO</strong></td>
        <td>Apache-2.0</td>
        <td><strong>$0 USD / mes</strong></td>
        <td>Cloud DB + Auditoría/Billing (~$250 / mes)</td>
        <td>$3,000 USD / año</td>
      </tr>
      <tr class="highlight">
        <td colspan="2">TOTAL SOLO SOFTWARE (10 ABOGADOS)</td>
        <td>$0 USD / mes</td>
        <td>~$940–$990 USD / mes</td>
        <td>+$11,280 USD / año</td>
      </tr>
    </tbody>
  </table>
  <p class="small-note">
    * Nota: El modelo base conservador de OSS Atlas (~$540 USD/mes equivalente nube) calcula un despliegue inicial de
    3–6 usuarios. Al escalar a 10 o más abogados, el software sigue costando $0 USD en licencias, disparando el ahorro.
  </p>

  <!-- ==================== SECCIÓN 4 ==================== -->
  <div class="page-break"></div>
  <div class="sec-kicker">Sección 04 · Capa 0: Hardware Físico e Instalación en Oficina</div>
  <h2>4. Hardware recomendado y necesidades físicas en Colombia</h2>

  <p>
    Para alojar la base transaccional PostgreSQL 16 + pgvector, las bitácoras inmutables Blnk, la federación de
    directorio y los agentes IA con máxima fiabilidad, OSS Atlas recomendó el <strong>Nivel 2: Servidor Torre PYME
    (DDR5 ECC Enterprise Tower — $1,950 USD)</strong>, con referentes corporativos como <strong>Dell PowerEdge T160 /
    T360</strong> o <strong>Lenovo ThinkSystem ST50 V3</strong>.
  </p>

  <table>
    <thead>
      <tr>
        <th style="width:24%;">Componente Físico</th>
        <th style="width:40%;">Especificación Recomendada (Torre PYME)</th>
        <th style="width:36%;">Por qué es clave para el despacho jurídico</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>CPU Server Grade</strong></td>
        <td>Intel Xeon E-2400 / Xeon 6300 / AMD EPYC 4004-4005 (8C/16T a 16C/32T)</td>
        <td>Diseñado para operación continua 24/7 con estabilidad térmica y alta concurrencia en bases de datos.</td>
      </tr>
      <tr>
        <td><strong>Memoria RAM ECC</strong></td>
        <td>64 GB – 128 GB DDR5 ECC Unbuffered (4400–5600 MT/s)</td>
        <td>La corrección ECC detecta y repara errores de bit en memoria, erradicando corrupción silenciosa en bitácoras y expedientes.</td>
      </tr>
      <tr>
        <td><strong>Almacenamiento RAID</strong></td>
        <td>2× 2 TB NVMe Enterprise + 2× 4 TB SATA/SAS (RAID 1/10)</td>
        <td>Velocidad NVMe para búsquedas vectoriales y redundancia física: si un disco falla, no se pierde información.</td>
      </tr>
      <tr>
        <td><strong>Red &amp; Gestión Remota</strong></td>
        <td>Dual 1 GbE / 2.5 GbE + Puerto iDRAC / XCC2 / IPMI</td>
        <td>Permite mantenimiento y recuperación remota de hardware sin desplazar un ingeniero a la oficina.</td>
      </tr>
      <tr>
        <td><strong>Chasis &amp; Expansión</strong></td>
        <td>Torre compacta silenciosa (17L · 25–32 dB) + PCIe Gen 5/4</td>
        <td>Convive en oficina sin cuarto frío y permite agregar una tarjeta GPU dedicada si crece la demanda de IA.</td>
      </tr>
    </tbody>
  </table>

  <div class="figure-box">
    <img src="${officeImg}" alt="Instalación física de servidor torre y UPS en oficina jurídica" />
    <div class="figure-cap">
      <strong>Instalación física real:</strong> Torre compacta (17L) + UPS senoidal pura en espacio ventilado, conectada por
      cable Cat6 al switch de la oficina para atender múltiples abogados en paralelo y sedes regionales por VPN cifrada.
    </div>
  </div>

  <h3>Checklist de necesidades físicas para instalar la solución en oficina (Colombia)</h3>
  <div class="grid-2">
    <div class="card">
      <div class="card-title">1. Energía regulada + UPS obligatoria</div>
      <p>Consumo real: <strong>130W–240W</strong> (~$110,000 a $180,000 COP/mes operando 24/7). Exige tomacorriente con <strong>polo a tierra real</strong> y una <strong>UPS de onda senoidal pura (1000VA–1500VA, ~$220 USD)</strong> conectada por USB para apagado ordenado automático ante cortes eléctricos.</p>
    </div>
    <div class="card">
      <div class="card-title">2. Espacio, ventilación y temperatura</div>
      <p>No requiere cuarto frío industrial. Basta un mueble seguro con llave o rincón elevado del piso (18 × 36 × 38 cm), con 15–20 cm libres de ventilación y ambiente entre <strong>18 °C y 28 °C</strong> (ventilación natural en Bogotá/Medellín o A/C normal de oficina en Cali/Costa).</p>
    </div>
    <div class="card">
      <div class="card-title">3. Red cableada Cat6 y VPN regional</div>
      <p>Conexión directa por <strong>cable Ethernet Cat6</strong> al switch Gigabit (nunca Wi-Fi). Para abogados en despachos judiciales de otras regiones: túnel cifrado <strong>WireGuard / Tailscale</strong> sin abrir puertos riesgosos. Internet sugerido: fibra simétrica 100–300 Mbps.</p>
    </div>
    <div class="card">
      <div class="card-title">4. Acústica, seguridad física y Respaldo 3-2-1</div>
      <p>Ruido bajo (<strong>25–32 dB</strong>, como biblioteca). Activar cifrado de disco <strong>LUKS</strong>, acceso físico restringido y copia nocturna cifrada AES-256 (Restic) hacia disco externo + almacenamiento S3 cifrado (~$5–$10/mes) para blindaje total contra robo o incendio.</p>
    </div>
  </div>

  <div class="svg-box">
    <div class="svg-title">Diagrama 4 · Topología Física de Oficina y Conectividad a Despachos Regionales</div>
    <svg viewBox="0 0 960 225" style="width:100%; height:auto; display:block;">
      <rect x="0" y="0" width="960" height="225" rx="10" fill="#071124" />
      <rect x="20" y="24" width="168" height="96" rx="9" fill="#1c1917" stroke="#f59e0b" stroke-width="1.5" />
      <text x="104" y="45" fill="#fbbf24" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">PROTECCIÓN ELÉCTRICA</text>
      <text x="104" y="65" fill="#ffffff" font-size="12" text-anchor="middle" font-weight="700">UPS Senoidal Pura</text>
      <text x="104" y="83" fill="#d6d3d1" font-size="9.5" text-anchor="middle">1000VA–1500VA + Tierra</text>
      <text x="104" y="99" fill="#d6d3d1" font-size="9.5" text-anchor="middle">Apagado USB automático</text>

      <line x1="188" y1="72" x2="224" y2="72" stroke="#f59e0b" stroke-width="2.5" />

      <rect x="224" y="16" width="224" height="112" rx="10" fill="#082f49" stroke="#22d3ee" stroke-width="1.8" />
      <text x="336" y="37" fill="#67e8f9" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">SERVIDOR ON-PREMISE (17L)</text>
      <text x="336" y="57" fill="#ffffff" font-size="13" text-anchor="middle" font-weight="700">Torre PYME DDR5 ECC</text>
      <text x="336" y="76" fill="#bae6fd" font-size="10" text-anchor="middle">Xeon / EPYC · 64–128 GB ECC</text>
      <text x="336" y="92" fill="#bae6fd" font-size="10" text-anchor="middle">RAID 1/10 · 130–240W · 25–32 dB</text>
      <text x="336" y="110" fill="#34d399" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle">Ambiente 18°C–28°C (sin cuarto frío)</text>

      <line x1="448" y1="72" x2="498" y2="72" stroke="#22d3ee" stroke-width="2.5" />
      <text x="473" y="64" fill="#67e8f9" font-size="9" font-family="Consolas,monospace" text-anchor="middle">Cat6</text>

      <rect x="498" y="28" width="154" height="88" rx="9" fill="#0f172a" stroke="#64748b" stroke-width="1.5" />
      <text x="575" y="49" fill="#94a3b8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">RED CORPORATIVA</text>
      <text x="575" y="69" fill="#ffffff" font-size="12" text-anchor="middle" font-weight="700">Switch Gigabit</text>
      <text x="575" y="86" fill="#cbd5e1" font-size="9.5" text-anchor="middle">VLAN Datos + VLAN IPMI</text>
      <text x="575" y="101" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Fibra 100–300 Mbps</text>

      <line x1="652" y1="54" x2="706" y2="54" stroke="#38bdf8" stroke-width="2" />
      <path d="M 652 92 L 678 92 L 678 168 L 706 168" fill="none" stroke="#c084fc" stroke-width="2" />

      <rect x="706" y="16" width="234" height="86" rx="9" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5" />
      <text x="823" y="36" fill="#38bdf8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">OFICINA PRINCIPAL (LAN)</text>
      <text x="823" y="55" fill="#ffffff" font-size="11.5" text-anchor="middle" font-weight="700">Múltiples Abogados en Paralelo</text>
      <text x="823" y="73" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Portátiles Windows/Mac (Navegador)</text>
      <text x="823" y="89" fill="#6ee7b7" font-size="9.5" text-anchor="middle">5–15 usuarios CPU · 15–35+ con GPU</text>

      <rect x="706" y="120" width="234" height="88" rx="9" fill="#1e1b4b" stroke="#c084fc" stroke-width="1.5" />
      <text x="823" y="140" fill="#d8b4fe" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">DESPACHOS REGIONALES</text>
      <text x="823" y="159" fill="#ffffff" font-size="11.5" text-anchor="middle" font-weight="700">VPN Cifrada (WireGuard)</text>
      <text x="823" y="177" fill="#e9d5ff" font-size="9.5" text-anchor="middle">Acceso remoto seguro sin abrir puertos</text>
      <text x="823" y="193" fill="#e9d5ff" font-size="9.5" text-anchor="middle">Autenticación vía AD / LDAP / Entra ID</text>

      <line x1="336" y1="128" x2="336" y2="152" stroke="#34d399" stroke-width="2" stroke-dasharray="4 3" />
      <rect x="20" y="152" width="632" height="56" rx="9" fill="#064e3b" stroke="#34d399" />
      <text x="336" y="174" fill="#6ee7b7" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">RESPALDO AUTOMÁTICO 3-2-1 CIFRADO (AES-256 · RESTIC) + CONSUMO ELÉCTRICO CO</text>
      <text x="336" y="193" fill="#ffffff" font-size="10" text-anchor="middle">Copia nocturna a disco externo rotativo + nube S3 cifrada (~$5–$10/mes) │ Consumo luz 24/7: ~$110k–$180k COP/mes</text>
    </svg>
  </div>

  <!-- ==================== SECCIÓN 5 & 6 ==================== -->
  <div class="page-break"></div>
  <div class="sec-kicker">Sección 05 · Capacidad Real Multiusuario</div>
  <h2>5. ¿Es uso particular o cuántos usuarios pueden trabajar en paralelo?</h2>

  <div class="callout emerald">
    <strong>Conclusión clara: NO es de uso particular (1 persona).</strong> Es una arquitectura corporativa
    <strong>multiusuario cliente-servidor</strong>. Todo el equipo jurídico se conecta simultáneamente desde sus
    portátiles actuales (navegador web en oficina o vía VPN desde cualquier ciudad de Colombia), autenticándose con su
    directorio corporativo.
  </div>

  <p>
    Para proyectar la experiencia real del despacho con total transparencia técnica, distinguimos la <strong>carga
    transaccional</strong> (expedientes, bitácoras Blnk, revisiones y búsquedas en PostgreSQL: 25 a 50+ usuarios
    simultáneos sin esfuerzo) de la <strong>inferencia de IA local</strong> (Ollama + crewAI + Whisper), que depende de
    si el servidor corre solo en CPU o añade una GPU dedicada en su ranura PCIe disponible:
  </p>

  <table>
    <thead>
      <tr>
        <th style="width:26%;">Escenario de Hardware</th>
        <th style="width:15%;">Inversión Est.</th>
        <th style="width:16%;">Firma Ideal</th>
        <th style="width:18%;">Web / Bitácora en Paralelo</th>
        <th style="width:25%;">Consultas IA (LLM) Simultáneas</th>
      </tr>
    </thead>
    <tbody>
      <tr class="cyan-hl">
        <td><strong>A. Torre PYME Base (Solo CPU)</strong><br/>Xeon E-2400 / EPYC · 64–128 GB ECC</td>
        <td><strong>$1,950 USD</strong></td>
        <td>3 a 12 abogados (Boutique)</td>
        <td>25 a 40 usuarios simultáneos</td>
        <td><strong>1–2 en paralelo</strong> (cola de 15–40 seg con modelos 7B–8B cuantizados + 1–2 audios Meetily).</td>
      </tr>
      <tr>
        <td><strong>B. Torre PYME + GPU PCIe</strong><br/>Misma torre + GPU 16–24 GB VRAM</td>
        <td><strong>~$2,550–$3,050 USD</strong></td>
        <td>12 a 35 abogados (Mediana)</td>
        <td>50+ usuarios simultáneos</td>
        <td><strong>4–8 en paralelo</strong> en ~3–6 seg por respuesta + transcripción Whisper casi instantánea.</td>
      </tr>
      <tr>
        <td><strong>C. Nivel 4: AI Workstation</strong><br/>GPU 32 GB GDDR7 / 128 GB Unif.</td>
        <td><strong>$4,250 USD</strong></td>
        <td>35 a 80+ abogados (Alta IA)</td>
        <td>80–100+ usuarios simultáneos</td>
        <td><strong>10–15+ en paralelo</strong> con modelos jurídicos de 32B–70B y múltiples agentes crewAI.</td>
      </tr>
    </tbody>
  </table>

  <div class="callout amber">
    <strong>Escalamiento sin desperdicio:</strong> El cliente puede iniciar hoy con el <strong>Escenario A ($1,950 USD)</strong>
    y, cuando crezca el volumen de consultas simultáneas, insertar una tarjeta GPU en la ranura PCIe Gen 5/4 del mismo
    servidor sin reemplazar su inversión inicial.
  </div>

  <div class="sec-kicker" style="margin-top: 10px;">Sección 06 · Retorno de Inversión y Hoja de Ruta</div>
  <h2>6. ROI financiero a 24 meses y plan de adopción en 4 semanas</h2>

  <!-- SVG Diagram 3: ROI + Radar -->
  <div class="svg-box">
    <div class="svg-title">Diagrama 3 · Curva de Costo Acumulado (24 Meses) y Perfil Radar de Hardware Capa 0</div>
    <svg viewBox="0 0 960 275" style="width:100%; height:auto; display:block;">
      <rect x="0" y="0" width="960" height="275" rx="10" fill="#071124" />
      <text x="28" y="28" fill="#ffffff" font-size="12" font-weight="700">Gasto Acumulado USD (0 a 24 Meses)</text>
      <text x="28" y="44" fill="#94a3b8" font-size="9.5">Torre PYME ($1,950) + UPS ($220) + Energía CO ($35/mes) vs. Nube/SaaS ($540/mes)</text>

      <!-- Grid -->
      <line x1="76" y1="225" x2="575" y2="225" stroke="#1e293b" />
      <text x="68" y="229" fill="#64748b" font-size="9.5" font-family="Consolas,monospace" text-anchor="end">$0</text>
      <line x1="76" y1="172" x2="575" y2="172" stroke="#1e293b" />
      <text x="68" y="176" fill="#64748b" font-size="9.5" font-family="Consolas,monospace" text-anchor="end">$5,000</text>
      <line x1="76" y1="119" x2="575" y2="119" stroke="#1e293b" />
      <text x="68" y="123" fill="#64748b" font-size="9.5" font-family="Consolas,monospace" text-anchor="end">$10,000</text>
      <line x1="76" y1="66" x2="575" y2="66" stroke="#1e293b" />
      <text x="68" y="70" fill="#64748b" font-size="9.5" font-family="Consolas,monospace" text-anchor="end">$15,000</text>

      <!-- X Labels -->
      <text x="76" y="244" fill="#94a3b8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle">M0</text>
      <text x="159" y="244" fill="#94a3b8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle">M4</text>
      <text x="242" y="244" fill="#94a3b8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle">M8</text>
      <text x="325" y="244" fill="#94a3b8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle">M12</text>
      <text x="408" y="244" fill="#94a3b8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle">M16</text>
      <text x="491" y="244" fill="#94a3b8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle">M20</text>
      <text x="575" y="244" fill="#94a3b8" font-size="9.5" font-family="Consolas,monospace" text-anchor="middle">M24</text>

      <!-- Cloud Line: 0 -> 12960 (y = 225 - (12960/15000)*159 = 87.6) -->
      <polyline fill="none" stroke="#fb7185" stroke-width="3" points="76,225 575,87.6" />
      <circle cx="575" cy="87.6" r="4.5" fill="#fb7185" />
      <text x="565" y="78" fill="#fda4af" font-size="10.5" font-weight="700" text-anchor="end">Nube + SaaS: $12,960</text>

      <!-- On-Premise Line: 2170 (y=202) -> 3010 (y=193) -->
      <polyline fill="none" stroke="#22d3ee" stroke-width="3" points="76,202 575,193" />
      <circle cx="575" cy="193" r="4.5" fill="#22d3ee" />
      <text x="565" y="184" fill="#67e8f9" font-size="10.5" font-weight="700" text-anchor="end">Torre PYME + UPS + Luz: $3,010</text>

      <!-- Break-even -->
      <line x1="164" y1="68" x2="164" y2="225" stroke="#34d399" stroke-width="1.5" stroke-dasharray="4 3" />
      <circle cx="164" cy="200.4" r="5" fill="#34d399" stroke="#020617" stroke-width="1.5" />
      <rect x="174" y="122" width="144" height="38" rx="7" fill="#064e3b" stroke="#34d399" />
      <text x="246" y="138" fill="#6ee7b7" font-size="9" font-family="Consolas,monospace" text-anchor="middle" font-weight="700">PUNTO DE EQUILIBRIO</text>
      <text x="246" y="152" fill="#ffffff" font-size="10" text-anchor="middle" font-weight="700">3.6 a 4.3 meses</text>

      <!-- Right Panel Radar Bars -->
      <rect x="610" y="18" width="330" height="238" rx="10" fill="#0f172a" stroke="#334155" />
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

      <text x="628" y="246" fill="#94a3b8" font-size="9.5">Ahorro neto acumulado a 24 meses: &gt;$9,900 USD</text>
    </svg>
  </div>

  <h3>Plan de adopción e implementación en 4 semanas</h3>
  <div class="grid-4">
    <div class="card">
      <div class="card-title" style="color:#b45309;">SEMANA 1 · Capa 0</div>
      <p>Instalación Torre PYME + UPS senoidal, RAID 1/10, cifrado LUKS, Docker, VPN WireGuard y conexión AD/LDAP.</p>
    </div>
    <div class="card">
      <div class="card-title" style="color:#0369a1;">SEMANA 2 · Vane + Meetily</div>
      <p>Despliegue Vane + SearXNG + Ollama local, indexación de normativa/doctrina y pruebas de audiencias en Meetily.</p>
    </div>
    <div class="card">
      <div class="card-title" style="color:#6d28d9;">SEMANA 3 · crewAI + Blnk</div>
      <p>Creación de agentes, etiqueta obligatoria Borrador vs. Asesoría Formal y activación de bitácoras inmutables Blnk.</p>
    </div>
    <div class="card">
      <div class="card-title" style="color:#047857;">SEMANA 4 · Piloto</div>
      <p>Piloto con 3–5 abogados sobre radicados regionales reales, simulacro de backup 3-2-1 y salida a producción.</p>
    </div>
  </div>

  <div class="callout sky" style="margin-top:10px;">
    <strong>Conclusión para la dirección del despacho:</strong> Con una inversión única de <strong>$1,950 USD</strong> en
    hardware corporativo (+~$220 USD en UPS), el estudio obtiene un asistente jurídico soberano con citas verificables,
    separación formal de borradores, bitácoras inmutables de auditoría y soporte multiusuario para todo su equipo —con
    <strong>$0 USD en licencias de software</strong>, cumplimiento sólido de la Ley 1581 de 2012 y retorno completo en
    menos de 4 meses.<br/><br/>
    <strong>Plataforma Open Source:</strong> https://ossatlas.iotdico.com · <strong>Autor:</strong> EdisonPEÑA (Iotdico) ·
    <strong>Transparencia:</strong> Hardware referenciado mediante el programa ético Amazon Associates (<code>iotdico-20</code>) sin costo adicional para el cliente.
  </div>

</body>
</html>`;

  const outputPdfPath = path.join(
    frontendDir,
    "public",
    "blog",
    "oss-atlas-asistente-juridico-colombia.pdf"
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
          <span><strong>OSS Atlas</strong> · Blog B2B — Artículo #01 (Colombia)</span>
          <span>Asistente de Consulta Jurídica 100% Open Source</span>
        </div>`,
      footerTemplate: `
        <div style="width:100%; font-size:7.5pt; font-family:Segoe UI,sans-serif; color:#64748b; padding:0 14mm; display:flex; justify-content:space-between;">
          <span>EdisonPEÑA (Iotdico) · https://ossatlas.iotdico.com · Licencias MIT / Apache-2.0</span>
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
