import Link from "next/link";
import { careers } from "@/content/site";
import { sitePhotos } from "@/content/gallery";
import { Photo } from "./photo";

export function CareersBand() {
  return (
    <section aria-labelledby="empleo-titulo" className="relative isolate overflow-hidden bg-ink text-white">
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
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-steel">Empleo</p>
          <h2 id="empleo-titulo" className="mt-4 text-3xl font-extrabold tracking-tight md:text-5xl">
            Construí con nosotros.
          </h2>
          <p className="mt-5 text-lg text-white/80">Cuarta generación de oficio industrial en Rosario.</p>
          <Link
            href={careers.href}
            className="mt-8 inline-flex h-12 items-center gap-2 bg-white px-6 font-semibold text-ink transition-colors hover:bg-steel"
          >
            {careers.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
