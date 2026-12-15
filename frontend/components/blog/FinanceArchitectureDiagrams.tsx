import React from "react";

export function FinanceEndToEndDiagram() {
  return (
    <figure className="my-8 rounded-2xl border border-cyan-500/25 bg-slate-950/90 p-4 sm:p-6 shadow-2xl shadow-cyan-950/20">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400">
            Diagrama 1 · Arquitectura Integral de 4 Capas + Capa 0 (OSS Atlas)
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white">
            Departamento Financiero IA Auto-Hospedado: Casbin, PostgreSQL, Blnk y Presenton
          </h4>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
          Health Score Promedio: 95.6% · 100% Permisivo
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 980 540"
          className="w-full min-w-[700px] h-auto"
          role="img"
          aria-label="Diagrama de arquitectura end-to-end del Departamento Financiero IA para PYME en Colombia con Casbin, PostgreSQL, Blnk Ledger y Presenton sobre Servidor Torre PYME DDR5 ECC"
        >
          <defs>
            <linearGradient id="finBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#071124" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
            <linearGradient id="finCyan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#083344" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="finEmerald" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#064e3b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="finAmber" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#451a03" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="finPurple" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b0764" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <marker id="finArrCyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee" />
            </marker>
            <marker id="finArrAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
            </marker>
          </defs>

          <rect x="0" y="0" width="980" height="540" rx="16" fill="url(#finBg)" stroke="#1e293b" strokeWidth="1.5" />

          {/* Top Bar: Read-Only Inputs & Human Approvers */}
          <rect x="24" y="20" width="932" height="72" rx="12" fill="#0f172a" stroke="#334155" strokeDasharray="5 4" />
          <text x="44" y="42" fill="#94a3b8" fontSize="11" fontFamily="monospace" fontWeight="700">
            INGESTA EN MODO SOLO LECTURA (CANDADO 3) · NUNCA ESCRIBE EN ERP NI EN EL BANCO
          </text>
          <rect x="44" y="50" width="280" height="30" rx="8" fill="#1e293b" stroke="#38bdf8" strokeOpacity="0.45" />
          <text x="184" y="69" fill="#e2e8f0" fontSize="11" textAnchor="middle" fontWeight="600">
            Facturas PDF / XML DIAN + Hojas Excel
          </text>
          <rect x="344" y="50" width="286" height="30" rx="8" fill="#1e293b" stroke="#34d399" strokeOpacity="0.45" />
          <text x="487" y="69" fill="#e2e8f0" fontSize="11" textAnchor="middle" fontWeight="600">
            Extractos Bancarios Exportados (CSV/OFX)
          </text>
          <rect x="650" y="50" width="286" height="30" rx="8" fill="#1e293b" stroke="#fbbf24" strokeOpacity="0.45" />
          <text x="793" y="69" fill="#e2e8f0" fontSize="11" textAnchor="middle" fontWeight="600">
            Gerencia / CFO / Contabilidad (Decide OK)
          </text>

          <line x1="184" y1="92" x2="184" y2="124" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#finArrCyan)" />
          <line x1="487" y1="92" x2="487" y2="124" stroke="#22d3ee" strokeWidth="2" markerEnd="url(#finArrCyan)" />
          <line x1="793" y1="92" x2="793" y2="124" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#finArrAmber)" />

          {/* Middle Section: 4 Audited OSS Layers */}
          <rect x="24" y="128" width="932" height="205" rx="14" fill="#0b1326" stroke="#1e3a5f" strokeWidth="1.2" />
          <text x="44" y="150" fill="#22d3ee" fontSize="11" fontFamily="monospace" fontWeight="700">
            CAPAS 1 A 4 · PIPELINE FINANCIERO MULTI-CAPA (APACHE-2.0 &amp; POSTGRESQL)
          </text>

          {/* Box 1: Casbin */}
          <rect x="44" y="166" width="202" height="148" rx="12" fill="url(#finCyan)" stroke="#22d3ee" strokeWidth="1.5" />
          <text x="58" y="188" fill="#67e8f9" fontSize="10" fontFamily="monospace" fontWeight="700">
            CAPA 1 · AUTH / RBAC
          </text>
          <text x="58" y="208" fill="#ffffff" fontSize="14" fontWeight="700">
            Casbin Engine
          </text>
          <text x="58" y="227" fill="#cbd5e1" fontSize="10.5">
            • Candado humano obligatorio
          </text>
          <text x="58" y="244" fill="#cbd5e1" fontSize="10.5">
            • Permisos RBAC/ABAC por rol
          </text>
          <text x="58" y="261" fill="#cbd5e1" fontSize="10.5">
            • Agentes: solo borrador
          </text>
          <rect x="58" y="278" width="174" height="22" rx="6" fill="#020617" stroke="#22d3ee" strokeOpacity="0.4" />
          <text x="145" y="293" fill="#67e8f9" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
            Health 94.8% · RRF 0.0143
          </text>

          <line x1="246" y1="240" x2="274" y2="240" stroke="#22d3ee" strokeWidth="2.2" markerEnd="url(#finArrCyan)" />

          {/* Box 2: PostgreSQL */}
          <rect x="278" y="166" width="202" height="148" rx="12" fill="url(#finEmerald)" stroke="#34d399" strokeWidth="1.5" />
          <text x="292" y="188" fill="#6ee7b7" fontSize="10" fontFamily="monospace" fontWeight="700">
            CAPA 2 · DBS ACID
          </text>
          <text x="292" y="208" fill="#ffffff" fontSize="14" fontWeight="700">
            PostgreSQL Core
          </text>
          <text x="292" y="227" fill="#cbd5e1" fontSize="10.5">
            • Facturas sin duplicados
          </text>
          <text x="292" y="244" fill="#cbd5e1" fontSize="10.5">
            • Vacíos = SIN DATO (ACID)
          </text>
          <text x="292" y="261" fill="#cbd5e1" fontSize="10.5">
            • pgvector + réplica WAL
          </text>
          <rect x="292" y="278" width="174" height="22" rx="6" fill="#020617" stroke="#34d399" strokeOpacity="0.4" />
          <text x="379" y="293" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
            Health 99.0% · RRF 0.0139
          </text>

          <line x1="480" y1="240" x2="508" y2="240" stroke="#22d3ee" strokeWidth="2.2" markerEnd="url(#finArrCyan)" />

          {/* Box 3: Blnk */}
          <rect x="512" y="166" width="202" height="148" rx="12" fill="url(#finAmber)" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="526" y="188" fill="#fcd34d" fontSize="10" fontFamily="monospace" fontWeight="700">
            CAPA 3 · LEDGER B2B
          </text>
          <text x="526" y="208" fill="#ffffff" fontSize="14" fontWeight="700">
            Blnk Ledger Core
          </text>
          <text x="526" y="227" fill="#cbd5e1" fontSize="10.5">
            • Doble partida auditable
          </text>
          <text x="526" y="244" fill="#cbd5e1" fontSize="10.5">
            • Conciliación bancaria auto
          </text>
          <text x="526" y="261" fill="#cbd5e1" fontSize="10.5">
            • Caja 90d, pagos 30d e IVA
          </text>
          <rect x="526" y="278" width="174" height="22" rx="6" fill="#020617" stroke="#f59e0b" strokeOpacity="0.4" />
          <text x="613" y="293" fill="#fcd34d" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
            Health 94.5% · RRF 0.0325
          </text>

          <line x1="714" y1="240" x2="742" y2="240" stroke="#f59e0b" strokeWidth="2.2" markerEnd="url(#finArrAmber)" />

          {/* Box 4: Presenton */}
          <rect x="746" y="166" width="194" height="148" rx="12" fill="url(#finPurple)" stroke="#c084fc" strokeWidth="1.5" />
          <text x="760" y="188" fill="#d8b4fe" fontSize="10" fontFamily="monospace" fontWeight="700">
            CAPA 4 · REPORTERÍA IA
          </text>
          <text x="760" y="208" fill="#ffffff" fontSize="14" fontWeight="700">
            Presenton AI Slides
          </text>
          <text x="760" y="227" fill="#cbd5e1" fontSize="10.5">
            • Comités .PPTX y .PDF auto
          </text>
          <text x="760" y="244" fill="#cbd5e1" fontSize="10.5">
            • Lista única “Esperan tu OK”
          </text>
          <text x="760" y="261" fill="#cbd5e1" fontSize="10.5">
            • Plantillas corporativas
          </text>
          <rect x="760" y="278" width="166" height="22" rx="6" fill="#020617" stroke="#c084fc" strokeOpacity="0.4" />
          <text x="843" y="293" fill="#d8b4fe" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
            Health 93.9% · RRF 0.0308
          </text>

          {/* Agent Runtime Glue Bar */}
          <rect x="24" y="348" width="932" height="66" rx="12" fill="#0f172a" stroke="#334155" />
          <text x="44" y="370" fill="#38bdf8" fontSize="10.5" fontFamily="monospace" fontWeight="700">
            CÉLULA DE ORQUESTACIÓN LOCAL · 1 DIRECTOR FINANCIERO + 12 AGENTES EN 4 EQUIPOS (DOCKER COMPOSE)
          </text>
          <text x="44" y="395" fill="#cbd5e1" fontSize="11.2">
            Motor LLM Local (Ollama) + Extractor PDF/Excel (Docling/Python)   │   Redis (Colas Nocturnas)   │   Tablero Web “5 min/día · 20 min/semana”
          </text>

          {/* Layer 0: Physical Hardware */}
          <rect x="24" y="428" width="932" height="92" rx="12" fill="#172033" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="44" y="451" fill="#fbbf24" fontSize="11" fontFamily="monospace" fontWeight="700">
            CAPA 0 · HARDWARE FÍSICO ON-PREMISE RECOMENDADO — SERVIDOR TORRE PYME ($1,950 USD · ROI 3.6 MESES)
          </text>
          <text x="44" y="476" fill="#f8fafc" fontSize="12" fontWeight="600">
            Intel Xeon E-2400 / AMD EPYC 4004 · 64–128 GB DDR5 ECC (cero corrupción contable) · RAID 1/10 NVMe + SATA
          </text>
          <text x="44" y="500" fill="#94a3b8" fontSize="11">
            Chasis silencioso 17L (oficina sin cuarto frío) · Dual GbE + iDRAC/IPMI remoto · Ranura PCIe Gen 5/4 para GPU opcional · UPS Senoidal Pura
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 text-xs text-slate-400">
        Fuente: Arquitectura de 4 capas completas emitida por OSS Atlas (Dominio Fintech &amp; Billing Empresarial B2B) con 0% de dependencias propietarias.
      </figcaption>
    </figure>
  );
}

