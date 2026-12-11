import { NextResponse } from "next/server";
import { z } from "zod";
import { generateArchitecture } from "@/lib/server/rag";
import { checkRateLimit } from "@/lib/server/security";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const BodySchema = z.object({ prompt: z.string().min(1).max(2000) });

/** POST /api/v1/rag/architecture — mapa de arquitectura RAG (LangChain + Claude). */
export async function POST(request: Request) {
  const rl = checkRateLimit(request, "rag-architecture", 30, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Límite temporal de consultas RAG alcanzado. Espera unos segundos e intenta de nuevo." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }
  const parsed = BodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Cuerpo inválido", issues: parsed.error.issues }, { status: 400 });
  }
  try {
    return NextResponse.json(await generateArchitecture(parsed.data.prompt));
  } catch (error) {
    console.error("Error en POST /api/v1/rag/architecture:", error);
    return NextResponse.json(
      { error: "Arquitecto RAG no disponible temporalmente" },
      { status: 503 }
    );
  }
}
