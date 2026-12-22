import { industries, industriesNote } from "@/content/industries";
import { Pending } from "./pending";
import { Photo } from "./photo";
import { SectionHeading } from "./section-heading";

/** Sectores atendidos: foto, alcance resumido y obras de referencia. */
export function IndustriesGrid() {
  return (
    <section aria-labelledby="industrias-titulo" data-slide data-slide-title="Industrias" className="bg-paper">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
        <SectionHeading eyebrow="Industrias" id="industrias-titulo" title="Sectores en los que trabajamos">
          <p>
            Obras realizadas en distintas provincias para la industria de base.
            <Pending note={industriesNote} />
          </p>
        </SectionHeading>

        <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => (
            <li key={ind.slug} className="reveal">
              <Photo
                id={ind.photoId}
                sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                alt=""
                className="aspect-[4/3]"
              />
              <h3 className="mt-6 border-t border-line pt-5 text-xl font-medium tracking-[-0.01em]">{ind.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{ind.summary}</p>
              <p className="mt-4 text-sm text-ink/70">
                <span className="sr-only">Obras de referencia: </span>
                {ind.references.join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
