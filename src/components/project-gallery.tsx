"use client";

import Image from "next/image";
import {
  startTransition,
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  ViewTransition,
} from "react";
import type { CategorySlug, Project } from "@/content/gallery";

type Cat = { slug: CategorySlug; label: string };
const PAGE = 18;

function normalize(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/**
 * Portfolio: filtros por categoría, búsqueda por nombre, carga progresiva y
 * visor (<dialog> nativo: foco atrapado, Escape, flechas del teclado).
 * El estado se refleja en la URL (?categoria=, ?obra=) sin crear páginas nuevas
 * indexables: el canonical sigue siendo /obras.
 *
 * Transiciones: filtros, búsqueda y "ver más" corren dentro de una transición de
 * React. Al cambiar de categoría la grilla entera hace un fundido; al buscar, cada
 * tarjeta se desvanece/aparece y las que quedan se reacomodan
 * (<ViewTransition> por tarjeta; estilos en globals.css). Las fotos aparecen con
 * un fundido al terminar de cargar y el visor abre/cierra con fundido.
 */
function fadeInOnLoad(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.dataset.loaded = "true";
}
export function ProjectGallery({
  projects,
  categories,
}: {
  projects: Project[];
  categories: Cat[];
}) {
  const [cat, setCat] = useState<CategorySlug | "todas">("todas");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE);
  const deferredQuery = useDeferredValue(query);
  // El contenido del visor se conserva al cerrar para que el fundido de salida no quede vacío.
  const [open, setOpen] = useState<{ project: Project; index: number } | null>(
    null,
  );
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  // Estado inicial desde la URL (enlaces desde portada y servicios).
  // Se lee en el cliente para que /obras siga prerenderizada como estática
  // (useSearchParams obligaría a renderizar la galería detrás de Suspense).
  /* eslint-disable react-hooks/set-state-in-effect -- sincronización única con la URL */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const c = params.get("categoria");
    if (c && categories.some((x) => x.slug === c)) setCat(c as CategorySlug);
    const o = params.get("obra");
    const pr = o ? projects.find((p) => p.key === o) : undefined;
    if (pr) {
      setOpen({ project: pr, index: 0 });
      setIsOpen(true);
    }
  }, [projects, categories]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const syncUrl = useCallback(
    (next: { categoria?: string | null; obra?: string | null }) => {
      const params = new URLSearchParams(window.location.search);
      for (const [k, v] of Object.entries(next)) {
        if (v) params.set(k, v);
        else params.delete(k);
      }
      const qs = params.toString();
      window.history.replaceState(
        null,
        "",
        qs ? `?${qs}` : window.location.pathname,
      );
    },
    [],
  );

  const counts = useMemo(() => {
    const m = new Map<string, number>();
    for (const p of projects)
      for (const c of p.categories) m.set(c, (m.get(c) ?? 0) + 1);
    return m;
  }, [projects]);

  const filtered = useMemo(() => {
    const q = normalize(deferredQuery.trim());
    return projects.filter(
      (p) =>
        (cat === "todas" || p.categories.includes(cat)) &&
        (!q || normalize(p.title).includes(q)),
    );
  }, [projects, cat, deferredQuery]);

  // Abrir/cerrar el <dialog> según el estado.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (isOpen && !d.open) d.showModal();
    if (!isOpen && d.open) d.close();
  }, [isOpen]);

  const step = useCallback((dir: 1 | -1) => {
    setOpen((o) =>
      o
        ? {
            ...o,
            index:
              (o.index + dir + o.project.photos.length) %
              o.project.photos.length,
          }
        : o,
    );
  }, []);

  function openProject(p: Project, el: HTMLElement) {
    lastTrigger.current = el;
    setOpen({ project: p, index: 0 });
    setIsOpen(true);
    syncUrl({ obra: p.key });
  }
  function closeViewer() {
    setIsOpen(false);
    syncUrl({ obra: null });
    lastTrigger.current?.focus();
  }

  const current = open ? open.project.photos[open.index] : null;

  return (
    <div>
      {/* Controles */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filtrar por categoría"
          className="flex flex-wrap gap-2"
        >
          {[{ slug: "todas" as const, label: "Todas" }, ...categories].map(
            (c) => {
              const active = cat === c.slug;
              const n =
                c.slug === "todas"
                  ? projects.length
                  : (counts.get(c.slug) ?? 0);
              return (
                <button
                  key={c.slug}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    startTransition(() => {
                      setCat(c.slug);
                      setVisible(PAGE);
                    });
                    syncUrl({ categoria: c.slug === "todas" ? null : c.slug });
                  }}
                  className={`inline-flex h-10 items-center gap-2 border px-4 text-sm font-semibold transition-colors duration-300 ${
                    active
                      ? "border-ink bg-ink text-white"
                      : "border-line bg-paper text-ink hover:border-ink"
                  }`}
                >
                  {c.label}
                  <span
                    className={`text-xs ${active ? "text-white/70" : "text-muted"}`}
                  >
                    {n}
                  </span>
                </button>
              );
            },
          )}
        </div>
        <label className="relative block w-full lg:w-80">
          <span className="sr-only">Buscar obras por nombre</span>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisible(PAGE);
            }}
            placeholder="Buscar por obra, cliente o lugar"
            className="h-11 w-full border border-line bg-paper px-4 text-base outline-none placeholder:text-muted focus:border-ink"
          />
        </label>
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {filtered.length === 0
          ? ""
          : `${filtered.length} ${filtered.length === 1 ? "obra" : "obras"}`}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-6 border border-dashed border-line p-12 text-center">
          <p className="text-lg font-semibold">
            No encontramos obras con ese criterio.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              startTransition(() => setCat("todas"));
              syncUrl({ categoria: null });
            }}
            className="mt-4 text-sm font-semibold text-brand underline underline-offset-4"
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <ul className="mt-4 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.slice(0, visible).map((p, i) => {
            const cover = p.photos[0];
            return (
              // La clave incluye la categoría: al cambiar de filtro TODAS las tarjetas
              // se desvanecen y reaparecen (aunque la obra se repita), para que siempre
              // haya una transición visible. Al buscar, solo entran/salen las que cambian.
              <ViewTransition
                key={`${cat}:${p.key}`}
                enter="card-enter"
                exit="card-exit"
                update="card-move"
                default="none"
              >
                <li className="reveal">
                  <button
                    type="button"
                    onClick={(e) => openProject(p, e.currentTarget)}
                    className="group block w-full text-left"
                  >
                    <span className="relative block aspect-[4/3] overflow-hidden bg-graphite">
                      <Image
                        src={cover.src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        quality={70}
                        loading={i < 3 ? "eager" : "lazy"}
                        onLoad={fadeInOnLoad}
                        className="img-fade object-cover transition-[transform,opacity] duration-700 ease-out group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      {p.photos.length > 1 ? (
                        <span className="absolute right-3 bottom-3 bg-ink/80 px-2 py-1 text-xs font-semibold text-white">
                          {p.photos.length} fotos
                        </span>
                      ) : null}
                    </span>
                    <span className="mt-4 block text-xs font-semibold uppercase tracking-widest text-brand">
                      {p.categories
                        .map((c) => categories.find((x) => x.slug === c)?.label)
                        .join(" · ")}
                    </span>
                    <span className="mt-1 block text-lg leading-snug font-semibold group-hover:underline group-hover:decoration-brand group-hover:underline-offset-4">
                      {p.title}
                    </span>
                  </button>
                </li>
              </ViewTransition>
            );
          })}
        </ul>
      )}

      {visible < filtered.length ? (
        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={() => startTransition(() => setVisible((v) => v + PAGE))}
            className="inline-flex h-12 items-center border border-ink px-8 font-semibold transition-colors hover:bg-ink hover:text-white"
          >
            Ver más obras ({filtered.length - visible})
          </button>
        </div>
      ) : null}

      {/* Visor */}
      <dialog
        ref={dialogRef}
        aria-labelledby="visor-titulo"
        onClose={() => isOpen && closeViewer()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="viewer m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white"
      >
        {open && current ? (
          <div className="flex h-full flex-col">
            <div className="flex items-start justify-between gap-4 p-4 sm:p-6">
              <div>
                <h2 id="visor-titulo" className="text-lg font-semibold sm:text-xl">
                  {open.project.title}
                </h2>
                <p className="text-sm text-white/70" aria-live="polite">
                  Foto {open.index + 1} de {open.project.photos.length}
                </p>
              </div>
              <button
                type="button"
                onClick={closeViewer}
                className="inline-flex h-11 shrink-0 items-center border border-white/30 px-4 text-sm font-semibold transition-colors duration-300 hover:bg-white hover:text-ink"
              >
                Cerrar{" "}
                <span aria-hidden="true" className="ml-2">
                  ✕
                </span>
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              <Image
                key={current.id}
                src={current.src}
                alt={`${open.project.title} — foto ${open.index + 1}`}
                fill
                sizes="100vw"
                quality={75}
                onLoad={fadeInOnLoad}
                className="img-fade viewer-photo object-contain"
              />
            </div>
            {open.project.photos.length > 1 ? (
              <div className="flex items-center justify-center gap-3 p-4">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="inline-flex h-11 items-center border border-white/30 px-5 font-semibold transition-colors duration-300 hover:bg-white hover:text-ink"
                >
                  <span aria-hidden="true">←</span>
                  <span className="sr-only">Foto anterior</span>
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="inline-flex h-11 items-center border border-white/30 px-5 font-semibold transition-colors duration-300 hover:bg-white hover:text-ink"
                >
                  <span aria-hidden="true">→</span>
                  <span className="sr-only">Foto siguiente</span>
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
