import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { Pending } from "@/components/pending";
import { Photo } from "@/components/photo";
import { photosByCategory, projectKeyOf } from "@/content/gallery";
import { getService, hasDetail, services } from "@/content/services";

export function generateStaticParams() {
  return services.filter(hasDetail).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.title,
    description: s.summary ?? undefined,
    alternates: { canonical: `/servicios/${s.slug}` },
  };
}

export default async function ServicioPage(props: PageProps<"/servicios/[slug]">) {
  const { slug } = await props.params;
  const s = getService(slug);
  if (!s || !hasDetail(s)) notFound();
  const related = s.galleryCategory ? photosByCategory(s.galleryCategory, 6) : [];

  return (
    <>
      <PageHero
        title={s.shortTitle}
        eyebrow={`Servicio ${s.number}`}
        intro={s.summary ?? undefined}
        crumbs={[{ href: "/servicios", label: "Servicios" }, { label: s.shortTitle }]}
        photoId={s.image}
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:py-28">
        <h2 className="reveal text-3xl font-medium tracking-[-0.02em] text-balance md:text-4xl">
          {s.title}
          {!s.verified ? <Pending note={s.note} /> : null}
        </h2>
        <div className="reveal">
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {s.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          {s.bullets.length > 0 ? (
            <ul className="divide-y divide-line border-y border-line">
              {s.bullets.map((b) => (
                <li key={b} className="flex gap-4 py-4 text-lg">
                  <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 bg-brand" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      {related.length > 0 ? (
        <section aria-labelledby="relacionadas" className="bg-surface">
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 id="relacionadas" className="reveal text-3xl font-medium tracking-[-0.02em]">
                Obras relacionadas
              </h2>
              <Link
                href={`/obras?categoria=${s.galleryCategory}`}
                className="reveal font-semibold underline decoration-brand decoration-2 underline-offset-4 hover:text-brand"
              >
                Ver todas
              </Link>
            </div>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.id} className="reveal">
                  <Link href={`/obras?obra=${projectKeyOf(p.id)}`} className="group block">
                    <Photo
                      id={p.id}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      alt=""
                      className="aspect-[4/3]"
                      imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <p className="mt-3 font-semibold leading-snug group-hover:text-brand">{p.title}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <ContactCta />
    </>
  );
}
