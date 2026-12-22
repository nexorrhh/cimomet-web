import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { BackgroundVideo } from "@/components/background-video";
import { CountUp } from "@/components/count-up";
import { CertificationBadge } from "@/components/certification-badge";
import { CareersBand } from "@/components/careers-band";
import { ContactCta } from "@/components/contact-cta";
import { FeaturedProjects } from "@/components/featured-projects";
import { IndustriesGrid } from "@/components/industries-grid";
import { Pending } from "@/components/pending";
import { Photo } from "@/components/photo";
import { QualitySteps } from "@/components/quality-steps";
import { SectionHeading } from "@/components/section-heading";
import { SlideNav } from "@/components/slide-nav";
import { sitePhotos } from "@/content/gallery";
import { services, serviceHref } from "@/content/services";
import { metrics } from "@/content/site";
import { listNovedades } from "@/lib/novedades";
import { asset } from "@/lib/asset";

export default async function HomePage() {
  const latest = (await listNovedades()).slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section
        data-slide="hero"
        data-slide-title="Inicio"
        className="relative isolate flex min-h-[min(calc(100svh-6.25rem),60rem)] flex-col justify-end overflow-hidden bg-ink text-white">
        <Photo
          id={sitePhotos.welder}
          sizes="100vw"
          preload
          alt=""
          position="30% 30%"
          className="hero-parallax absolute! inset-0 -z-20"
          imgClassName="hero-zoom"
        />
        {/* Fragmento de 5 s del video de taller (corte por plasma y soldadura), sin sonido. */}
        <BackgroundVideo src={asset("/video/taller.webm")} className="hero-parallax absolute inset-0 -z-20" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/10" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/70 to-transparent" />

        <div className="hero-fade mx-auto w-full max-w-7xl px-4 pt-24 pb-14 sm:px-6 lg:pb-20">
          <p className="hero-intro flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-steel">
            <span aria-hidden="true" className="h-px w-12 bg-brand" />
            Estructuras metálicas<span className="hidden sm:inline"> · Rosario, Argentina</span>
          </p>
          <h1 className="hero-intro mt-7 max-w-4xl text-4xl leading-[1.06] font-medium tracking-[-0.03em] text-balance sm:text-5xl lg:text-7xl">
            Ingeniería, fabricación y montaje para grandes proyectos industriales
          </h1>
          <p className="hero-intro-delay mt-7 max-w-xl text-lg leading-relaxed text-white/80">
            Estructuras metálicas, calderería y equipos especiales para energía, petróleo, minería y
            agroindustria.
          </p>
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

      </section>

      {/* EMPRESA */}
      <section aria-labelledby="empresa-titulo" data-slide data-slide-title="La empresa" className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 pt-24 pb-20 sm:px-6 lg:pt-32">
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <p className="reveal flex items-center gap-3 self-start text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-muted lg:pt-4">
              <span aria-hidden="true" className="h-px w-10 bg-brand" />
              La empresa
            </p>
            <div className="reveal">
              <h2
                id="empresa-titulo"
                className="max-w-3xl text-3xl leading-[1.15] font-medium tracking-[-0.02em] text-balance md:text-[2.75rem]"
              >
                Trayectoria industrial en Rosario
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                Más de seis décadas y cuatro generaciones. Ingeniería, producción y control de calidad
                integrados en una planta propia de 18.000 m², preparada para grandes proyectos
                industriales.
                <Pending note="Validar trayectoria, generación y superficie." />
              </p>
              <Link
                href="/empresa"
                className="mt-8 inline-flex items-center gap-2 font-semibold underline decoration-brand decoration-2 underline-offset-4 hover:text-brand"
              >
                Conocer la empresa <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Cifras */}
          <dl className="mt-20 grid grid-cols-2 border-y border-line lg:grid-cols-4">
            {metrics.map((m, i) => (
              <div
                key={m.label}
                className={`reveal flex flex-col-reverse py-8 ${i % 2 === 1 ? "border-l border-line pl-6" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}
              >
                <dt className="mt-2 text-sm text-muted">
                  {m.label}
                  {!m.verified ? <Pending note={m.note} /> : null}
                </dt>
                <dd className="text-4xl font-light tracking-[-0.03em] text-ink lg:text-5xl">
                  <CountUp value={m.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CAPACIDADES */}
      <section aria-labelledby="servicios-titulo" data-slide data-slide-title="Servicios" className="bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
          <SectionHeading eyebrow="Servicios" id="servicios-titulo" title="Capacidades integradas">
            <p>Ingeniería, producción y montaje propios, coordinados dentro de un mismo proyecto.</p>
          </SectionHeading>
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
                  <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent transition-colors duration-500 group-hover:via-ink/50" />
                  <span className="text-sm font-medium text-white/70 tabular-nums">{s.number}</span>
                  <h3 className="mt-2 text-2xl font-semibold">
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

      <IndustriesGrid />

      <FeaturedProjects />

      <QualitySteps withLink />

      {/* NOVEDADES */}
      {latest.length > 0 ? (
        <section aria-labelledby="novedades-titulo" data-slide data-slide-title="Novedades" className="bg-paper">
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Novedades" id="novedades-titulo" title="Obras en curso y cómo trabajamos" />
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
      <SlideNav />
    </>
  );
}
