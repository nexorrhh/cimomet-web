import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard, formatDate } from "@/components/article-card";
import { ContactCta } from "@/components/contact-cta";
import { PageHero } from "@/components/page-hero";
import { RichContent } from "@/components/rich-content";
import { getService, serviceHref } from "@/content/services";
import { site } from "@/content/site";
import { getNovedad, listNovedades } from "@/lib/novedades";

// Cache Components exige al menos un parámetro en el build; las novedades nuevas
// se generan al primer pedido. Las inexistentes o no publicadas → 404 (src/proxy.ts).
export async function generateStaticParams() {
  const list = await listNovedades();
  return list.length ? list.map((a) => ({ slug: a.slug })) : [{ slug: "sin-publicaciones" }];
}

export async function generateMetadata(props: PageProps<"/conocimiento/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const a = await getNovedad(slug);
  if (!a) return {};
  const title = a.seoTitle || a.title;
  const description = a.seoDescription || a.excerpt;
  return {
    title,
    description,
    alternates: { canonical: `/conocimiento/${a.slug}` },
    openGraph: { type: "article", title, description, images: a.cover ? [a.cover.src] : [] },
  };
}

const ESTADO: Record<string, string> = { borrador: "Borrador", en_revision: "En revisión" };

export default async function ArticlePage(props: PageProps<"/conocimiento/[slug]">) {
  const { slug } = await props.params;
  const a = await getNovedad(slug);
  if (!a) notFound();
  const others = (await listNovedades()).filter((x) => x.slug !== a.slug).slice(0, 2);
  const related = a.services.map(getService).filter((s) => s !== undefined);

  // Datos estructurados solo con campos reales.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.excerpt,
    ...(a.cover ? { image: new URL(a.cover.src, site.url).toString() } : {}),
    ...(a.publishedAt ? { datePublished: a.publishedAt } : {}),
    ...(a.updatedAt ? { dateModified: a.updatedAt } : {}),
    ...(a.author ? { author: { "@type": "Person", name: a.author } } : {}),
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        title={a.title}
        eyebrow={a.category}
        crumbs={[{ href: "/conocimiento", label: "Novedades" }, { label: a.category }]}
        image={a.cover}
      />

      <article className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
          {a.status !== "publicado" ? (
            <span className="bg-amber-100 px-2 py-0.5 font-semibold text-amber-900">
              {ESTADO[a.status] ?? a.status} (solo visible en desarrollo)
            </span>
          ) : null}
          {a.publishedAt ? <span>Publicado el {formatDate(a.publishedAt)}</span> : null}
          {a.updatedAt ? <span>Actualizado el {formatDate(a.updatedAt)}</span> : null}
          {a.author ? <span>Por {a.author}</span> : null}
          {a.reviewer ? <span>Revisión técnica: {a.reviewer}</span> : null}
        </p>
        <p className="mt-8 text-xl leading-relaxed font-medium">{a.excerpt}</p>
        {a.content ? <RichContent data={a.content} className="mt-10" /> : null}

        {related.length > 0 ? (
          <aside className="mt-14 border-t border-line pt-8">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">Servicios relacionados</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {related.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={serviceHref(s)}
                    className="inline-flex h-10 items-center border border-line px-4 text-sm font-semibold transition-colors hover:border-ink"
                  >
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}

        <p className="mt-14">
          <Link href="/conocimiento" className="font-semibold underline decoration-brand decoration-2 underline-offset-4">
            ← Todas las novedades
          </Link>
        </p>
      </article>

      {others.length > 0 ? (
        <section aria-labelledby="mas" className="bg-surface">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
            <h2 id="mas" className="text-2xl font-semibold">
              Seguí leyendo
            </h2>
            <ul className="mt-8 grid gap-8 md:grid-cols-2">
              {others.map((o) => (
                <li key={o.slug} className="reveal">
                  <ArticleCard article={o} />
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
