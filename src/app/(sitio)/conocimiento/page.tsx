import type { Metadata } from "next";
import { ArticleCard } from "@/components/article-card";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { sitePhotos } from "@/content/gallery";
import { listNovedades } from "@/lib/novedades";

export const metadata: Metadata = {
  title: "Novedades",
  description: "Obras en curso, casos de estudio y cómo trabajamos en ingeniería, fabricación, montaje y calidad.",
  alternates: { canonical: "/conocimiento" },
};

export default async function ConocimientoPage() {
  const list = await listNovedades();
  const [first, ...rest] = list;

  return (
    <>
      <PageHero
        title="Novedades"
        eyebrow="Conocimiento"
        intro="Obras, procesos y cómo trabajamos."
        crumbs={[{ label: "Novedades" }]}
        photoId={sitePhotos.hero}
      />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        {first ? (
          <>
            <div className="reveal grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <ArticleCard article={first} />
            </div>
            {rest.length > 0 ? (
              <ul className="mt-16 grid gap-10 border-t border-line pt-16 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((a) => (
                  <li key={a.slug} className="reveal">
                    <ArticleCard article={a} />
                  </li>
                ))}
              </ul>
            ) : null}
          </>
        ) : (
          <div className="border border-dashed border-line p-16 text-center">
            <p className="text-2xl font-semibold">Próximamente.</p>
            <p className="mt-2 text-muted">Estamos preparando las primeras publicaciones.</p>
          </div>
        )}
      </section>
      <ContactCta />
    </>
  );
}
