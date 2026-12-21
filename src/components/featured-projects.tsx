import Link from "next/link";
import { featured, projectKeyOf } from "@/content/gallery";
import { Pending } from "./pending";
import { Photo } from "./photo";
import { SectionHeading } from "./section-heading";

/** Carrusel horizontal (scroll-snap nativo, sin JS) de obras destacadas. */
export function FeaturedProjects() {
  return (
    <section aria-labelledby="obras-titulo" className="overflow-hidden bg-paper py-24 lg:py-32">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-4 sm:px-6">
        <SectionHeading
          eyebrow="Obras"
          id="obras-titulo"
          title={
            <>
              Proyectos que hablan por nosotros
              <Pending note="Selección provisoria: aprobar obras, nombres de clientes y permisos de fotos." />
            </>
          }
        />
        <Link
          href="/obras"
          className="reveal inline-flex h-12 items-center border border-ink px-6 font-semibold transition-colors hover:bg-ink hover:text-white"
        >
          Ver todas las obras
        </Link>
      </div>

      <ul
        className="strip-pad no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
        aria-label="Obras destacadas (desplazable)"
      >
        {featured.map((f) => (
          <li key={f.photoId} className="reveal w-[82vw] shrink-0 snap-start sm:w-[46vw] lg:w-[32rem]">
            <Link href={`/obras?obra=${projectKeyOf(f.photoId)}`} className="group block">
              <Photo
                id={f.photoId}
                sizes="(min-width: 1024px) 512px, (min-width: 640px) 46vw, 82vw"
                alt=""
                className="aspect-[4/3]"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <p className="mt-4 text-xs font-bold uppercase tracking-widest text-brand">{f.scope}</p>
              <h3 className="mt-1 text-xl font-bold group-hover:underline group-hover:decoration-brand group-hover:underline-offset-4">
                {f.title}
              </h3>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
