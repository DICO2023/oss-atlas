import React from "react";
import Link from "next/link";

interface BlogNavbarProps {
  pdfUrl?: string;
  pdfFileName?: string;
}

export function BlogNavbar({ pdfUrl, pdfFileName }: BlogNavbarProps) {
  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 mx-auto w-[95%] max-w-6xl z-50">
      <div className="relative rounded-full border border-white/10 bg-slate-950/85 backdrop-blur-2xl shadow-2xl shadow-cyan-950/30 px-4 sm:px-5 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500/20 via-slate-900 to-emerald-500/30 border border-cyan-400/30 flex items-center justify-center shadow-md shadow-cyan-500/10 group-hover:border-cyan-400/60 transition-all">
            <svg
              className="w-5 h-5 text-cyan-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <rect x="7" y="7" width="10" height="10" rx="2" />
              <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
            </svg>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-extrabold tracking-tight text-base sm:text-lg text-white group-hover:text-cyan-300 transition-colors">
              OSS Atlas
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              BLOG B2B
            </span>
          </div>
        </Link>

        <nav aria-label="Navegación Blog" className="hidden md:flex items-center gap-1 bg-white/[0.04] p-1 rounded-full border border-white/[0.08]">
          <Link
            href="/"
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/[0.06] transition-all"
          >
            ← Catálogo &amp; Arquitecto RAG
          </Link>
          <Link
            href="/blog"
            className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-200 border border-cyan-400/40"
          >
            📰 Artículos &amp; Casos Reales
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          {pdfUrl ? (
            <a
              href={pdfUrl}
              download={pdfFileName || true}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20 transition-all"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 16V4m0 12l-4-4m4 4l4-4M4 20h16" />
              </svg>
              <span>Descargar PDF</span>
            </a>
          ) : (
            <Link
              href="/#rag-assistant-section"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 transition-all"
            >
              <span>🤖 Probar Arquitecto RAG</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
