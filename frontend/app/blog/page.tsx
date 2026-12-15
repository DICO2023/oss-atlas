import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { BLOG_POSTS } from "../../lib/blogData";
import { BlogNavbar } from "../../components/blog/BlogNavbar";

export const metadata: Metadata = {
  title: "Blog B2B & Casos de Arquitectura | OSS Atlas",
  description:
    "Artículos técnicos, casos reales de clientes y guías descargables en PDF sobre arquitecturas Open Source auto-hospedadas y dimensionamiento de hardware físico (Capa 0).",
};

export default function BlogIndexPage() {
  const [featured, ...archivePosts] = BLOG_POSTS;

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 selection:bg-cyan-500/30">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-[520px] h-[520px] bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-0 w-[440px] h-[440px] bg-emerald-500/10 rounded-full blur-3xl" />
      </div>

      <BlogNavbar />

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-24 space-y-14">
        {/* Hero */}
        <section className="text-center max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Publicaciones Técnicas · {BLOG_POSTS.length} Casos Reales Publicados</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Blog de Ingeniería &amp; Casos Reales{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-emerald-300 to-amber-300 bg-clip-text text-transparent">
              OSS Atlas
            </span>
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Convertimos necesidades reales de empresas en Latinoamérica en arquitecturas 100% Open Source
            verificadas, con análisis transparente de costos, concurrencia y hardware físico on-premise.
            Todos los artículos incluyen versión ejecutiva descargable en PDF.
          </p>
        </section>

        {/* Featured Latest Article Card */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
              ★ Publicación Más Reciente
            </span>
            <span className="text-xs font-mono text-slate-400">{featured.publishedAt}</span>
          </div>

          <article className="group rounded-3xl border border-amber-500/25 bg-gradient-to-br from-slate-900/95 via-slate-950 to-slate-950 overflow-hidden shadow-2xl shadow-cyan-950/30">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 relative min-h-[260px] bg-slate-950 overflow-hidden">
                <Image
                  src={featured.coverImage}
                  alt={featured.title}
                  width={1280}
                  height={720}
                  priority
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-slate-950/60" />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-slate-950/85 text-amber-300 border border-amber-400/40 backdrop-blur">
                    {featured.issueNumber} · NUEVO
                  </span>
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-cyan-500/20 text-cyan-200 border border-cyan-400/40 backdrop-blur">
                    🇨🇴 {featured.countryTag}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
                    <span className="text-emerald-300 font-semibold">{featured.category}</span>
                    <span>•</span>
                    <span>{featured.readingTime}</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug group-hover:text-amber-200 transition-colors">
                    <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
                  </h2>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {featured.excerpt}
                  </p>

                  <div className="pt-2">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                      Stack Auditado en este Caso:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {featured.stackSummary.map((tool) => (
                        <span
                          key={tool.repo}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 border border-slate-700 text-cyan-200"
                        >
                          {tool.name} ({tool.license})
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/20 transition-all"
                  >
                    <span>Leer Artículo Completo</span>
                    <span>→</span>
                  </Link>

                  <a
                    href={featured.pdfUrl}
                    download={featured.pdfFileName}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400/50 text-slate-200 font-semibold text-sm transition-all"
                  >
                    <span>📄 Descargar PDF Estructurado</span>
                  </a>
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* Archive / Previous Articles Grid */}
        {archivePosts.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                Casos de Estudio Publicados
              </h2>
              <span className="text-xs font-mono text-slate-400">
                Arquitecturas verificadas con PDF descargable
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {archivePosts.map((post) => (
                <article
                  key={post.slug}
                  className="group rounded-2xl border border-slate-800 hover:border-cyan-500/40 bg-slate-900/70 overflow-hidden flex flex-col justify-between transition-all shadow-xl"
                >
                  <div>
                    <div className="relative h-52 bg-slate-950 overflow-hidden">
                      <Image
                        src={post.coverImage}
                        alt={post.title}
                        width={1280}
                        height={720}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-950/85 text-cyan-300 border border-cyan-400/40">
                          {post.issueNumber}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-amber-500/20 text-amber-200 border border-amber-400/40">
                          🇨🇴 {post.countryTag}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-400">
                        <span className="text-emerald-300">{post.category}</span>
                        <span>•</span>
                        <span>{post.readingTime}</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug group-hover:text-cyan-200 transition-colors">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {post.stackSummary.map((tool) => (
                          <span
                            key={tool.repo}
                            className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-950 border border-slate-800 text-slate-300"
                          >
                            {tool.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 bg-slate-950/50">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 hover:text-cyan-200 transition-colors"
                    >
                      <span>Leer artículo completo</span>
                      <span>→</span>
                    </Link>

                    <a
                      href={post.pdfUrl}
                      download={post.pdfFileName}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold transition-all"
                    >
                      <span>📄 Descargar PDF</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Value Props Footer Banner */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-lg font-bold text-white">
              ¿Tienes una necesidad tecnológica B2B y quieres diseñar tu propia arquitectura Open Source?
            </h3>
            <p className="text-sm text-slate-300">
              Describe el caso de tu organización en el Arquitecto RAG de OSS Atlas y obtén al instante un mapa
              multicapa sin alucinaciones junto al dimensionamiento físico de hardware Capa 0.
            </p>
          </div>
          <Link
            href="/#rag-assistant-section"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-all"
          >
            <span>Generar mi Arquitectura Gratis →</span>
          </Link>
        </section>
      </main>
    </div>
  );
}
