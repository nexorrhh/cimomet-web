import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/asset";

/**
 * Logo publicado en el sitio actual (PNG 414×53, texto blanco → solo sobre fondo oscuro).
 * Pendiente: versión vectorial (SVG) y variante para fondo claro del manual de marca.
 */
export function Logo({ className = "h-8" }: { className?: string }) {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center" aria-label="Cimomet S.A. — Inicio">
      <Image
        src={asset("/logo-cimomet.png")}
        alt="Cimomet S.A."
        width={414}
        height={53}
        unoptimized
        loading="eager"
        className={`${className} w-auto`}
      />
    </Link>
  );
}
