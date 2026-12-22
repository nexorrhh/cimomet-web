"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Video de fondo decorativo, sin sonido y en bucle. Se carga recién cuando la
 * sección se acerca a la pantalla, se pausa fuera de ella y aparece con un
 * fundido sobre la foto. Con «reducir movimiento» o ahorro de datos no se carga
 * y queda la foto. Incluye botón de pausa (WCAG 2.2.2).
 */
export function BackgroundVideo({ src, className = "" }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setEnabled(true);
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !enabled) return;
    if (visible && !paused) v.play().catch(() => {});
    else v.pause();
  }, [enabled, visible, paused]);

  return (
    <>
      <video
        ref={ref}
        src={enabled ? src : undefined}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setPlaying(true)}
        className={`${className} h-full w-full object-cover transition-opacity duration-1000 ease-out ${playing ? "opacity-100" : "opacity-0"}`}
      />
      {playing && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Reproducir video de fondo" : "Pausar video de fondo"}
          aria-pressed={paused}
          className="absolute right-4 bottom-4 z-10 inline-flex h-9 w-9! items-center justify-center border border-white/40 text-white/80 transition-colors duration-300 hover:border-white hover:text-white sm:right-6 sm:bottom-6"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
            {paused ? <path d="M7 4.5v15l13-7.5z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}
          </svg>
        </button>
      )}
    </>
  );
}
