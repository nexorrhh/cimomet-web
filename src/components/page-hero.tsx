import Link from "next/link";
import type { Imagen } from "@/lib/novedades";
import { Photo } from "./photo";

type Crumb = { href?: string; label: string };

/** Encabezado de páginas internas: foto de fondo, breadcrumbs y título. */
export function PageHero({
  title,
  intro,
  crumbs,
  photoId,
  image,
  eyebrow,
}: {
  title: string;
  intro?: string;
  crumbs: Crumb[];
  photoId?: string;
  image?: Imagen | null;
  eyebrow?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-graphite text-white">
      {photoId || image ? (
        <>
          <Photo
            id={photoId}
            image={image}
            sizes="100vw"
            preload
            alt=""
            className="hero-parallax absolute! inset-0 -z-20"
            imgClassName="hero-zoom"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/75 to-ink/30" />
        </>
      ) : null}
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 md:pt-14 md:pb-24">
        <nav aria-label="Ruta de navegación" className="mb-10 text-sm text-white/70">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-white">
                Inicio
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {c.href ? (
                  <Link href={c.href} className="hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="hero-intro max-w-3xl">
          {eyebrow ? (
            <p className="mb-5 flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-steel">
              <span aria-hidden="true" className="h-px w-10 bg-brand" />
              {eyebrow}
            </p>
          ) : (
            <div className="mb-6 h-px w-12 bg-brand" aria-hidden="true" />
          )}
          <h1 className="text-4xl leading-[1.08] font-medium tracking-[-0.025em] text-balance md:text-6xl">{title}</h1>
          {intro ? <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">{intro}</p> : null}
        </div>
      </div>
    </section>
  );
}
