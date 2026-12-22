import Link from "next/link";
import { careers } from "@/content/site";
import { sitePhotos } from "@/content/gallery";
import { Photo } from "./photo";

export function CareersBand() {
  return (
    <section aria-labelledby="empleo-titulo" data-slide data-slide-title="Empleo" className="relative isolate overflow-hidden bg-ink text-white">
      <Photo
        id={sitePhotos.welder}
        sizes="100vw"
        alt=""
        position="30% 30%"
        className="reveal-zoom absolute! inset-0 -z-20"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/20" />
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
        <div className="reveal max-w-xl">
          <p className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-steel">
            <span aria-hidden="true" className="h-px w-10 bg-brand" />
            Empleo
          </p>
          <h2 id="empleo-titulo" className="mt-5 text-3xl leading-[1.12] font-medium tracking-[-0.02em] md:text-[2.75rem]">
            Trabajá en Cimomet
          </h2>
          <p className="mt-5 text-lg text-white/80">Ingeniería, taller y obra. Recibimos postulaciones para futuras búsquedas.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={careers.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 bg-white px-6 font-semibold text-ink transition-colors hover:bg-steel"
            >
              {careers.formLabel} <span aria-hidden="true">↗</span>
              <span className="sr-only">(formulario de Google, se abre en una pestaña nueva)</span>
            </a>
            <Link
              href={careers.href}
              className="inline-flex h-12 items-center gap-2 border border-white/50 px-6 font-semibold transition-colors hover:border-white hover:bg-white hover:text-ink"
            >
              Más información <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
