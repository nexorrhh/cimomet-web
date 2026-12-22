"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Cifra que "se suma" desde 0 cuando entra en pantalla (p. ej. "18.000 m²").
 * - El servidor renderiza el valor final: buscadores y usuarios sin JS lo ven completo.
 * - Con "reducir movimiento" activado no anima.
 * - Los lectores de pantalla leen siempre el valor final (el conteo es aria-hidden).
 */
const DURATION = 1800;

function parse(value: string) {
  const m = value.match(/^(\D*)(\d[\d.]*)(.*)$/);
  if (!m) return null;
  const digits = m[2].replace(/\./g, "");
  return { prefix: m[1], target: Number(digits), suffix: m[3], grouped: m[2].includes(".") };
}

const format = (n: number, grouped: boolean) =>
  grouped ? n.toLocaleString("es-AR") : String(n);

export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const parsed = parse(value);
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    // Cifras de un dígito ("4ta.") no se cuentan: "0ta., 1ta…" se lee mal.
    if (!parsed || !el || parsed.target < 10) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Si ya está a la vista al cargar, no se reinicia a 0 (evita un parpadeo).
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    setShown(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION);
          const eased = 1 - Math.pow(1 - t, 3); // desacelera al final
          setShown(Math.round(parsed.target * eased));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  if (!parsed) return <span className={className}>{value}</span>;

  const current = shown ?? parsed.target;
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {parsed.prefix}
        {format(current, parsed.grouped)}
        {parsed.suffix}
      </span>
    </span>
  );
}
