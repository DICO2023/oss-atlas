import React from "react";

export function EndToEndArchitectureDiagram() {
  return (
    <figure className="my-8 rounded-2xl border border-cyan-500/25 bg-slate-950/90 p-4 sm:p-6 shadow-2xl shadow-cyan-950/20">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400">
            Diagrama 1 · Arquitectura Integral OSS Atlas
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white">
            Articulación de las 4 Soluciones Open Source sobre Hardware On-Premise (Capa 0)
          </h4>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
          Health Score Promedio: 94.8% · 0% Lock-In
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 980 540"
          className="w-full min-w-[700px] h-auto"
          role="img"
          aria-label="Diagrama de arquitectura end-to-end del Asistente Jurídico en Colombia con Meetily, Vane, crewAI y Blnk Ledger sobre Servidor Torre PYME DDR5 ECC"
        >
          <defs>
            <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#071124" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
            <linearGradient id="cyanBox" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#083344" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="emeraldBox" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#064e3b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="purpleBox" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b0764" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="amberBox" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#451a03" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <marker
              id="arrowCyan"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee" />
            </marker>
            <marker
              id="arrowAmber"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
            </marker>
          </defs>

          <rect x="0" y="0" width="980" height="540" rx="16" fill="url(#bgGrad)" stroke="#1e293b" strokeWidth="1.5" />

          {/* Top Bar: Users & Corporate Directory */}
          <rect x="24" y="20" width="932" height="72" rx="12" fill="#0f172a" stroke="#334155" strokeDasharray="5 4" />
          <text x="44" y="42" fill="#94a3b8" fontSize="11" fontFamily="monospace" fontWeight="700">
            ENTORNO OPERATIVO EN COLOMBIA · ACCESO MULTIUSUARIO AUTENTICADO
          </text>
          <rect x="44" y="50" width="275" height="30" rx="8" fill="#1e293b" stroke="#38bdf8" strokeOpacity="0.45" />
          <text x="181" y="69" fill="#e2e8f0" fontSize="11.5" textAnchor="middle" fontWeight="600">
            Abogados &amp; Socios Revisores (Web / VPN)
          </text>
          <rect x="342" y="50" width="295" height="30" rx="8" fill="#1e293b" stroke="#34d399" strokeOpacity="0.45" />
          <text x="489" y="69" fill="#e2e8f0" fontSize="11.5" textAnchor="middle" fontWeight="600">
            Directorio Corporativo (AD / LDAP / Entra ID)
          </text>
          <rect x="660" y="50" width="276" height="30" rx="8" fill="#1e293b" stroke="#fbbf24" strokeOpacity="0.45" />
          <text x="798" y="69" fill="#e2e8f0" fontSize="11.5" textAnchor="middle" fontWeight="600">
            Radicados · Despachos Judiciales Regionales
          </text>

          {/* Vertical connector arrows down to workflow */}
          <line x1="181" y1="92" x2="181" y2="124" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#arrowCyan)" />
          <line x1="489" y1="92" x2="489" y2="124" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#arrowCyan)" />
          <line x1="798" y1="92" x2="798" y2="124" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrowAmber)" />

          {/* Middle Section: The 4 OSS Solutions Pipeline */}
          <rect x="24" y="128" width="932" height="205" rx="14" fill="#0b1326" stroke="#1e3a5f" strokeWidth="1.2" />
          <text x="44" y="150" fill="#22d3ee" fontSize="11" fontFamily="monospace" fontWeight="700">
            CAPAS 3 Y 4 · FLUJO ORQUESTADO DE LAS 4 SOLUCIONES OPEN SOURCE (MIT / APACHE-2.0)
          </text>

          {/* Box 1: Meetily */}
          <rect x="44" y="166" width="202" height="148" rx="12" fill="url(#cyanBox)" stroke="#22d3ee" strokeWidth="1.5" />
          <text x="58" y="188" fill="#67e8f9" fontSize="10" fontFamily="monospace" fontWeight="700">
            PASO 1 · CAPTURA LOCAL (MIT)
          </text>
          <text x="58" y="208" fill="#ffffff" fontSize="14" fontWeight="700">
            Meetily AI Assistant
          </text>
          <text x="58" y="227" fill="#cbd5e1" fontSize="10.5">
            • Audiencias virtuales y juntas
          </text>
          <text x="58" y="244" fill="#cbd5e1" fontSize="10.5">
            • Whisper / Parakeet local
          </text>
          <text x="58" y="261" fill="#cbd5e1" fontSize="10.5">
            • Sin bots ni nubes externas
          </text>
          <rect x="58" y="278" width="174" height="22" rx="6" fill="#020617" stroke="#22d3ee" strokeOpacity="0.4" />
          <text x="145" y="293" fill="#67e8f9" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
            Health 95.45% · RRF 0.0296
          </text>

          {/* Arrow 1 -> 2 */}
          <line x1="246" y1="240" x2="274" y2="240" stroke="#22d3ee" strokeWidth="2.2" markerEnd="url(#arrowCyan)" />

          {/* Box 2: Vane */}
          <rect x="278" y="166" width="202" height="148" rx="12" fill="url(#emeraldBox)" stroke="#34d399" strokeWidth="1.5" />
          <text x="292" y="188" fill="#6ee7b7" fontSize="10" fontFamily="monospace" fontWeight="700">
            PASO 2 · BÚSQUEDA + CITAS (MIT)
          </text>
          <text x="292" y="208" fill="#ffffff" fontSize="14" fontWeight="700">
            Vane (ex-Perplexica)
          </text>
          <text x="292" y="227" fill="#cbd5e1" fontSize="10.5">
            • Normas, fallos y doctrina CO
          </text>
          <text x="292" y="244" fill="#cbd5e1" fontSize="10.5">
            • SearXNG + Ollama + PDFs
          </text>
          <text x="292" y="261" fill="#cbd5e1" fontSize="10.5">
            • Citas numeradas verificables
          </text>
          <rect x="292" y="278" width="174" height="22" rx="6" fill="#020617" stroke="#34d399" strokeOpacity="0.4" />
          <text x="379" y="293" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
            Health 95.8% · RRF 0.0161
          </text>

          {/* Arrow 2 -> 3 */}
          <line x1="480" y1="240" x2="508" y2="240" stroke="#22d3ee" strokeWidth="2.2" markerEnd="url(#arrowCyan)" />

          {/* Box 3: crewAI */}
          <rect x="512" y="166" width="202" height="148" rx="12" fill="url(#purpleBox)" stroke="#c084fc" strokeWidth="1.5" />
          <text x="526" y="188" fill="#d8b4fe" fontSize="10" fontFamily="monospace" fontWeight="700">
            PASO 3 · ORQUESTACIÓN (MIT)
          </text>
          <text x="526" y="208" fill="#ffffff" fontSize="14" fontWeight="700">
            crewAI Multi-Agente
          </text>
          <text x="526" y="227" fill="#cbd5e1" fontSize="10.5">
            • Separa BORRADOR vs FORMAL
          </text>
          <text x="526" y="244" fill="#cbd5e1" fontSize="10.5">
            • Valida citas y términos
          </text>
          <text x="526" y="261" fill="#cbd5e1" fontSize="10.5">
            • Compuerta Human-in-the-Loop
          </text>
          <rect x="526" y="278" width="174" height="22" rx="6" fill="#020617" stroke="#c084fc" strokeOpacity="0.4" />
          <text x="613" y="293" fill="#d8b4fe" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
            Health 93.35% · RRF 0.0164
          </text>

          {/* Arrow 3 -> 4 */}
          <line x1="714" y1="240" x2="742" y2="240" stroke="#f59e0b" strokeWidth="2.2" markerEnd="url(#arrowAmber)" />

          {/* Box 4: Blnk */}
          <rect x="746" y="166" width="194" height="148" rx="12" fill="url(#amberBox)" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="760" y="188" fill="#fcd34d" fontSize="10" fontFamily="monospace" fontWeight="700">
            PASO 4 · TRAZABILIDAD (APACHE)
          </text>
          <text x="760" y="208" fill="#ffffff" fontSize="14" fontWeight="700">
            Blnk Ledger Core
          </text>
          <text x="760" y="227" fill="#cbd5e1" fontSize="10.5">
            • Bitácora inmutable de eventos
          </text>
          <text x="760" y="244" fill="#cbd5e1" fontSize="10.5">
            • Autorizaciones y excepciones
          </text>
          <text x="760" y="261" fill="#cbd5e1" fontSize="10.5">
            • Control contable por radicado
          </text>
          <rect x="760" y="278" width="166" height="22" rx="6" fill="#020617" stroke="#f59e0b" strokeOpacity="0.4" />
          <text x="843" y="293" fill="#fcd34d" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
            Health 94.5% · RRF 0.0161
          </text>

          {/* Layer 1-2: Shared Data & Runtime */}
          <rect x="24" y="348" width="932" height="66" rx="12" fill="#0f172a" stroke="#334155" />
          <text x="44" y="370" fill="#38bdf8" fontSize="10.5" fontFamily="monospace" fontWeight="700">
            CAPAS 1–2 · NÚCLEO DE PERSISTENCIA, IDENTIDAD Y MOTOR DE INFERENCIA LOCAL (DOCKER COMPOSE)
          </text>
          <text x="44" y="395" fill="#cbd5e1" fontSize="11.5">
            PostgreSQL 16 + pgvector (halfvec)   │   Redis (Colas &amp; Bloqueos)   │   Ollama (LLM Local) + SearXNG   │   Puente SSO (LDAP / Entra ID / OIDC)
          </text>

          {/* Layer 0: Physical Hardware */}
          <rect x="24" y="428" width="932" height="92" rx="12" fill="#172033" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="44" y="451" fill="#fbbf24" fontSize="11" fontFamily="monospace" fontWeight="700">
            CAPA 0 · HARDWARE FÍSICO ON-PREMISE RECOMENDADO — SERVIDOR TORRE PYME ($1,950 USD · ROI 3.6 MESES)
          </text>
          <text x="44" y="476" fill="#f8fafc" fontSize="12" fontWeight="600">
            Intel Xeon E-2400 / AMD EPYC 4004 · 64–128 GB DDR5 ECC (cero corrupción silenciosa) · RAID 1/10 NVMe + SATA
          </text>
          <text x="44" y="500" fill="#94a3b8" fontSize="11">
            Chasis silencioso 17L (oficina sin cuarto frío) · Dual GbE + iDRAC/IPMI remoto · Ranura PCIe Gen 5/4 para GPU opcional · UPS Senoidal Pura
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 text-xs text-slate-400">
        Fuente: Arquitectura generada por el motor híbrido RRF (k=60) de OSS Atlas con fidelidad verificada sobre repositorios open-source activos.
      </figcaption>
    </figure>
  );
}