export function TwelveAgentsGovernanceDiagram() {
  return (
    <figure className="my-8 rounded-2xl border border-amber-500/25 bg-slate-950/90 p-4 sm:p-6 shadow-xl">
      <div className="mb-4">
        <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
          Diagrama 2 · Modelo Operativo: 1 Director Financiero, 12 Agentes y 3 Candados
        </span>
        <h4 className="text-base sm:text-lg font-bold text-white">
          Cómo 4 Equipos Especializados Convergen en una Sola Lista: “Lo que Espera tu OK”
        </h4>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 960 360"
          className="w-full min-w-[680px] h-auto"
          role="img"
          aria-label="Organigrama funcional de los 12 agentes financieros en 4 equipos coordinados por el Director Financiero bajo 3 candados de control humano"
        >
          <rect x="0" y="0" width="960" height="360" rx="14" fill="#070d1d" stroke="#1e293b" />

          {/* Top Director Node */}
          <rect x="260" y="18" width="440" height="68" rx="12" fill="#172554" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="480" y="40" fill="#38bdf8" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            ORQUESTADOR CENTRAL · 5 MIN AL DÍA / 20 MIN A LA SEMANA
          </text>
          <text x="480" y="60" fill="#ffffff" fontSize="14.5" textAnchor="middle" fontWeight="800">
            Director Financiero IA → Única Lista: “Esperan tu OK”
          </text>
          <text x="480" y="77" fill="#bae6fd" fontSize="10" textAnchor="middle">
            Consolida borradores en Blnk/PostgreSQL y genera comité semanal en Presenton
          </text>

          {/* Connecting tree lines */}
          <line x1="480" y1="86" x2="480" y2="108" stroke="#38bdf8" strokeWidth="2" />
          <line x1="128" y1="108" x2="832" y2="108" stroke="#38bdf8" strokeWidth="1.8" />
          <line x1="128" y1="108" x2="128" y2="124" stroke="#22d3ee" strokeWidth="1.8" />
          <line x1="362" y1="108" x2="362" y2="124" stroke="#34d399" strokeWidth="1.8" />
          <line x1="598" y1="108" x2="598" y2="124" stroke="#c084fc" strokeWidth="1.8" />
          <line x1="832" y1="108" x2="832" y2="124" stroke="#fbbf24" strokeWidth="1.8" />

          {/* Team 1 */}
          <rect x="22" y="124" width="212" height="140" rx="11" fill="#082f49" stroke="#22d3ee" strokeWidth="1.4" />
          <text x="36" y="146" fill="#67e8f9" fontSize="9.5" fontFamily="monospace" fontWeight="700">
            EQUIPO 1 · METEN LOS DATOS
          </text>
          <text x="36" y="168" fill="#ffffff" fontSize="11.5" fontWeight="700">
            1. Facturador
          </text>
          <text x="36" y="182" fill="#cbd5e1" fontSize="9.5">
            Lee PDFs/XML sin duplicados
          </text>
          <text x="36" y="203" fill="#ffffff" fontSize="11.5" fontWeight="700">
            2. Clasificador
          </text>
          <text x="36" y="217" fill="#cbd5e1" fontSize="9.5">
            Asigna centro de costo/PUC
          </text>
          <text x="36" y="238" fill="#ffffff" fontSize="11.5" fontWeight="700">
            3. Conciliador
          </text>
          <text x="36" y="252" fill="#cbd5e1" fontSize="9.5">
            Cruza facturas con banco (Blnk)
          </text>

          {/* Team 2 */}
          <rect x="256" y="124" width="212" height="140" rx="11" fill="#064e3b" stroke="#34d399" strokeWidth="1.4" />
          <text x="270" y="146" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace" fontWeight="700">
            EQUIPO 2 · MUEVEN EL DINERO
          </text>
          <text x="270" y="168" fill="#ffffff" fontSize="11.5" fontWeight="700">
            4. Cobrador
          </text>
          <text x="270" y="182" fill="#d1fae5" fontSize="9.5">
            Prepara reclamaciones borrador
          </text>
          <text x="270" y="203" fill="#ffffff" fontSize="11.5" fontWeight="700">
            5. Pagador
          </text>
          <text x="270" y="217" fill="#d1fae5" fontSize="9.5">
            Agenda pagos próximos 30 días
          </text>
          <text x="270" y="238" fill="#ffffff" fontSize="11.5" fontWeight="700">
            6. Tesorero
          </text>
          <text x="270" y="252" fill="#d1fae5" fontSize="9.5">
            Caja a 90 días en semáforo
          </text>

          {/* Team 3 */}
          <rect x="492" y="124" width="212" height="140" rx="11" fill="#2e1065" stroke="#c084fc" strokeWidth="1.4" />
          <text x="506" y="146" fill="#d8b4fe" fontSize="9.5" fontFamily="monospace" fontWeight="700">
            EQUIPO 3 · VIGILAN EL RIESGO
          </text>
          <text x="506" y="168" fill="#ffffff" fontSize="11.5" fontWeight="700">
            7. Fiscal
          </text>
          <text x="506" y="182" fill="#ede9fe" fontSize="9.5">
            IVA trimestral / retenciones CO
          </text>
          <text x="506" y="203" fill="#ffffff" fontSize="11.5" fontWeight="700">
            8. Laboral
          </text>
          <text x="506" y="217" fill="#ede9fe" fontSize="9.5">
            Coste real por cada persona
          </text>
          <text x="506" y="238" fill="#ffffff" fontSize="11.5" fontWeight="700">
            9. Auditor del Gasto
          </text>
          <text x="506" y="252" fill="#ede9fe" fontSize="9.5">
            Detecta suscripciones sin uso
          </text>

          {/* Team 4 */}
          <rect x="726" y="124" width="212" height="140" rx="11" fill="#451a03" stroke="#fbbf24" strokeWidth="1.4" />
          <text x="740" y="146" fill="#fde68a" fontSize="9.5" fontFamily="monospace" fontWeight="700">
            EQUIPO 4 · PIENSAN EL NEGOCIO
          </text>
          <text x="740" y="168" fill="#ffffff" fontSize="11.5" fontWeight="700">
            10. Analista
          </text>
          <text x="740" y="182" fill="#fef3c7" fontSize="9.5">
            Margen y rentabilidad/cliente
          </text>
          <text x="740" y="203" fill="#ffffff" fontSize="11.5" fontWeight="700">
            11. Presupuestador
          </text>
          <text x="740" y="217" fill="#fef3c7" fontSize="9.5">
            Planeado vs. real por área
          </text>
          <text x="740" y="238" fill="#ffffff" fontSize="11.5" fontWeight="700">
            12. Vigía
          </text>
          <text x="740" y="252" fill="#fef3c7" fontSize="9.5">
            Alertas tempranas proactivas
          </text>

          {/* Bottom 3 Locks Bar */}
          <rect x="22" y="282" width="916" height="60" rx="10" fill="#111827" stroke="#f43f5e" strokeDasharray="4 3" />
          <text x="480" y="302" fill="#fda4af" fontSize="10.5" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            LOS 3 CANDADOS INQUEBRANTABLES (APLICADOS POR CASBIN + POSTGRESQL + BLNK)
          </text>
          <text x="480" y="324" fill="#f1f5f9" fontSize="10.8" textAnchor="middle">
            🔒 1. Lo faltante sale como [SIN DATO]   │   🔒 2. Nunca paga ni emite: una persona da el OK (Casbin RBAC)   │   🔒 3. Solo lee exportaciones (no toca ERP ni banco)
          </text>
        </svg>
      </div>
    </figure>
  );
}

