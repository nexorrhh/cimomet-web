import { cacheLife } from "next/cache";

/**
 * ¿El certificado sigue vigente? Se recalcula con caché de horas (no queda congelado
 * en el build): un certificado vencido nunca se presenta como vigente (CLAUDE.md §12).
 * Válido hasta el final del último día, hora de Argentina (UTC-3).
 */
export async function isCertificateValid(expiresAt: string): Promise<boolean> {
  "use cache";
  cacheLife("hours");
  return new Date(`${expiresAt}T23:59:59-03:00`).getTime() >= Date.now();
}