export function LegalStateWorkflowDiagram() {
  return (
    <figure className="my-8 rounded-2xl border border-purple-500/25 bg-slate-950/90 p-4 sm:p-6 shadow-xl">
      <div className="mb-4">
        <span className="text-[11px] font-mono uppercase tracking-wider text-purple-300">
          Diagrama 2 · Control de Calidad Jurídico &amp; Trazabilidad
        </span>
        <h4 className="text-base sm:text-lg font-bold text-white">
          Separación Estricta entre Borrador Asistido por IA y Asesoría Formal Aprobada
        </h4>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 960 270"
          className="w-full min-w-[680px] h-auto"
          role="img"
          aria-label="Flujo de estados que separa borradores generados por IA de asesoría jurídica formal aprobada con registro inmutable en Blnk"
        >
          <defs>
            <marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8" />
            </marker>
            <marker id="arrGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
            </marker>
            <marker id="arrRose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#fb7185" />
            </marker>
          </defs>

          <rect x="0" y="0" width="960" height="270" rx="14" fill="#070d1d" stroke="#1e293b" />

          {/* Stage 1 */}
          <rect x="20" y="42" width="160" height="96" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="100" y="66" fill="#38bdf8" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            ESTADO 1
          </text>
          <text x="100" y="88" fill="#ffffff" fontSize="12.5" textAnchor="middle" fontWeight="700">
            Ingesta del Radicado
          </text>
          <text x="100" y="108" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Audio Meetily + Autos
          </text>
          <text x="100" y="123" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Juzgado Regional CO
          </text>

          <line x1="180" y1="90" x2="210" y2="90" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arr2)" />

          {/* Stage 2 */}
          <rect x="214" y="42" width="172" height="96" rx="10" fill="#1e1b4b" stroke="#a855f7" strokeWidth="1.5" />
          <text x="300" y="66" fill="#d8b4fe" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            ESTADO 2 · BORRADOR
          </text>
          <text x="300" y="88" fill="#ffffff" fontSize="12.5" textAnchor="middle" fontWeight="700">
            Borrador con Citas
          </text>
          <text x="300" y="108" fill="#e9d5ff" fontSize="10" textAnchor="middle">
            Marca de agua obligatoria:
          </text>
          <text x="300" y="123" fill="#fde047" fontSize="9.5" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            [NO ES ASESORÍA FORMAL]
          </text>

          <line x1="386" y1="90" x2="416" y2="90" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arr2)" />

          {/* Stage 3 */}
          <rect x="420" y="42" width="176" height="96" rx="10" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="508" y="66" fill="#fcd34d" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            ESTADO 3 · COMPUERTA
          </text>
          <text x="508" y="88" fill="#ffffff" fontSize="12.5" textAnchor="middle" fontWeight="700">
            Revisión Profesional
          </text>
          <text x="508" y="108" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Abogado Senior (SSO / AD)
          </text>
          <text x="508" y="123" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Verifica citas Vane [1..n]
          </text>

          {/* Branch Approved */}
          <path d="M 596 72 L 660 72" stroke="#34d399" strokeWidth="2.2" markerEnd="url(#arrGreen)" />
          <rect x="664" y="24" width="272" height="72" rx="10" fill="#064e3b" stroke="#34d399" strokeWidth="1.8" />
          <text x="800" y="47" fill="#6ee7b7" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            APROBADO CON FIRMA DE DIRECTORIO
          </text>
          <text x="800" y="67" fill="#ffffff" fontSize="13" textAnchor="middle" fontWeight="700">
            Asesoría Formal Emitida
          </text>
          <text x="800" y="84" fill="#d1fae5" fontSize="10" textAnchor="middle">
            Hash SHA-256 + ID Revisor sellado en Blnk
          </text>

          {/* Branch Exception */}
          <path d="M 596 112 L 630 112 L 630 154 L 660 154" fill="none" stroke="#fb7185" strokeWidth="2" markerEnd="url(#arrRose)" />
          <rect x="664" y="116" width="272" height="72" rx="10" fill="#4c0519" stroke="#fb7185" strokeWidth="1.5" />
          <text x="800" y="139" fill="#fda4af" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            EXCEPCIÓN / OBSERVACIÓN TRAZADA
          </text>
          <text x="800" y="159" fill="#ffffff" fontSize="13" textAnchor="middle" fontWeight="700">
            Devolución o Excepción Legal
          </text>
          <text x="800" y="176" fill="#ffe4e6" fontSize="10" textAnchor="middle">
            Motivo, plazo y responsable en bitácora Blnk
          </text>

          {/* Bottom Immutable Audit Trail Bar */}
          <rect x="20" y="208" width="916" height="44" rx="10" fill="#1c1917" stroke="#f59e0b" strokeDasharray="4 3" />
          <text x="478" y="227" fill="#fbbf24" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            BITÁCORA INMUTABLE EN BLNK LEDGER + POSTGRESQL (APPEND-ONLY)
          </text>
          <text x="478" y="243" fill="#d6d3d1" fontSize="10.5" textAnchor="middle">
            Cada transición registra: Fecha/Hora UTC-5 · Usuario AD/LDAP · Radicado Judicial · Hash de Versión · Autorización / Excepción (sin sobrescritura)
          </text>
        </svg>
      </div>
    </figure>
  );
}