export function FinanceRoiComparisonDiagram() {
  return (
    <figure className="my-8 rounded-2xl border border-amber-500/25 bg-slate-950/90 p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Diagrama 3 · Retorno Financiero &amp; Desempeño Físico (Capa 0)
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white">
            Costo Acumulado a 24 Meses: Servidor Torre PYME vs. Ecosistema SaaS/Nube Financiero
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
          aria-label="Comparativa de costo acumulado a 24 meses entre Servidor Torre PYME On-Premise y software financiero/IA SaaS en la nube"
        >
          <rect x="0" y="0" width="960" height="320" rx="14" fill="#070d1d" stroke="#1e293b" />

          <text x="34" y="34" fill="#e2e8f0" fontSize="13" fontWeight="700">
            Curva de Gasto Acumulado (USD · 0 a 24 Meses)
          </text>
          <text x="34" y="51" fill="#94a3b8" fontSize="10.5">
            Hardware ($1,950) + UPS ($220) + Energía CO (~$35/mes) vs. Nube/SaaS equivalente ($540/mes)
          </text>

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

          {[0, 4, 8, 12, 16, 20, 24].map((m) => {
            const x = 80 + (m / 24) * 510;
            return (
              <text key={m} x={x} y="282" fill="#94a3b8" fontSize="10" fontFamily="monospace" textAnchor="middle">
                M{m}
              </text>
            );
          })}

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

          <line x1="169" y1="78" x2="169" y2="260" stroke="#34d399" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="169" cy="232.2" r="5.5" fill="#34d399" stroke="#020617" strokeWidth="2" />
          <rect x="178" y="138" width="152" height="44" rx="8" fill="#064e3b" stroke="#34d399" strokeOpacity="0.6" />
          <text x="254" y="156" fill="#6ee7b7" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            PUNTO DE EQUILIBRIO
          </text>
          <text x="254" y="172" fill="#ffffff" fontSize="10.5" textAnchor="middle" fontWeight="600">
            3.6 a 4.3 meses
          </text>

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
            Ahorro neto acumulado a 24 meses: &gt;$9,900 USD
          </text>
        </svg>
      </div>
    </figure>
  );
}

