import Link from "next/link";
import type { NovedadVista } from "@/lib/novedades";
import { Photo } from "./photo";

export function formatDate(iso?: string) {
  if (!iso) return null;
  return new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(iso),
  );
}

const ESTADO: Record<string, string> = { borrador: "Borrador", en_revision: "En revisión" };

export function ArticleCard({ article: a }: { article: NovedadVista }) {
  return (
    <Link href={`/conocimiento/${a.slug}`} className="group block">
      <Photo
        image={a.cover}
        sizes="(min-width: 768px) 33vw, 100vw"
        alt=""
        className="aspect-[16/10]"
        imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <p className="mt-5 flex flex-wrap items-center gap-x-3 text-xs font-semibold uppercase tracking-widest">
        <span className="text-brand">{a.category}</span>
        {a.status !== "publicado" ? (
          <span className="bg-amber-100 px-1.5 py-0.5 text-amber-900">{ESTADO[a.status] ?? a.status}</span>
        ) : (
          <span className="text-muted">{formatDate(a.publishedAt)}</span>
        )}
      </p>
      <h3 className="mt-2 text-xl leading-snug font-semibold group-hover:underline group-hover:decoration-brand group-hover:underline-offset-4">
        {a.title}
      </h3>
      <p className="mt-2 text-muted">{a.excerpt}</p>
    </Link>
  );
}
