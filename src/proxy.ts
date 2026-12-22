import { NextResponse, type NextRequest } from "next/server";
import { hasDetail, services } from "@/content/services";

/**
 * 1. Contraseña de acceso (vista previa): si está definida SITE_PASSWORD, todo el
 *    sitio y el panel piden usuario/contraseña (HTTP Basic). Sirve para compartir
 *    un link de prueba sin que lo vea cualquiera. Sin la variable, no hace nada.
 * 2. 404 reales: con Cache Components, un notFound() dentro de la página responde
 *    200 + noindex (el shell ya se envió). Los slugs inexistentes o no publicados
 *    se resuelven aquí, antes de que empiece el streaming.
 */
const servicios = new Set(services.filter(hasDetail).map((s) => s.slug));
const isDev = process.env.NODE_ENV === "development";

function accesoRestringido(request: NextRequest): NextResponse | undefined {
  const password = process.env.SITE_PASSWORD;
  if (!password) return;
  // Archivos de fotos: los pide también el optimizador de imágenes del propio servidor, sin contraseña.
  if (request.nextUrl.pathname.startsWith("/api/medios/file/")) return;
  const user = process.env.SITE_USER || "cimomet";
  const header = request.headers.get("authorization") ?? "";
  if (header.startsWith("Basic ")) {
    try {
      const [u, ...rest] = atob(header.slice(6)).split(":");
      if (u === user && rest.join(":") === password) return;
    } catch {
      // encabezado mal formado → se vuelve a pedir
    }
  }
  return new NextResponse("Acceso restringido: vista previa del nuevo sitio de Cimomet S.A.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Cimomet - vista previa", charset="UTF-8"' },
  });
}

/** ¿Existe una novedad publicada con ese slug? Consulta la API pública del panel (solo ve lo publicado). */
async function novedadPublicada(request: NextRequest, slug: string) {
  const url = new URL("/api/novedades", request.url);
  url.searchParams.set("where[slug][equals]", slug);
  url.searchParams.set("limit", "1");
  url.searchParams.set("depth", "0");
  url.searchParams.set("select[slug]", "true");
  try {
    const res = await fetch(url, {
      cache: "no-store",
      // Reenvía la contraseña de vista previa, si la hay.
      headers: { authorization: request.headers.get("authorization") ?? "" },
    });
    if (!res.ok) return true; // Ante una falla del panel, no ocultar la página: la resuelve el render.
    const data = (await res.json()) as { totalDocs?: number };
    return (data.totalDocs ?? 0) > 0;
  } catch {
    return true;
  }
}

export async function proxy(request: NextRequest) {
  const bloqueo = accesoRestringido(request);
  if (bloqueo) return bloqueo;

  const [, section, slug] = request.nextUrl.pathname.split("/");
  if (!slug) return;
  const notFound = () => NextResponse.rewrite(new URL("/_404", request.url));

  if (section === "servicios" && !servicios.has(slug)) return notFound();
  // En desarrollo se ven también los borradores: no se filtra.
  if (section === "conocimiento" && !isDev && !(await novedadPublicada(request, slug))) return notFound();
}

export const config = {
  // Todo menos archivos estáticos (JS/CSS, fotos e íconos): páginas, panel y API quedan protegidos.
  matcher: [
    "/((?!_next/static|_next/image|_next/webpack-hmr|obras/|calidad/|video/|logo-cimomet.png|favicon.ico|icon.png|apple-icon.png).*)",
  ],
};
