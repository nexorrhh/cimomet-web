import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Pending } from "@/components/pending";
import { Photo } from "@/components/photo";
import { sitePhotos } from "@/content/gallery";
import { careers } from "@/content/site";

export const metadata: Metadata = {
  title: "Trabajá con nosotros",
  description: "Sumate a Cimomet S.A., empresa metalmecánica de Rosario.",
  alternates: { canonical: "/trabaja-con-nosotros" },
};

const steps = [
  { t: "Cargá tu CV", d: "Completá el formulario con tus datos, el área de interés y tu currículum." },
  { t: "Lo revisamos", d: "Lo evalúa el área responsable." },
  { t: "Te contactamos", d: "Si hay una búsqueda acorde a tu perfil." },
];

/**
 * Postulaciones separadas del contacto comercial (CLAUDE.md §5).
 * Se usa el formulario de Google de RR.HH. (enlace externo): el sitio no recibe
 * ni guarda CV. Pendiente: aviso de privacidad aprobado (Ley 25.326) y plazo de retención.
 */
export default function TrabajaPage() {
  const mailto = `mailto:${careers.email}?subject=${encodeURIComponent("Postulación laboral")}`;
  return (
    <>
      <PageHero
        title="Trabajá con nosotros"
        eyebrow="Empleo"
        intro="Ingeniería, taller y obra en Rosario."
        crumbs={[{ label: "Trabajá con nosotros" }]}
        photoId={sitePhotos.welder}
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:py-32">
        <div className="reveal">
          <h2 className="text-3xl font-medium tracking-[-0.02em] md:text-4xl">Cómo postularte</h2>
          <ol className="mt-10 space-y-8">
            {steps.map((s, i) => (
              <li key={s.t} className="flex gap-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-ink text-lg font-semibold text-white">
                  {i + 1}
                </span>
                <div>
                  <p className="text-xl font-semibold">{s.t}</p>
                  <p className="mt-1 text-muted">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <a
            href={careers.formUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 inline-flex h-13 items-center gap-2 bg-brand px-7 font-semibold text-white transition-colors hover:bg-brand-strong"
          >
            {careers.formLabel} <span aria-hidden="true">↗</span>
            <span className="sr-only">(formulario de Google, se abre en una pestaña nueva)</span>
          </a>
          <Pending note="Aviso de privacidad aprobado y plazo de retención de CV. Confirmar que el formulario acepta postulantes sin cuenta de Cimomet." />
          <p className="mt-6 max-w-md text-sm text-muted">
            El formulario se abre en Google Forms. Si no podés acceder, enviá tu CV a{" "}
            <a href={mailto} className="font-semibold text-ink underline underline-offset-4">
              {careers.email}
            </a>
            .
          </p>
          <p className="mt-3 max-w-md text-sm text-muted">
            Tus datos se usan solo para procesos de selección de Cimomet S.A. Para consultas comerciales usá{" "}
            <Link href="/contacto" className="font-semibold text-ink underline underline-offset-4">
              Contacto
            </Link>
            .
          </p>
        </div>
        <div className="reveal-zoom overflow-hidden">
          <Photo id={sitePhotos.lift} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/5]" alt="Equipo de montaje durante un izaje" />
        </div>
      </section>
    </>
  );
}
