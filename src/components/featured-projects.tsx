import Link from "next/link";
import { featured, projectKeyOf } from "@/content/gallery";
import { FeaturedStrip } from "./featured-strip";
import { Pending } from "./pending";
import { Photo } from "./photo";
import { SectionHeading } from "./section-heading";

/** Carrusel de obras destacadas, alineado al ancho del contenido. */
export function FeaturedProjects() {
  return (
    <section aria-labelledby="obras-titulo" data-slide data-slide-title="Obras" className="overflow-hidden bg-paper py-24 lg:py-32">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-4 sm:px-6">
        <SectionHeading
          eyebrow="Obras"
          id="obras-titulo"
          title={
            <>
              Obras seleccionadas
              <Pending note="Selección provisoria: aprobar obras, nombres de clientes y permisos de fotos." />
            </>
          }
        >
          <p>Puertos, plantas industriales, minería y energía.</p>
        </SectionHeading>
        <Link
          href="/obras"
          className="reveal inline-flex h-12 items-center border border-ink px-6 font-semibold transition-colors hover:bg-ink hover:text-white"
        >
          Ver todas las obras
        </Link>
      </div>

      <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6">
        <FeaturedStrip label="Obras destacadas (desplazable)">
        {featured.map((f) => (
          <li key={f.photoId} className="reveal w-[85%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]">
            <Link href={`/obras?obra=${projectKeyOf(f.photoId)}`} className="group block">
              <Photo
                id={f.photoId}
                sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 85vw"
                alt=""
                className="aspect-[4/3]"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-brand">{f.scope}</p>
              <h3 className="mt-1 text-xl font-semibold group-hover:underline group-hover:decoration-brand group-hover:underline-offset-4">
                {f.title}
              </h3>
            </Link>
          </li>
        ))}
        </FeaturedStrip>
      </div>
    </section>
  );
}
