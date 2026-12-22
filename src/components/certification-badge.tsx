import Image from "next/image";
import Link from "next/link";
import { isCertificateValid } from "@/lib/certification";
import { certification, certifiedSinceYear, certifierMark } from "@/content/quality";

/**
 * Sello DNV + leyenda ISO 9001:2015, enlazado a /calidad.
 * Se oculta solo si no hay certificado cargado o si venció.
 * Usar solo en contextos de empresa/sistema de gestión, no asociado a servicios
 * fuera del alcance certificado (p. ej. montaje).
 */
export async function CertificationBadge({ className = "" }: { className?: string }) {
  if (!certification || !(await isCertificateValid(certification.expiresAt))) return null;

  return (
    <Link
      href="/calidad"
      className={`group inline-flex items-center gap-4 border border-line bg-paper py-2.5 pr-5 pl-2.5 text-ink shadow-lg shadow-black/10 transition-transform hover:-translate-y-0.5 ${className}`}
    >
      <Image
        src={certifierMark.src}
        alt={certifierMark.alt}
        width={certifierMark.width}
        height={certifierMark.height}
        className="h-16 w-16 sm:h-20 sm:w-20"
      />
      <span className="text-sm leading-snug">
        <strong className="block text-base sm:text-lg">{certification.standard}</strong>
        Certificado por DNV
        <br />
        desde {certifiedSinceYear}
        <span aria-hidden="true" className="ml-1 text-brand transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </span>
    </Link>
  );
}
