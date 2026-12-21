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
  { t: "Enviá tu CV", d: "Indicá el puesto o área de interés." },
  { t: "Lo revisamos", d: "Lo evalúa el área responsable." },
  { t: "Te contactamos", d: "Si hay una búsqueda acorde a tu perfil." },
];

/**
 * Formulario laboral separado del comercial (CLAUDE.md §5).
 * Provisorio: envío por correo. Pendiente: formulario con almacenamiento
 * privado de CV, aviso de privacidad aprobado (Ley 25.326) y plazo de retención.
 */
export default function TrabajaPage() {
  const mailto = `mailto:${careers.email}?subject=${encodeURIComponent("Postulación laboral")}`;
  return (
    <>
      <PageHero
        title="Construí con nosotros."
        eyebrow="Trabajá con nosotros"
        intro="Oficio, ingeniería y obra. Cuarta generación en Rosario."
        crumbs={[{ label: "Trabajá con nosotros" }]}
        photoId={sitePhotos.welder}
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:py-32">
        <div className="reveal">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Cómo postularte</h2>
          <ol className="mt-10 space-y-8">
            {steps.map((s, i) => (
              <li key={s.t} className="flex gap-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-ink text-lg font-extrabold text-white">
                  {i + 1}
                </span>
                <div>
                  <p className="text-xl font-bold">{s.t}</p>
                  <p className="mt-1 text-muted">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <a
            href={mailto}
            className="mt-12 inline-flex h-13 items-center gap-2 bg-brand px-7 font-semibold text-white transition-colors hover:bg-brand-strong"
          >
            Enviar mi CV <span aria-hidden="true">↗</span>
          </a>
          <Pending note="Definir casilla o sistema de RR.HH., aviso de privacidad y retención de CV." />
          <p className="mt-6 max-w-md text-sm text-muted">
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