export function HardwareRoiComparisonDiagram() {
  return (
    <figure className="my-8 rounded-2xl border border-amber-500/25 bg-slate-950/90 p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Diagrama 3 · Impacto Financiero &amp; Desempeño Físico (Capa 0)
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white">
            Costo Total Acumulado a 24 Meses: Torre PYME On-Premise vs. Nube &amp; SaaS Propietario
          </h4>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300">
          Break-even: 3.6 meses · Ahorro Año 1: +$4,530 USD
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 960 320"
          className="w-full min-w-[660px] h-auto"
          role="img"
          aria-label="Comparativa de costo acumulado a 24 meses entre Servidor Torre PYME On-Premise y servicios SaaS/Nube propietarios, junto a métricas radar de hardware"
        >
          <rect x="0" y="0" width="960" height="320" rx="14" fill="#070d1d" stroke="#1e293b" />

          {/* Left panel: 24-month TCO line chart */}
          <text x="34" y="34" fill="#e2e8f0" fontSize="13" fontWeight="700">
            Curva de Gasto Acumulado (USD · 0 a 24 Meses)
          </text>
          <text x="34" y="51" fill="#94a3b8" fontSize="10.5">
            Incluye Hardware ($1,950) + UPS ($220) + Energía CO (~$35/mes) vs. Nube/SaaS ($540/mes)
          </text>

          {/* Grid lines */}
          {[0, 3000, 6000, 9000, 12000, 15000].map((val, idx) => {
            const y = 260 - idx * 36;
            return (
              <g key={val}>
                <line x1="80" y1={y} x2="590" y2={y} stroke="#1e293b" strokeWidth="1" />
                <text x="72" y={y + 4} fill="#64748b" fontSize="10" fontFamily="monospace" textAnchor="end">
                  ${val.toLocaleString()}
                </text>
              </g>
            );
          })}

          {/* X-axis labels (0, 4, 8, 12, 16, 20, 24 months) */}
          {[0, 4, 8, 12, 16, 20, 24].map((m) => {
            const x = 80 + (m / 24) * 510;
            return (
              <text key={m} x={x} y="282" fill="#94a3b8" fontSize="10" fontFamily="monospace" textAnchor="middle">
                M{m}
              </text>
            );
          })}

          {/* Cloud cumulative line: (0, 0) to (24, 12960) -> y = 260 - (val/15000)*180 */}
          <polyline
            fill="none"
            stroke="#fb7185"
            strokeWidth="3"
            points="80,260 165,234 250,208 335,182 420,156 505,130 590,104.5"
          />
          <circle cx="590" cy="104.5" r="5" fill="#fb7185" />
          <text x="580" y="92" fill="#fda4af" fontSize="11" fontWeight="700" textAnchor="end">
            Nube + SaaS: $12,960
          </text>

          {/* On-Premise cumulative line: M0 = 2170 (HW+UPS), +35/mo -> M24 = 3010 */}
          <polyline
            fill="none"
            stroke="#22d3ee"
            strokeWidth="3"
            points="80,234 165,232.3 250,230.6 335,229 420,227.3 505,225.6 590,223.9"
          />
          <circle cx="590" cy="223.9" r="5" fill="#22d3ee" />
          <text x="580" y="213" fill="#67e8f9" fontSize="11" fontWeight="700" textAnchor="end">
            Torre PYME + UPS + Luz: $3,010
          </text>

          {/* Break-even callout around Month 4 */}
          <line x1="169" y1="78" x2="169" y2="260" stroke="#34d399" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="169" cy="232.2" r="5.5" fill="#34d399" stroke="#020617" strokeWidth="2" />
          <rect x="178" y="138" width="150" height="44" rx="8" fill="#064e3b" stroke="#34d399" strokeOpacity="0.6" />
          <text x="253" y="156" fill="#6ee7b7" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            PUNTO DE EQUILIBRIO
          </text>
          <text x="253" y="172" fill="#ffffff" fontSize="10.5" textAnchor="middle" fontWeight="600">
            3.6 a 4.3 meses
          </text>

          {/* Right panel: Hardware Dimension Scores */}
          <rect x="620" y="24" width="316" height="272" rx="12" fill="#0f172a" stroke="#334155" />
          <text x="640" y="50" fill="#fbbf24" fontSize="11" fontFamily="monospace" fontWeight="700">
            PERFIL RADAR · TORRE PYME (NIVEL 2)
          </text>
          <text x="640" y="68" fill="#cbd5e1" fontSize="11">
            Puntuación de ingeniería OSS Atlas
          </text>

          {[
            { label: "Eficiencia ROI / Costo", score: 90, color: "#34d399" },
            { label: "Almacenamiento NVMe IOPS", score: 88, color: "#22d3ee" },
            { label: "Memoria RAM & DDR5 ECC", score: 86, color: "#38bdf8" },
            { label: "Cómputo CPU Server Grade", score: 82, color: "#a855f7" },
            { label: "Red Dual GbE + IPMI/iDRAC", score: 80, color: "#f59e0b" },
          ].map((metric, i) => {
            const y = 94 + i * 38;
            return (
              <g key={metric.label}>
                <text x="640" y={y} fill="#e2e8f0" fontSize="11" fontWeight="600">
                  {metric.label}
                </text>
                <text x="916" y={y} fill={metric.color} fontSize="11" fontFamily="monospace" fontWeight="700" textAnchor="end">
                  {metric.score}/100
                </text>
                <rect x="640" y={y + 7} width="276" height="9" rx="4.5" fill="#1e293b" />
                <rect x="640" y={y + 7} width={(276 * metric.score) / 100} height="9" rx="4.5" fill={metric.color} />
              </g>
            );
          })}

          <text x="640" y="284" fill="#94a3b8" fontSize="10">
            Ahorro neto estimado en 24 meses: &gt;$9,900 USD
          </text>
        </svg>
      </div>
    </figure>
  );
}

