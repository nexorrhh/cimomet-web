"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Carrusel de obras alineado al ancho del contenido: 3 tarjetas exactas en
 * computadora, deslizable con el dedo en celular. Flechas + línea de avance.
 */
export function FeaturedStrip({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const [state, setState] = useState({ start: true, end: false, progress: 0, visible: 1 });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setState({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft >= max - 2,
      progress: max > 0 ? el.scrollLeft / max : 0,
      visible: el.scrollWidth > 0 ? el.clientWidth / el.scrollWidth : 1,
    });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = ref.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + gap), behavior: reduce ? "auto" : "smooth" });
  };

  const thumb = Math.min(1, state.visible);

  return (
    <div>
      <ul ref={ref} aria-label={label} className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2">
        {children}
      </ul>

      <div className="mt-8 flex items-center gap-6">
        <div className="relative h-px flex-1 bg-line" aria-hidden="true">
          <div
            className="absolute top-0 h-px bg-ink transition-[left] duration-300 ease-out"
            style={{ width: `${thumb * 100}%`, left: `${state.progress * (1 - thumb) * 100}%` }}
          />
        </div>
        <div className="flex gap-2">
          <ArrowButton dir={-1} disabled={state.start} onClick={() => step(-1)} />
          <ArrowButton dir={1} disabled={state.end} onClick={() => step(1)} />
        </div>
      </div>
    </div>
  );
}

function ArrowButton({ dir, disabled, onClick }: { dir: 1 | -1; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === 1 ? "Obras siguientes" : "Obras anteriores"}
      className="inline-flex h-11 w-11 items-center justify-center border border-ink transition-colors duration-300 hover:bg-ink hover:text-white disabled:cursor-default disabled:border-line disabled:text-line disabled:hover:bg-transparent"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth={1.75}>
        {dir === 1 ? <path d="M5 12h14M13 6l6 6-6 6" /> : <path d="M19 12H5M11 6l-6 6 6 6" />}
      </svg>
    </button>
  );
}
