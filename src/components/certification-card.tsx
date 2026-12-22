import Image from "next/image";
import { isCertificateValid } from "@/lib/certification";
import type { Certification } from "@/content/quality";

function fmt(iso: string) {
  return new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(iso),
  );
}

/** Tarjeta del certificado: si venció, no se muestra (CLAUDE.md §12). */

export async function CertificationCard({ cert }: { cert: Certification }) {
  if (!(await isCertificateValid(cert.expiresAt))) return null;

  return (
    <div className="grid gap-8 border border-line bg-paper p-8 md:grid-cols-[auto_1fr] md:items-start lg:p-10">
      {cert.certifierMark ? (
        <Image
          src={cert.certifierMark.src}
          alt={cert.certifierMark.alt}
          width={cert.certifierMark.width}
          height={cert.certifierMark.height}
          className="h-32 w-auto md:h-40"
        />
      ) : null}
      <div>
        <p className="inline-flex items-center gap-2 bg-emerald-50 px-2.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-800">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-600" />
          Vigente hasta el {fmt(cert.expiresAt)}
        </p>
        <h3 className="mt-4 text-2xl font-semibold">Certificado {cert.standard}</h3>
        <dl className="mt-6 grid gap-x-10 gap-y-4 text-sm sm:grid-cols-2">
          <div className="sm:col-span-2">
            <dt className="font-semibold uppercase tracking-wide text-muted">Alcance</dt>
            <dd className="mt-1 text-base">{cert.scope}</dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wide text-muted">Organismo certificador</dt>
            <dd className="mt-1 text-base">
              {cert.certifier}
              {cert.accreditation ? <span className="block text-muted">{cert.accreditation}</span> : null}
            </dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wide text-muted">Certificado N.º</dt>
            <dd className="mt-1 text-base">{cert.certificateNumber}</dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wide text-muted">Sedes</dt>
            <dd className="mt-1 text-base">{cert.sites.join(" · ")}</dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wide text-muted">Validez</dt>
            <dd className="mt-1 text-base">
              {fmt(cert.validFrom)} – {fmt(cert.expiresAt)}
            </dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wide text-muted">Certificación inicial</dt>
            <dd className="mt-1 text-base">{fmt(cert.initialCertificationAt)}</dd>
          </div>
        </dl>
        {cert.pdf ? (
          <a
            href={cert.pdf}
            download
            className="mt-8 inline-flex h-12 items-center gap-2 bg-ink px-6 font-semibold text-white transition-colors hover:bg-graphite"
          >
            Descargar certificado (PDF) <span aria-hidden="true">↓</span>
          </a>
        ) : null}
      </div>
    </div>
  );
}
