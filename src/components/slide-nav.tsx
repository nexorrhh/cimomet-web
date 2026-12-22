"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Portada en "diapositivas" (solo escritorio con mouse, sin "reducir movimiento").
 * - Rueda o teclado (flechas, Av/Re Pág, espacio): pasa a la sección siguiente con un
 *   desplazamiento suave y controlado (~1,1 s, acelera y frena despacio).
 * - Las secciones más altas que la pantalla se recorren normalmente y recién al
 *   llegar a su final se pasa a la siguiente.
 * - Columna de puntos para saltar a cada sección.
 * - Si el recorrido queda a mitad de camino (barra de desplazamiento, pestaña oculta,
 *   recarga en caliente, etc.), al detenerse se acomoda en la sección más cercana.
 * En celulares y con "reducir movimiento" el desplazamiento sigue libre y nativo.
 */
const HEADER = 100; // alto del encabezado fijo (6.25rem)
const MEDIA = "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

type Slide = { el: HTMLElement; title: string };

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function SlideNav() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [active, setActive] = useState(0);
  const goRef = useRef<(i: number) => void>(() => {});

  useEffect(() => {
    const root = document.documentElement;
    const mq = window.matchMedia(MEDIA);
    const els = [...document.querySelectorAll<HTMLElement>("main [data-slide]")];
    // eslint-disable-next-line react-hooks/set-state-in-effect -- las secciones existen recién después de montar
    setSlides(els.map((el) => ({ el, title: el.dataset.slideTitle ?? "" })));

    const topOf = (el: HTMLElement) => Math.max(0, el.getBoundingClientRect().top + window.scrollY - HEADER);
    const current = () => {
      const y = window.scrollY + 2;
      let idx = 0;
      els.forEach((el, i) => {
        if (topOf(el) <= y) idx = i;
      });
      return idx;
    };

    let raf = 0;
    let animating = false;
    let lockUntil = 0;
    let animEnd = 0; // hora en que la animación en curso debería haber terminado
    let animTarget = 0;

    const finish = (jumpTo?: number) => {
      cancelAnimationFrame(raf);
      if (jumpTo !== undefined) window.scrollTo({ top: jumpTo, behavior: "instant" });
      animating = false;
      lockUntil = performance.now() + 450; // absorbe la inercia del touchpad
      root.classList.remove("slides-moving");
    };

    const animateTo = (target: number) => {
      cancelAnimationFrame(raf);
      const from = window.scrollY;
      const dist = target - from;
      if (Math.abs(dist) < 2) return;
      const duration = Math.min(1400, Math.max(950, 650 + Math.abs(dist) * 0.45));
      const start = performance.now();
      animating = true;
      animEnd = start + duration;
      animTarget = target;
      root.classList.add("slides-moving");
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        window.scrollTo({ top: from + dist * easeInOut(t), behavior: "instant" });
        if (t < 1) raf = requestAnimationFrame(step);
        else finish();
      };
      raf = requestAnimationFrame(step);
    };

    /** Si el navegador dejó de dibujar a mitad de camino, la animación no queda "colgada". */
    const unstick = () => {
      if (animating && performance.now() > animEnd + 400) finish(animTarget);
    };

    /** Tramos donde se puede quedar quieto: el inicio de cada sección, o todo el recorrido de una sección alta. */
    const restRanges = () =>
      els.map((el) => {
        const top = topOf(el);
        const span = el.offsetHeight - (window.innerHeight - HEADER);
        return [top, span > 4 ? top + span : top] as const;
      });

    let settleTimer = 0;
    const settle = () => {
      if (!mq.matches || animating) return;
      const y = window.scrollY;
      const ranges = restRanges();
      const lastEnd = ranges[ranges.length - 1][1];
      if (y > lastEnd + 4) return; // pie de página: libre
      if (ranges.some(([a, b]) => y >= a - 4 && y <= b + 4)) return;
      let best = 0;
      let bestDist = Infinity;
      for (const [a, b] of ranges)
        for (const p of [a, b]) {
          const d = Math.abs(p - y);
          if (d < bestDist) [best, bestDist] = [p, d];
        }
      animateTo(best);
    };
    const onScroll = () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, 220);
    };
    const onVisibility = () => {
      if (document.hidden && animating) finish(animTarget);
    };

    const go = (i: number) => {
      const el = els[Math.max(0, Math.min(els.length - 1, i))];
      if (el) animateTo(topOf(el));
    };
    goRef.current = go;

    /** Devuelve true si el gesto se resolvió con una transición (y hay que frenar el nativo). */
    const move = (dir: 1 | -1): boolean => {
      const i = current();
      const el = els[i];
      const top = topOf(el);
      const bottom = top + el.offsetHeight;
      const viewBottom = window.scrollY + window.innerHeight - HEADER;
      if (dir === 1) {
        // Sección alta todavía sin terminar: desplazamiento normal.
        if (bottom > viewBottom + 4) return false;
        // Última sección: dejar bajar libre hasta el pie.
        if (i === els.length - 1) return false;
        go(i + 1);
        return true;
      }
      // Hacia arriba: si estamos dentro de una sección alta, recorrerla normalmente.
      const tall = el.offsetHeight > window.innerHeight - HEADER + 4;
      if (window.scrollY > top + 4) {
        if (!tall) {
          animateTo(top);
          return true;
        }
        // Sección alta: si ya se ve la siguiente, aterrizar en su final; si no, recorrerla normal.
        const end = bottom - (window.innerHeight - HEADER);
        if (window.scrollY > end + 4) {
          animateTo(end);
          return true;
        }
        return false;
      }
      if (i === 0) return false;
      const prev = els[i - 1];
      const prevTall = prev.offsetHeight > window.innerHeight - HEADER + 4;
      // Si la anterior es alta, se aterriza en su final para seguir leyéndola hacia arriba.
      animateTo(prevTall ? topOf(prev) + prev.offsetHeight - (window.innerHeight - HEADER) : topOf(prev));
      return true;
    };

    const onWheel = (e: WheelEvent) => {
      if (!mq.matches || e.ctrlKey || Math.abs(e.deltaY) < 4) return;
      unstick();
      const now = performance.now();
      if (animating || now < lockUntil) {
        e.preventDefault();
        lockUntil = Math.max(lockUntil, now + 120); // mientras dure la inercia
        return;
      }
      if (move(e.deltaY > 0 ? 1 : -1)) e.preventDefault();
    };

    const onKey = (e: KeyboardEvent) => {
      if (!mq.matches || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable], dialog")) return;
      const down = ["ArrowDown", "PageDown"].includes(e.key) || (e.key === " " && !e.shiftKey);
      const up = ["ArrowUp", "PageUp"].includes(e.key) || (e.key === " " && e.shiftKey);
      if (!down && !up) return;
      unstick();
      if (animating) return e.preventDefault();
      if (move(down ? 1 : -1)) e.preventDefault();
    };

    const sync = () => root.classList.toggle("slides", mq.matches);
    sync();
    mq.addEventListener("change", sync);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(els.indexOf(e.target as HTMLElement));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settleTimer);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      mq.removeEventListener("change", sync);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      root.classList.remove("slides", "slides-moving");
    };
  }, []);

  if (slides.length < 2) return null;

  return (
    <nav
      aria-label="Secciones de la portada"
      className="slide-nav fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-3.5"
    >
      {slides.map((s, i) => (
        <button
          key={s.title || i}
          type="button"
          onClick={() => goRef.current(i)}
          aria-current={i === active ? "true" : undefined}
          className="group flex items-center gap-3"
        >
          <span className="pointer-events-none translate-x-1 bg-ink/85 px-2 py-1 text-xs font-medium text-white opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
            {s.title}
          </span>
          <span
            aria-hidden="true"
            className={`block w-1.5 rounded-full border border-white/70 shadow-[0_0_0_1px_rgba(22,24,27,0.35)] transition-all duration-700 ${
              i === active ? "h-6 bg-brand" : "h-1.5 bg-ink/40 group-hover:bg-ink/70"
            }`}
          />
        </button>
      ))}
    </nav>
  );
}