export function FinancePhysicalTopologyDiagram() {
  return (
    <figure className="my-8 rounded-2xl border border-emerald-500/25 bg-slate-950/90 p-4 sm:p-6 shadow-xl">
      <div className="mb-4">
        <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300">
          Diagrama 4 · Topología Física en PYME (10–100 Empleados) &amp; Concurrencia Multiusuario
        </span>
        <h4 className="text-base sm:text-lg font-bold text-white">
          Instalación en Oficina Financiera: Gerencia, Contabilidad, Tesorería y Revisoría Externa
        </h4>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 960 300"
          className="w-full min-w-[680px] h-auto"
          role="img"
          aria-label="Topología física de servidor torre PYME con UPS senoidal pura, switch gigabit, usuarios financieros en paralelo y acceso VPN para gestoría o revisoría fiscal"
        >
          <rect x="0" y="0" width="960" height="300" rx="14" fill="#070d1d" stroke="#1e293b" />

          <rect x="24" y="34" width="170" height="106" rx="10" fill="#1c1917" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="109" y="58" fill="#fbbf24" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            ENERGÍA PROTEGIDA
          </text>
          <text x="109" y="80" fill="#ffffff" fontSize="12.5" textAnchor="middle" fontWeight="700">
            UPS Senoidal Pura
          </text>
          <text x="109" y="99" fill="#d6d3d1" fontSize="10" textAnchor="middle">
            1000VA–1500VA + Tierra
          </text>
          <text x="109" y="116" fill="#d6d3d1" fontSize="10" textAnchor="middle">
            Cierre limpio WAL PG16
          </text>

          <line x1="194" y1="87" x2="232" y2="87" stroke="#f59e0b" strokeWidth="2.5" />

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
            Batch nocturno 12 agentes + Día real
          </text>

          <line x1="345" y1="152" x2="345" y2="192" stroke="#34d399" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="210" y="194" width="270" height="78" rx="10" fill="#064e3b" stroke="#34d399" strokeOpacity="0.7" />
          <text x="345" y="216" fill="#6ee7b7" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            RESPALDO CONTABLE 3-2-1
          </text>
          <text x="345" y="236" fill="#ffffff" fontSize="11.5" textAnchor="middle" fontWeight="600">
            Copia Nocturna Cifrada (AES-256)
          </text>
          <text x="345" y="254" fill="#d1fae5" fontSize="10" textAnchor="middle">
            Disco rotativo + S3 cifrado (~$5–$10/mes)
          </text>

          <line x1="456" y1="87" x2="508" y2="87" stroke="#22d3ee" strokeWidth="2.5" />
          <text x="482" y="79" fill="#67e8f9" fontSize="9" fontFamily="monospace" textAnchor="middle">
            Cat6
          </text>

          <rect x="510" y="42" width="154" height="92" rx="10" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
          <text x="587" y="66" fill="#94a3b8" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            RED CORPORATIVA
          </text>
          <text x="587" y="88" fill="#ffffff" fontSize="12.5" textAnchor="middle" fontWeight="700">
            Switch Gigabit
          </text>
          <text x="587" y="106" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            VLAN Finanzas + IPMI
          </text>
          <text x="587" y="121" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            Fibra 100–300 Mbps
          </text>

          <path d="M 664 70 L 718 70" stroke="#38bdf8" strokeWidth="2" />
          <path d="M 664 106 L 690 106 L 690 218 L 718 218" fill="none" stroke="#c084fc" strokeWidth="2" />

          <rect x="720" y="24" width="216" height="114" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="828" y="46" fill="#38bdf8" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            EQUIPO INTERNO EN PARALELO
          </text>
          <text x="828" y="68" fill="#ffffff" fontSize="12.5" textAnchor="middle" fontWeight="700">
            Gerencia, Contabilidad y Caja
          </text>
          <text x="828" y="88" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            • 3–15 usuarios simultáneos (Web)
          </text>
          <text x="828" y="105" fill="#cbd5e1" fontSize="10" textAnchor="middle">
            • Roles Casbin (Lectura / OK)
          </text>
          <text x="828" y="122" fill="#6ee7b7" fontSize="10" textAnchor="middle">
            • +GPU PCIe para IA en vivo alta
          </text>

          <rect x="720" y="162" width="216" height="110" rx="10" fill="#1e1b4b" stroke="#c084fc" strokeWidth="1.5" />
          <text x="828" y="184" fill="#d8b4fe" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="700">
            CONTADOR / REVISORÍA EXTERNA
          </text>
          <text x="828" y="206" fill="#ffffff" fontSize="12.5" textAnchor="middle" fontWeight="700">
            VPN Cifrada (WireGuard)
          </text>
          <text x="828" y="226" fill="#e9d5ff" fontSize="10" textAnchor="middle">
            • Rol Casbin solo auditoría/IVA
          </text>
          <text x="828" y="243" fill="#e9d5ff" fontSize="10" textAnchor="middle">
            • Sin enviar Excels por correo
          </text>
          <text x="828" y="260" fill="#e9d5ff" fontSize="10" textAnchor="middle">
            • Cero exposición a internet
          </text>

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
