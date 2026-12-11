import crypto from "crypto";

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();
let lastCleanupAt = Date.now();
let devWarningLogged = false;

function cleanupExpiredEntries(now: number) {
  if (now - lastCleanupAt < 60_000 && rateLimitStore.size < 2000) return;
  lastCleanupAt = now;
  for (const [key, entry] of rateLimitStore.entries()) {
    if (entry.resetAt <= now) {
      rateLimitStore.delete(key);
    }
  }
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "local";
}

export function checkRateLimit(
  request: Request,
  bucket: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; remaining: number; retryAfterSec: number } {
  const now = Date.now();
  cleanupExpiredEntries(now);

  const ip = getClientIp(request);
  const key = `${bucket}:${ip}`;
  const existing = rateLimitStore.get(key);

  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: Math.max(0, maxRequests - 1), retryAfterSec: 0 };
  }

  if (existing.count >= maxRequests) {
    const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return { allowed: false, remaining: 0, retryAfterSec };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - existing.count),
    retryAfterSec: 0,
  };
}

function timingSafeMatch(provided: string, expected: string): boolean {
  const providedHash = new Uint8Array(crypto.createHash("sha256").update(provided).digest());
  const expectedHash = new Uint8Array(crypto.createHash("sha256").update(expected).digest());
  return crypto.timingSafeEqual(providedHash, expectedHash);
}

export interface AdminAuthResult {
  ok: boolean;
  status: number;
  error?: string;
}

/**
 * Protege operaciones de escritura administrativa en la base de datos.
 * - Si OSS_ATLAS_ADMIN_TOKEN está definido: valida el header `x-admin-token` o `Authorization: Bearer <token>`.
 * - En producción sin OSS_ATLAS_ADMIN_TOKEN: falla cerrado (503) para impedir mutaciones públicas.
 * - En desarrollo local sin OSS_ATLAS_ADMIN_TOKEN: permite pruebas locales con advertencia en consola.
 */
export function verifyAdminRequest(request: Request): AdminAuthResult {
  const expectedToken = process.env.OSS_ATLAS_ADMIN_TOKEN?.trim();

  if (!expectedToken) {
    if (process.env.NODE_ENV === "production") {
      return {
        ok: false,
        status: 503,
        error:
          "Operación administrativa deshabilitada en producción: configura OSS_ATLAS_ADMIN_TOKEN en las variables de entorno del servidor.",
      };
    }
    if (!devWarningLogged) {
      devWarningLogged = true;
      console.warn(
        "[OSS Atlas Security] OSS_ATLAS_ADMIN_TOKEN no está configurado; permitiendo escrituras solo en entorno local de desarrollo."
      );
    }
    return { ok: true, status: 200 };
  }

  const headerToken = request.headers.get("x-admin-token")?.trim();
  const authHeader = request.headers.get("authorization")?.trim();
  const bearerToken = authHeader?.toLowerCase().startsWith("bearer ")
    ? authHeader.slice(7).trim()
    : undefined;

  const provided = headerToken || bearerToken || "";
  if (!provided || !timingSafeMatch(provided, expectedToken)) {
    return {
      ok: false,
      status: 401,
      error:
        "Acceso denegado: ingresa un token administrativo válido (OSS_ATLAS_ADMIN_TOKEN) para modificar el catálogo.",
    };
  }

  return { ok: true, status: 200 };
}
