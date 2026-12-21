import { NextResponse, type NextRequest } from "next/server";
import { hasDetail, services } from "@/content/services";

/**
 * Con Cache Components, un notFound() dentro de la página responde 200 + noindex
 * (el shell ya se envió). Para devolver un 404 HTTP real en slugs inexistentes
 * o no publicados, se valida aquí antes de que empiece el streaming.
 */
const servicios = new Set(services.filter(hasDetail).map((s) => s.slug));
const isDev = process.env.NODE_ENV === "development";

/** ¿Existe una novedad publicada con ese slug? Consulta la API pública del panel (solo ve lo publicado). */
async function novedadPublicada(request: NextRequest, slug: string) {
  const url = new URL("/api/novedades", request.url);
  url.searchParams.set("where[slug][equals]", slug);
  url.searchParams.set("limit", "1");
  url.searchParams.set("depth", "0");
  url.searchParams.set("select[slug]", "true");
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return true; // Ante una falla del panel, no ocultar la página: la resuelve el render.
    const data = (await res.json()) as { totalDocs?: number };
    return (data.totalDocs ?? 0) > 0;
  } catch {
    return true;
  }
}

export async function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  if (!slug) return;
  const notFound = () => NextResponse.rewrite(new URL("/_404", request.url));

  if (section === "servicios" && !servicios.has(slug)) return notFound();
  // En desarrollo se ven también los borradores: no se filtra.
  if (section === "conocimiento" && !isDev && !(await novedadPublicada(request, slug))) return notFound();
}

export const config = {
  matcher: ["/servicios/:slug", "/conocimiento/:slug"],
};
