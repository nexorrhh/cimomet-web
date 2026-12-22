import type { Metadata } from "next";
import Link from "next/link";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { Pending } from "@/components/pending";
import { Photo } from "@/components/photo";
import { sitePhotos } from "@/content/gallery";
import { services, serviceHref } from "@/content/services";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Montaje, aseguramiento de calidad, calderería y equipos especiales, y construcciones metalmecánicas.",
  alternates: { canonical: "/servicios" },
};

export default function ServiciosPage() {
  return (
    <>
      <PageHero
        title="Servicios"
        eyebrow="Capacidades"
        intro="Ingeniería, fabricación y montaje de estructuras metálicas, calderería y equipos especiales."
        crumbs={[{ label: "Servicios" }]}
        photoId={sitePhotos.lift}
      />
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
        <ol className="space-y-6">
          {services.map((s, i) => (
            <li key={s.slug} className="reveal">
              <Link
                href={serviceHref(s)}
                className="group grid overflow-hidden border border-line transition-colors hover:border-ink md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
              >
                <Photo
                  id={s.image}
                  sizes="(min-width: 768px) 40vw, 100vw"
                  alt=""
                  className={`aspect-[16/10] md:aspect-auto md:min-h-64 ${i % 2 ? "md:order-2" : ""}`}
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="flex flex-col justify-center p-6 md:p-10">
                  <span className="text-sm font-semibold text-brand">{s.number}</span>
                  <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
                    {s.title}
                    {!s.verified ? <Pending note={s.note} /> : null}
                  </h2>
                  {s.summary ? <p className="mt-3 max-w-lg text-lg text-muted">{s.summary}</p> : null}
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold">
                    {s.summary ? "Ver detalle" : "Ver obras"}
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <ContactCta />
    </>
  );
}
