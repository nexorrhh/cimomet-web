import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { CertificationBadge } from "@/components/certification-badge";
import { CareersBand } from "@/components/careers-band";
import { ContactCta } from "@/components/contact-cta";
import { FeaturedProjects } from "@/components/featured-projects";
import { Pending } from "@/components/pending";
import { Photo } from "@/components/photo";
import { QualitySteps } from "@/components/quality-steps";
import { SectionHeading } from "@/components/section-heading";
import { sitePhotos } from "@/content/gallery";
import { services, serviceHref } from "@/content/services";
import { metrics, site } from "@/content/site";
import { listNovedades } from "@/lib/novedades";

export default async function HomePage() {
  const latest = (await listNovedades()).slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[min(calc(100svh-6.25rem),60rem)] flex-col justify-end overflow-hidden bg-ink text-white">
        <Photo
          id={sitePhotos.hero}
          sizes="100vw"
          preload
          alt=""
          position="60% 40%"
          className="hero-parallax absolute! inset-0 -z-20"
          imgClassName="hero-zoom"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 to-transparent" />

        <div className="hero-fade mx-auto w-full max-w-7xl px-4 pt-24 pb-12 sm:px-6 lg:pb-16">
          <p className="hero-intro flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-steel">
            <span aria-hidden="true" className="h-0.5 w-10 bg-brand" />
            Rosario · Argentina
          </p>
          <h1 className="hero-intro mt-6 max-w-4xl text-5xl leading-[1.02] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-8xl">
            Ingeniería que se construye.
          </h1>
          <p className="hero-intro-delay mt-6 max-w-xl text-lg text-white/85 sm:text-xl">{site.description}</p>
          <div className="hero-intro-delay mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/contacto"
              className="inline-flex h-13 items-center bg-brand px-7 font-semibold text-white transition-colors hover:bg-brand-strong"
            >
              Solicitar una cotización
            </Link>
            <Link
              href="/obras"
              className="inline-flex h-13 items-center border border-white/50 px-7 font-semibold backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-ink"
            >
              Ver obras
            </Link>
            <CertificationBadge className="sm:ml-auto" />
          </div>
        </div>

        {/* Cifras */}
        <div className="border-t border-white/15 bg-ink/60 backdrop-blur-md">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4">
            {metrics.map((m, i) => (
              <div
                key={m.label}
                className={`flex flex-col-reverse py-6 lg:py-8 ${i % 2 === 1 ? "pl-6" : ""} ${i > 0 ? "lg:border-l lg:border-white/15 lg:pl-8" : ""}`}
              >
                <dt className="mt-1 text-xs font-semibold uppercase tracking-widest text-steel">
                  {m.label}
                  {!m.verified ? <Pending note={m.note} /> : null}
                </dt>
                <dd className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* EMPRESA */}
      <section aria-labelledby="empresa-titulo" className="bg-paper">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:py-32">
          <div className="reveal-zoom overflow-hidden">
            <Photo
              id={sitePhotos.aerial}
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt="Vista aérea de silos y estructuras en construcción"
              className="aspect-[4/3]"
            />
          </div>
          <div>
            <SectionHeading eyebrow="La empresa" id="empresa-titulo" title="Cuatro generaciones de industria.">
              <p>
                Ingeniería, fabricación y montaje bajo un mismo techo: 18.000 m² de planta en Rosario.
                <Pending note="Validar trayectoria, generación y superficie." />
              </p>
            </SectionHeading>
            <ul className="reveal mt-8 grid grid-cols-3 gap-px border border-line bg-line text-center text-sm font-semibold">
              {["Ingeniería", "Producción", "Calidad"].map((d) => (
                <li key={d} className="bg-paper px-2 py-4">
                  {d}
                </li>
              ))}
            </ul>
            <Link
              href="/empresa"
              className="reveal mt-8 inline-flex items-center gap-2 font-semibold underline decoration-brand decoration-2 underline-offset-4 hover:text-brand"
            >
              Conocer la empresa <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CAPACIDADES */}
      <section aria-labelledby="servicios-titulo" className="bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
          <SectionHeading eyebrow="Capacidades" id="servicios-titulo" title="De la ingeniería al montaje final." />
          <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {services.map((s, i) => (
              <li key={s.slug} className={`reveal ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === services.length - 1 ? "md:col-span-2" : ""}`}>
                <Link
                  href={serviceHref(s)}
                  className="group relative isolate flex h-full min-h-80 flex-col justify-end overflow-hidden p-6 text-white lg:min-h-96 lg:p-8"
                >
                  <Photo
                    id={s.image}
                    sizes={i < 2 ? "(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"}
                    alt=""
                    className="absolute! inset-0 -z-20"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/5 transition-colors duration-500 group-hover:via-ink/70" />
                  <span className="text-sm font-bold text-brand">{s.number}</span>
                  <h3 className="mt-2 text-2xl font-bold">
                    {s.shortTitle}
                    {!s.verified ? <Pending note={s.note} /> : null}
                  </h3>
                  {s.summary ? <p className="mt-2 max-w-sm text-white/80">{s.summary}</p> : null}
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                    {s.summary ? "Ver más" : "Ver obras"}
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FeaturedProjects />

      <QualitySteps withLink />

      {/* NOVEDADES */}
      {latest.length > 0 ? (
        <section aria-labelledby="novedades-titulo" className="bg-paper">
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Novedades" id="novedades-titulo" title="Lo que estamos haciendo." />
              <Link
                href="/conocimiento"
                className="reveal font-semibold underline decoration-brand decoration-2 underline-offset-4 hover:text-brand"
              >
                Ver todas las novedades
              </Link>
            </div>
            <ul className="mt-12 grid gap-8 md:grid-cols-3">
              {latest.map((a) => (
                <li key={a.slug} className="reveal">
                  <ArticleCard article={a} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <CareersBand />
      <ContactCta />
    </>
  );
}
