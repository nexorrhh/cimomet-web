/**
 * Invalida la caché del sitio para que un cambio en el panel se vea al instante
 * (incluye el sitemap). Import diferido de next/cache: los comandos de Payload
 * (tipos, carga inicial) corren fuera de Next.js y no deben cargarlo.
 * Sin contexto de Next no hay caché que invalidar y se ignora.
 */
export async function revalidateSite(tag: string) {
  try {
    const { revalidateTag } = await import("next/cache");
    revalidateTag(tag, { expire: 0 });
  } catch {
    // Fuera de un request de Next.js (scripts CLI): nada que invalidar.
  }
}