export function OfficePhysicalTopologyDiagram() {
  return (
    <figure className="my-8 rounded-2xl border border-emerald-500/25 bg-slate-950/90 p-4 sm:p-6 shadow-xl">
      <div className="mb-4">
        <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300">
          Diagrama 4 · Topología Física de Oficina &amp; Uso Multiusuario en Paralelo
        </span>
        <h4 className="text-base sm:text-lg font-bold text-white">
          Instalación Física Recomendada en Despacho Jurídico Colombiano (Sin Cuarto Frío)
        </h4>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 960 300"
          className="w-full min-w-[680px] h-auto"
          role="img"
          aria-label="Topología física de instalación del servidor en oficina con UPS senoidal pura, switch gigabit, usuarios en LAN, VPN regional y respaldo 3-2-1"
        >
          <rect x="0" y="0" width="960" height="300" rx="14" fill="#070d1d" stroke="#1e293b" />

          {/* Power & UPS */}
          <rect x="24" y="34" width="170" height="106" rx="10" fill="#1c1917" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="109" y="58" fill="#fbbf24" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            PROTECCIÓN ELÉCTRICA
          </text>
          <text x="109" y="80" fill="#ffffff" fontSize="12.5" textAnchor="middle" fontWeight="700">
            UPS Senoidal Pura
          </text>
          <text x="109" y="99" fill="#d6d3d1" fontSize="10" textAnchor="middle">
            1000VA–1500VA + Polo Tierra
          </text>
          <text x="109" y="116" fill="#d6d3d1" fontSize="10" textAnchor="middle">
            Apagado USB automático
          </text>

          <line x1="194" y1="87" x2="232" y2="87" stroke="#f59e0b" strokeWidth="2.5" />

          {/* Server Tower */}
          <rect x="234" y="24" width="222" height="128" rx="12" fill="#082f49" stroke="#22d3ee" strokeWidth="2" />
          <text x="345" y="48" fill="#67e8f9" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            NÚCLEO ON-PREMISE (17L · 25–32 dB)
          </text>
          <text x="345" y="70" fill="#ffffff" fontSize="13.5" textAnchor="middle" fontWeight="700">
            Servidor Torre PYME ECC
          </text>
          <text x="345" y="90" fill="#bae6fd" fontSize="10.5" textAnchor="middle">
            Xeon E-2400 / EPYC · 64–128GB ECC
          </text>
          <text x="345" y="108" fill="#bae6fd" fontSize="10.5" textAnchor="middle">
            RAID 1/10 (NVMe + SATA) · 130–240W
          </text>
          <text x="345" y="128" fill="#34d399" fontSize="10" fontFamily="monospace" textAnchor="middle">
            Espacio ventilado · 18°C–28°C
          </text>

          {/* Backup 3-2-1 below server */}
          <line x1="345" y1="152" x2="345" y2="192" stroke="#34d399" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="210" y="194" width="270" height="78" rx="10" fill="#064e3b" stroke="#34d399" strokeOpacity="0.7" />
          <text x="345" y="216" fill="#6ee7b7" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            RESPALDO 3-2-1 ANTI-PÉRDIDA
          </text>
          <text x="345" y="236" fill="#ffffff" fontSize="11.5" textAnchor="middle" fontWeight="600">
            Copia Nocturna Cifrada (Restic / AES-256)
          </text>
          <text x="345" y="254" fill="#d1fae5" fontSize="10" textAnchor="middle">
            Disco externo rotativo + S3 cifrado externo
          </text>

          {/* Line to Switch */}
          <line x1="456" y1="87" x2="508" y2="87" stroke="#22d3ee" strokeWidth="2.5" />
          <text x="482" y="79" fill="#67e8f9" fontSize="9" fontFamily="monospace" textAnchor="middle">
            Cat6
          </text>

          {/* Switch / Router */}
          <rect x="510" y="42" width="154" height="92" rx="10" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
          <text x="587" y="66" fill="#94a3b8" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            RED CORPORATIVA
          </text>
          <text x="587" y="88" fill="#ffffff" fontSize="12.5" textAnchor="middle" fontWeight="700">
            Switch Gigabit
          </text>
          <text x="587" y="106" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            VLAN Datos + VLAN IPMI
          </text>
          <text x="587" y="121" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Fibra 100–300 Mbps
          </text>

          {/* Lines to Local Lawyers and Regional VPN */}
          <path d="M 664 70 L 718 70" stroke="#38bdf8" strokeWidth="2" />
          <path d="M 664 106 L 690 106 L 690 218 L 718 218" fill="none" stroke="#c084fc" strokeWidth="2" />

          {/* Local Multi-User Box */}
          <rect x="720" y="24" width="216" height="114" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="828" y="46" fill="#38bdf8" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            OFICINA PRINCIPAL (LAN)
          </text>
          <text x="828" y="68" fill="#ffffff" fontSize="12.5" textAnchor="middle" fontWeight="700">
            Múltiples Abogados en Paralelo
          </text>
          <text x="828" y="88" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            • Portátiles Windows / Mac (Navegador)
          </text>
          <text x="828" y="105" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            • 5–15 usuarios (solo CPU)
          </text>
          <text x="828" y="122" fill="#6ee7b7" fontSize="10" textAnchor="middle">
            • 15–35+ usuarios (+GPU PCIe opcional)
          </text>

          {/* Remote Regional Offices Box */}
          <rect x="720" y="162" width="216" height="110" rx="10" fill="#1e1b4b" stroke="#c084fc" strokeWidth="1.5" />
          <text x="828" y="184" fill="#d8b4fe" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            SEDES &amp; DESPACHOS REGIONALES
          </text>
          <text x="828" y="206" fill="#ffffff" fontSize="12.5" textAnchor="middle" fontWeight="700">
            Túnel VPN Cifrado (WireGuard)
          </text>
          <text x="828" y="226" fill="#e9d5ff" fontSize="10" textAnchor="middle">
            • Abogados litigantes en campo
          </text>
          <text x="828" y="243" fill="#e9d5ff" fontSize="10" textAnchor="middle">
            • Sin exponer servidores a internet
          </text>
          <text x="828" y="260" fill="#e9d5ff" fontSize="10" textAnchor="middle">
            • Acceso por credenciales AD/SSO
          </text>

          {/* Bottom left note */}
          <rect x="24" y="194" width="170" height="78" rx="10" fill="#0f172a" stroke="#334155" />
          <text x="109" y="216" fill="#94a3b8" fontSize="9.5" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            CONSUMO ELÉCTRICO CO
          </text>
          <text x="109" y="238" fill="#ffffff" fontSize="12" textAnchor="middle" fontWeight="700">
            ~$110k–$180k COP
          </text>
          <text x="109" y="256" fill="#94a3b8" fontSize="9.5" textAnchor="middle">
            Operación 24/7 (~$25–$42 USD/mes)
          </text>
        </svg>
      </div>
    </figure>
  );
}
